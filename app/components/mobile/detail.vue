<script lang="ts" setup>
import type { PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist';
import dayjs from 'dayjs';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

const props = defineProps({
  navList: {
    type: Array,
    required: false,
    default: () => [
      {
        title: '',
        path: '/help'
      }
    ]
  },
  showSwitch: {
    type: Boolean,
    required: false,
    default: true
  },
  api: {
    type: Function,
    required: true
  }
});
const { locale, t } = useI18n();
const route = useRoute();
const id = Number(route.params.id);
const pdfContainer = ref<HTMLDivElement | null>(null);
const pdfLoading = ref(false);
const pdfError = ref(false);
let pdfLoadingTask: PDFDocumentLoadingTask | undefined;
let pdfRenderTask: RenderTask | undefined;
let pdfRequestId = 0;
const { data: textData, error } = await useAsyncData(
  `${route.path}`,
  async () => {
    const res = await props.api(id);
    return res.data || res.rows || [];
  },
  {
    watch: [locale]
  }
);
if (!textData.value || error.value) {
  // 数据不存在，抛出 404
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true // 建议加上，确保在静态生成时也能正确显示错误页
  });
}
function handleLink(newId) {
  if (newId) {
    return (route.path.replace(/\/\d+$/, `/${newId}`));
  }
  return '#';
}

async function loadPdf(url: unknown) {
  const requestId = ++pdfRequestId;
  pdfRenderTask?.cancel();
  pdfRenderTask = undefined;

  const previousTask = pdfLoadingTask;
  pdfLoadingTask = undefined;
  if (previousTask) {
    try {
      await previousTask.destroy();
    }
    catch (error) {
      console.error('Failed to release previous PDF preview resources:', error);
    }
  }
  if (requestId !== pdfRequestId) {
    return;
  }

  const container = pdfContainer.value;
  if (!container) {
    return;
  }

  pdfLoading.value = true;
  pdfError.value = false;
  container.replaceChildren();

  const pdfUrl = typeof url === 'string' ? url.trim() : '';
  if (!pdfUrl) {
    console.error('PDF preview URL is missing or empty.');
    pdfLoading.value = false;
    pdfError.value = true;
    return;
  }

  try {
    const { GlobalWorkerOptions, getDocument } = await import('pdfjs-dist');
    if (requestId !== pdfRequestId) {
      return;
    }

    GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    const sourceUrl = new URL(pdfUrl, window.location.href);
    let documentUrl = sourceUrl.href;
    if (sourceUrl.origin !== window.location.origin) {
      if (sourceUrl.origin !== 'https://oss.macrope.cc') {
        throw new Error('PDF preview is only supported for same-origin URLs and oss.macrope.cc.');
      }

      const proxyUrl = new URL('/api/pdf-proxy', window.location.origin);
      proxyUrl.searchParams.set('url', sourceUrl.href);
      documentUrl = proxyUrl.href;
    }

    const loadingTask = getDocument(documentUrl);
    pdfLoadingTask = loadingTask;
    const pdf = await loadingTask.promise;

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      if (requestId !== pdfRequestId) {
        return;
      }

      const page = await pdf.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.min(Math.max(container.clientWidth, 1) / baseViewport.width, 2);
      const viewport = page.getViewport({ scale });
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');

      if (!context) {
        throw new Error('Unable to create a canvas context for the PDF preview.');
      }

      canvas.className = 's1-pdf-page';
      canvas.setAttribute('aria-label', `PDF page ${pageNumber}`);
      canvas.width = Math.ceil(viewport.width * pixelRatio);
      canvas.height = Math.ceil(viewport.height * pixelRatio);
      container.append(canvas);

      const renderTask = page.render({
        canvasContext: context,
        viewport,
        transform: pixelRatio === 1 ? undefined : [pixelRatio, 0, 0, pixelRatio, 0, 0]
      });
      pdfRenderTask = renderTask;
      await renderTask.promise;
      pdfRenderTask = undefined;
    }

    if (requestId === pdfRequestId) {
      pdfLoading.value = false;
    }
  }
  catch (error) {
    if (requestId !== pdfRequestId) {
      return;
    }
    console.error('Failed to render PDF preview:', error);
    container.replaceChildren();
    pdfLoading.value = false;
    pdfError.value = true;
  }
}

function stopPdf() {
  pdfRequestId++;
  pdfRenderTask?.cancel();
  pdfRenderTask = undefined;
  const task = pdfLoadingTask;
  pdfLoadingTask = undefined;
  if (task) {
    void task.destroy().catch((error) => {
      console.error('Failed to release PDF preview resources:', error);
    });
  }
  pdfLoading.value = false;
  pdfError.value = false;
  pdfContainer.value?.replaceChildren();
}

onMounted(() => {
  if (textData.value?.contentType === 'pdf') {
    void loadPdf(textData.value.content);
  }
});

watch(
  () => [textData.value?.contentType, textData.value?.content],
  ([contentType, content]) => {
    if (contentType === 'pdf') {
      void loadPdf(content);
    }
    else {
      stopPdf();
    }
  },
  { flush: 'post' }
);

onBeforeUnmount(stopPdf);
</script>

<template>
  <main class="detail">
    <section class="s1">
      <div class="s1-container w375">
        <div class="nav-bars">
          <template
            v-for="(item, index) in props.navList"
            :key="item.path"
          >
            <NuxtLink
              v-if="index !== props.navList.length - 1"
              class="nav-bar"
              :to="item.path"
            >
              {{ item.title }}
            </NuxtLink>
            <span v-else>
              {{ item.title }}
            </span>
          </template>
        </div>
        <h1 class="s1-title">
          {{ textData.title }}
        </h1>
        <div class="s1-date">
          {{ props.showSwitch ? t('detailPage.published') : t('detailPage.updated') }}
          {{ dayjs(textData.publishTs).format('YYYY-MM-DD') }}
        </div>
        <div
          v-if="textData.contentType === 'html'"
          class="s1-html"
        >
          <iframe :src="textData.content" />
        </div>
        <div
          v-else-if="textData.contentType === 'pdf'"
          class="s1-pdf"
        >
          <p
            v-if="pdfLoading"
            class="s1-pdf-status"
            aria-live="polite"
          >
            PDF 加载中…
          </p>
          <div
            v-if="pdfError"
            class="s1-pdf-error"
            role="alert"
          >
            <span>PDF 暂时无法预览，请尝试打开原文件。</span>
            <a
              v-if="textData.content"
              :href="textData.content"
              target="_blank"
              rel="noopener noreferrer"
            >
              打开/下载原文件
            </a>
          </div>
          <div
            ref="pdfContainer"
            class="s1-pdf-pages"
          />
        </div>
        <div
          v-else
          class="s1-content"
          v-html="textData.content"
        />
        <div
          v-if="props.showSwitch"
          class="s1-switch"
        >
          <NuxtLink
            :to="handleLink(textData.lastId)"
            class="s1-switch-item"
            :class="{ 'is-null': !textData.lastId }"
          >
            {{ t('detailPage.previous') }}  <span>{{ textData.lastTitle || '无' }}</span>
          </NuxtLink>
          <NuxtLink
            :to="handleLink(textData.nextId)"
            class="s1-switch-item"
            :class="{ 'is-null': !textData.nextId }"
          >
            {{ t('detailPage.next') }} <span>{{ textData.nextTitle || '无' }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.detail {
  .s1 {
    padding: 16rem 0 32rem;
    .nav-bars {
      display: flex;
      align-items: center;
      gap: 5rem;
      font-size: 16rem;
      font-family: 'PingFang SC-Regular';
      font-weight: 400;
      color: #4f566b;

      .nav-bar {
        &:hover {
          color: #006cf6;
        }
      }
      span {
        color: #040e2c;
      }
    }
    .s1-title {
      margin-top: 16rem;
      font-size: 24rem;
      font-weight: 600;
      color: #040e2c;
    }
    .s1-date {
      margin-top: 8rem;
      font-family: PingFang SC-Regular;
      font-size: 14rem;
      color: #4f566b;
      opacity: 0.7;
    }
    .s1-html {
      iframe {
        width: 100%;
        aspect-ratio: 0.75 / 1;
      }
    }
    .s1-pdf {
      margin-top: 16rem;
      .s1-pdf-status,
      .s1-pdf-error {
        padding: 12rem;
        color: #4f566b;
        font-size: 14rem;
      }
      .s1-pdf-error {
        display: flex;
        flex-direction: column;
        gap: 8rem;
        a {
          color: #006cf6;
        }
      }
      .s1-pdf-pages {
        display: flex;
        flex-direction: column;
        gap: 8rem;
        :deep(.s1-pdf-page) {
          display: block;
          width: 100%;
          height: auto;
          background: #fff;
        }
      }
    }
    .s1-content {
      margin-top: 16rem;
      padding-top: 16rem;
      border-top: 1rem solid #e1e0e0;
      font-family: PingFang SC-Regular;
      :deep(p) {
        font-size: 14rem;
        color: #040e2c;
        line-height: 20rem;
      }
      :deep(img) {
        margin-inline: auto;
      }
    }
    .s1-switch {
      margin-top: 16rem;
      padding-top: 16rem;
      border-top: 1rem solid #e1e0e0;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      .s1-switch-item {
        max-width: 150rem;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 14rem;
        color: #040e2c;
        &.is-null {
          color: #4f566b;
          cursor: not-allowed;
        }
      }
    }
  }
}
</style>

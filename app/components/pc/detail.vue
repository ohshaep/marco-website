<script lang="ts" setup>
import dayjs from 'dayjs';

const props = defineProps({
  navList: {
    type: Array,
    required: false,
    default: () => [
      {
        titleKey: 'detailPage.breadcrumb.home',
        path: '/help'
      },
      {
        titleKey: 'detailPage.breadcrumb.academy',
        path: '#'
      },
      {
        titleKey: 'detailPage.breadcrumb.support',
        path: '#'
      },
      {
        titleKey: 'detailPage.breadcrumb.article',
        path: '#'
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
const emit = defineEmits<{
  (e: 'update:keywords', value: any): void;
}>();
const { locale, t } = useI18n();
const route = useRoute();
const id = Number(route.params.id);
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
if (error.value || !textData.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true
  });
}
if (!textData.value || error.value) {
  // 数据不存在，抛出 404
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true // 建议加上，确保在静态生成时也能正确显示错误页
  });
}
emit('update:keywords', {
  title: textData.value.seoTitle || textData.value.title,
  description: textData.value.description || textData.value.synopsis || textData.value.summary || '',
  keywords: textData.value.keywords || textData.value.seoKeywords || ''
});

function handleLink(newId) {
  if (newId) {
    return (route.path.replace(/\/\d+$/, `/${newId}`));
  }
  return '#';
}
</script>

<template>
  <main class="detail">
    <section class="s1">
      <div class="s1-container w1200">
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
              {{ item.titleKey ? t(item.titleKey) : item.title }}
            </NuxtLink>
            <span v-else>
              {{ item.titleKey ? t(item.titleKey) : item.title }}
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
          <iframe :src="textData.content" />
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
            {{ t('detailPage.previous') }} <span>{{ textData.lastTitle || t('detailPage.none') }}</span>
          </NuxtLink>
          <NuxtLink
            :to="handleLink(textData.nextId)"
            class="s1-switch-item"
            :class="{ 'is-null': !textData.nextId }"
          >
            {{ t('detailPage.next') }} <span>{{ textData.nextTitle || t('detailPage.none') }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.detail {
  .s1 {
    padding: 150rem 0 100rem;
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
      margin-top: 32rem;
      font-size: 28rem;
      font-weight: 600;
      color: #040e2c;
    }
    .s1-date {
      margin-top: 16rem;
      font-family: PingFang SC-Regular;
      font-size: 16rem;
      color: #4f566b;
      opacity: 0.7;
      margin-bottom: 32rem;
    }
    .s1-html {
      iframe {
        width: 100%;
        aspect-ratio: 0.75 / 1;
      }
    }
    .s1-pdf {
      iframe {
        width: 100%;
        height: 80vh;
        min-height: 600px;
      }
    }
    .s1-content {
      padding-top: 32rem;
      border-top: 1rem solid #e1e0e0;
      font-family: PingFang SC-Regular;
      :deep(p) {
        font-size: 16rem;
        color: #040e2c;
        line-height: 26rem;
      }
      :deep(img) {
        max-width: 1200px;
        margin-inline: auto;
      }
    }
    .s1-switch {
      margin-top: 32rem;
      padding-top: 32rem;
      border-top: 1rem solid #e1e0e0;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      .s1-switch-item {
        max-width: 228rem;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        font-size: 20rem;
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

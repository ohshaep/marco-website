<script lang="ts" setup>
import dayjs from 'dayjs';
import { getVideoDetail } from '@/api/web';

const props = defineProps({
  navList: {
    type: Array,
    required: false,
    default: () => [
      {
        titleKey: 'videoText.breadcrumb.home',
        path: '/'
      },
      {
        titleKey: 'videoText.breadcrumb.videos',
        path: '/academy/video'
      },
      {
        titleKey: 'videoText.breadcrumb.article',
        path: '#'
      }
    ]
  }
});
const emit = defineEmits<{
  (e: 'update:keywords', value: any): void;
}>();
const { t, locale } = useI18n();
const localePath = useLocalePath();
// 1. 获取路由参数
const route = useRoute();
const id = route.params.id; // 如果文件名是 [id].vue
const { data: textData, error } = await useAsyncData(
  `getVideoDetail-${id}-${locale.value}`,
  async () => {
    const res: any = await getVideoDetail(Number(id));
    return res?.data || '';
  },
  {
    watch: [() => id, () => locale.value],
    lazy: false,
    server: true
  }
);
if (error.value || !textData.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true
  });
}
// 传递给父组件
emit('update:keywords', {
  title: textData.value.seoTitle || textData.value.title,
  description: textData.value.description || textData.value.synopsis || textData.value.summary || '',
  keywords: textData.value.keywords || textData.value.seoKeywords || ''
});
function toNewsDetails(newId: number) {
  if (newId) {
    return (route.path.replace(/\/\d+$/, `/${newId}`));
  }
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
              :to="localePath(item.path)"
            >
              {{ item.titleKey ? t(item.titleKey) : item.title }}
            </NuxtLink>
            <span v-else>
              {{ item.titleKey ? t(item.titleKey) : item.title }}
            </span>
          </template>
        </div>
        <h1 class="s1-title">
          {{ textData.intro }}
        </h1>
        <div class="s1-date">
          {{ t('videoText.published') }}
          {{ dayjs(textData.publishTs).format('YYYY-MM-DD') }}
        </div>
        <div class="s1-content">
          <video
            v-if="textData.videoUrl"
            :key="textData.videoUrl"
            class="text-video-player"
            :poster="textData.coverObjectKey"
            controls
            preload="metadata"
            playsinline
            webkit-playsinline
            x5-playsinline
          >
            <source :src="textData.videoUrl">
          </video>
        </div>
        <div
          class="s1-switch"
        >
          <NuxtLink
            :to="toNewsDetails(textData.lastId)"
            class="s1-switch-item"
            :class="{ 'is-null': !textData.lastId }"
          >
            {{ t('videoText.previous') }} <span>{{ textData.lastIntro || t('videoText.none') }}</span>
          </NuxtLink>
          <NuxtLink
            class="s1-switch-item"
            :to="toNewsDetails(textData.nextId)"
            :class="{ 'is-null': !textData.nextId }"
          >
            {{ t('videoText.next') }} <span>{{ textData.nextIntro || t('videoText.none') }}</span>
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
    }
    .s1-content {
      margin-top: 32rem;
      padding-top: 32rem;
      border-top: 1rem solid #e1e0e0;
      font-family: PingFang SC-Regular;
      video {
        width: 100%;
        max-height: 60vh;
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

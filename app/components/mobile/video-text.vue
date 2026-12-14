<script lang="ts" setup>
import dayjs from 'dayjs';
import { getVideoDetail } from '@/api/web';

const props = defineProps({
  navList: {
    type: Array,
    required: false,
    default: () => [
      {
        title: '',
        path: '/'
      }
    ]
  }
});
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
function toNewsDetails(newId: number) {
  if (newId) {
    return (route.path.replace(/\/\d+$/, `/${newId}`));
  }
}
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
            {{ t('videoText.previous') }} <span>{{ textData.lastIntro }}</span>
          </NuxtLink>
          <NuxtLink
            class="s1-switch-item"
            :to="toNewsDetails(textData.nextId)"
            :class="{ 'is-null': !textData.nextId }"
          >
            {{ t('videoText.next') }} <span>{{ textData.nextIntro }}</span>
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
      font-size: 14rem;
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
      margin-top: 20rem;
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
    .s1-content {
      margin-top: 20rem;
      padding-top: 12rem;
      border-top: 1rem solid #e1e0e0;
      font-family: PingFang SC-Regular;
      video {
        width: 100%;
        max-height: 200rem;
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

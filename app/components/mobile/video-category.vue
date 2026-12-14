<script lang="ts" setup>
import dayjs from 'dayjs';
import { getBroadcastApi } from '@/api/web';

const props = defineProps({
  navList: {
    type: Array,
    required: false,
    default: () => [
      {
        title: 'videoCategory.breadcrumb.home',
        path: '/'
      },
      {
        title: 'videoCategory.breadcrumb.videos',
        path: '/academy/video'
      },
      {
        title: 'videoCategory.breadcrumb.trading',
        path: '/'
      }
    ]
  },
  showSwitch: {
    type: Boolean,
    required: false,
    default: false
  }
});
const { locale, t } = useI18n();
const localePath = useLocalePath();

const total = ref(20);
const route = useRoute();
const typeId = computed(() => {
  const value = route.params.category;
  return Number(value) || 0;
});
// 当前页码
const page = ref(Number(route.query.page) || 1);
// 每页条数，默认为6条/页
const pageSize = ref(Number(route.query.pageSize) || 9);
const { data: listData, error } = await useAsyncData(
  `pc-broadcast-list-${typeId.value}-${page.value}-${pageSize.value}`,
  async () => {
    const res: any = await getBroadcastApi({
      pageSize: pageSize.value,
      pageNum: page.value,
      ...(typeId.value ? { typeId: typeId.value } : {})
    });
    const rowsList = res?.rows || [];
    const rows
      = rowsList.map(({ id, intro, coverObjectKey, publishTs }) => ({ id, intro, coverObjectKey, publishTs }));
    total.value = res?.total || 0;
    return rows;
  },
  {
    default: () => ({ rows: [], total: 0 }),
    watch: [typeId, page, pageSize, locale]
  }
);
if (!listData.value.length || error.value) {
  // 数据不存在，抛出 404
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true // 建议加上，确保在静态生成时也能正确显示错误页
  });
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
              {{ t(item.title) }}
            </NuxtLink>
            <span v-else>
              {{ t(item.title) }}
            </span>
          </template>
        </div>
        <h1 class="s1-title clip-2">
          {{ t('videoCategory.title') }}
        </h1>
        <div class="s1-desc">
          {{ t('videoCategory.description') }}
        </div>
        <div class="s1-list">
          <NuxtLink
            v-for="item in listData"
            :key="item.id"
            class="s1-item"
            :to="localePath(`/academy/video/${typeId}/${item.id}`)"
          >
            <div class="s1-item-img">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                :src="item.coverObjectKey"
              />
            </div>
            <h4 class="s1-item-title clip-2">
              {{ item.intro }}
            </h4>
            <p class="s1-item-date">
              {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
            </p>
          </NuxtLink>
        </div>
        <seo-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[6, 9, 12, 24, 48]"
          :total="total || 0"
          background
          layout="sizes, prev, pager, next"
        />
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
    .s1-desc {
      margin-top: 6rem;
      font-family: PingFang SC-Regular;
      font-size: 12rem;
      color: #4f566b;
    }
    .s1-list {
      margin-top: 24rem;
      gap: 20rem 16rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      .s1-item {
        display: flex;
        flex-direction: column;
        .s1-item-img {
          height: 114rem;
          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 20rem;
          }
        }
        .s1-item-title {
          font-size: 12rem;
          font-weight: 500;
          color: #040e2c;
          margin-block: 12rem 6rem;
        }
        .s1-item-date {
          margin-top: auto;
          color: #4f566b;
          font-family: PingFang SC-Regular;
          font-size: 12rem;
        }
      }
    }
  }
}
</style>

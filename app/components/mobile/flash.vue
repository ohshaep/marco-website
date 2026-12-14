<script lang="ts" setup>
import dayjs from 'dayjs';
import { getMarkerNews, getMarkerTopic } from '@/api/web';

const total = ref(20);
const value = ref('Option1');
const options = [
  {
    value: 'Option1',
    label: '最新发布'
  },
  {
    value: 'Option2',
    label: '最多热度'
  },
  {
    value: 'Option3',
    label: '近一年'
  }
];
const { t, locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
// 从 URL 获取分页参数

const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const {
  data: dataList
} = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    const params = {
      pageSize: pageSize.value,
      pageNum: page.value
    };

    const search = {
      title: '',
      typeId: '2'
    };
    const newsRes = await getMarkerNews(params, search);
    const list = newsRes?.data?.records || [];
    const dataList
      = list.map(({ id, type, typeId, title, synopsis, publishTs, image }) =>
        ({ id, type, typeId, title, synopsis, publishTs, image }));
    total.value = newsRes?.data?.total || 0;
    return dataList;
  },
  {
    watch: [page, pageSize, locale]
  }
);
console.log(dataList.value);
const {
  data: topicData
} = await useAsyncData(
  `market-topic-${locale.value}`,
  async () => {
    const res = await getMarkerTopic();
    const resList = res?.data || [];
    const result
      = resList.map(({ id, title, synopsis, publishTs, type }) => ({ id, title, synopsis, publishTs, type }));
    return result;
  },
  {
    watch: [locale]
  }
);
</script>

<template>
  <main class="flash">
    <section class="s1">
      <div class="s1-container w375">
        <div class="s1-head">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/flash-icon.webp"
          />
          <h1 class="s1-title">
            {{ t('flash.title') }}
          </h1>
        </div>
        <div class="s1-desc">
          {{ t('flash.description') }}
        </div>
        <div class="s1-content">
          <div class="s1-list">
            <NuxtLink
              v-for="(item, index) in dataList"
              :key="index"
              class="s1-item"
              :to="localePath(`/market/flash/${item.id}`)"
            >
              <div class="s1-item-img">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  :src="item.img || item.image"
                />
              </div>
              <div class="s1-item-text">
                <h4 class="s1-item-title clip-1">
                  {{ item.title }}
                </h4>
                <p
                  class="s1-item-desc clip-2"
                  v-html="lazyLoadHtmlImages(item.synopsis?.replace?.(/<[^>]*>/g, ''))"
                />
                <div class="s1-item-date">
                  {{ dayjs(item.publishTs).format('YYYY-MM-DD HH:mm') }}
                </div>
              </div>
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
          <div class="s1-side">
            <h4 class="s1-side-title">
              {{ t('flash.recommended') }}
            </h4>
            <div class="s1-side-list">
              <NuxtLink
                v-for="(item, index) in topicData"
                :key="index"
                class="s1-side-item"
                :to="localePath(`/academy/${item.type}/${item.id}`)"
              >
                <h5 class="s1-side-item-title clip-2">
                  {{ item.title }}
                </h5>
                <p
                  class="s1-side-item-desc clip-2"
                  v-html="lazyLoadHtmlImages(item.synopsis?.replace?.(/<[^>]*>/g, ''))"
                />
                <div class="s1-side-item-date">
                  {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.flash {
  padding-top: 32rem;
  padding-bottom: 32rem;
  background: #f8f8f8;
  .s1-head {
    display: flex;
    align-items: center;
    gap: 6rem;
    img {
      width: 30rem;
    }
    .s1-title {
      font-size: 20rem;
      font-weight: 600;
      color: #040e2c;
    }
  }
  .s1-desc {
    margin-top: 2rem;
    font-size: 12rem;
    font-family: PingFang SC-Regular;
    color: #4f566b;
  }
  .s1-content {
    margin-top: 4rem;
    .s1-list {
      display: flex;
      flex-direction: column;
      .s1-item {
        display: flex;
        gap: 20rem;
        padding-block: 20rem;
        border-bottom: 1rem solid #ddd;
        .s1-item-img {
          flex-shrink: 0;
          width: 150rem;

          img {
            max-height: 103rem;
            border-radius: 16rem;
          }
        }
        .s1-item-text {
          align-self: stretch;
          display: flex;
          flex-direction: column;
          .s1-item-title {
            font-weight: 600;
            font-size: 16rem;
            color: #00245e;
          }
          .s1-item-desc {
            margin-top: 12rem;
            color: #4f566b;
            font-size: 12rem;
            margin-bottom: 10rem;
          }
          .s1-item-date {
            margin-top: auto;
            font-family: PingFang SC-Regular;
            color: #4f566b;
            font-size: 12rem;
          }
        }
      }
    }
    .s1-side {
      margin-top: 32rem;
      .s1-side-title {
        font-size: 16rem;
        color: #040e2c;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 8rem;
        &::before {
          content: '';
          display: inline-block;
          width: 3rem;
          height: 16rem;
          background-color: #00245e;
          border-radius: 2rem;
        }
      }
      .s1-side-list {
        margin-top: 15rem;
        display: flex;
        flex-direction: column;
        gap: 20rem;
        .s1-side-item {
          padding: 12rem;
          border-radius: 12rem;
          background-color: #fff;
          box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.2);
          .s1-side-item-title {
            font-weight: 500;
            font-size: 16rem;
            color: #040e2c;
          }
          .s1-side-item-desc {
            margin-top: 12rem;
            font-size: 12rem;
            color: #4f566b;
          }
          .s1-side-item-date {
            margin-top: 12rem;
            font-size: 12rem;
            color: #4f566b;
          }
        }
      }
    }
  }
}
</style>

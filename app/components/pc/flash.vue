<script lang="ts" setup>
import dayjs from 'dayjs';
import { getMarkerNews } from '@/api/web';

const total = ref(20);
const { t, locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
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
</script>

<template>
  <main class="flash">
    <section class="s1">
      <div class="s1-container w1200">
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
                <h4 class="s1-item-title">
                  {{ item.title }}
                </h4>
                <p
                  class="s1-item-desc clip-2"
                  v-html="lazyLoadHtmlImages(item.synopsis?.replace?.(/<[^>]*>/g, ''))"
                />
                <div class="s1-item-date">
                  {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
                </div>
              </div>
            </NuxtLink>
          </div>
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
.flash {
  padding-top: 164rem;
  padding-bottom: 100rem;
  background: #f8f8f8;
  .s1-head {
    display: flex;
    align-items: center;
    gap: 23rem;
    img {
      width: 62rem;
    }
    .s1-title {
      font-size: 40rem;
      font-weight: 600;
      color: #040e2c;
    }
  }
  .s1-desc {
    margin-top: 12rem;
    font-size: 16rem;
    font-family: PingFang SC-Regular;
    color: #4f566b;
  }
  .s1-content {
    margin-top: 50rem;
    display: flex;
    gap: 32rem;
    .s1-list {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 50rem;
      .s1-item {
        display: flex;
        gap: 20rem;
        .s1-item-img {
          flex-shrink: 0;
          width: 242rem;

          img {
            max-height: 167rem;
            border-radius: 16rem;
          }
        }
        .s1-item-text {
          align-self: stretch;
          display: flex;
          flex-direction: column;
          .s1-item-title {
            font-weight: 600;
            font-size: 20rem;
            color: #040e2c;
          }
          .s1-item-desc {
            margin-top: 16rem;
            color: #4f566b;
            font-size: 16rem;
            margin-bottom: 20rem;
          }
          .s1-item-date {
            margin-top: auto;
            font-family: PingFang SC-Regular;
            color: #4f566b;
            font-size: 16rem;
          }
        }
        &:hover {
          .s1-item-text {
            .s1-item-title {
              color: #00245e;
            }
          }
        }
      }
    }
    .s1-side {
      width: 281rem;
      flex-shrink: 0;
      .s1-side-title {
        font-size: 26rem;
        color: #040e2c;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 8rem;
        &::before {
          content: '';
          width: 4rem;
          height: 22rem;
          background-color: #00245e;
          border-radius: 2rem;
        }
      }
      .s1-side-list {
        margin-top: 20rem;
        display: flex;
        flex-direction: column;
        gap: 20rem;
        .s1-side-item {
          padding: 20rem 24rem;
          border-radius: 20rem;
          background-color: #fff;
          .s1-side-item-title {
            font-weight: 500;
            font-size: 20rem;
            color: #040e2c;
          }
          .s1-side-item-desc {
            margin-top: 12rem;
            font-size: 16rem;
            color: #4f566b;
          }
          .s1-side-item-date {
            margin-top: 12rem;
            font-size: 16rem;
            color: #4f566b;
          }
          &:hover {
            box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.2);
          }
        }
      }
    }
  }

  .s1-info {
    margin-block: 20rem 8rem;
    color: #4f566b;
    font-size: 16rem;
    font-family: PingFang SC-Regular;
  }
}
</style>

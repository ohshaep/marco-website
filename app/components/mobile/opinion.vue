<script lang="ts" setup>
import dayjs from 'dayjs';
import { getMarkerNews } from '@/api/web';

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
  `market-news-${page.value}-${pageSize.value}-${locale.value}`,
  async () => {
    const params = {
      pageSize: pageSize.value,
      pageNum: page.value
    };

    const search = {
      title: '',
      typeId: '1'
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
  <main class="opinion">
    <section class="s1">
      <div class="s1-container w375">
        <div class="s1-head">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/light-bulb.webp"
          />
          <h1 class="s1-title">
            独家观点
          </h1>
        </div>
        <div class="s1-desc">
          24小时全球金融市场实时动态，助您把握交易机会
        </div>
        <!-- <div class="s1-top">
          <div class="s1-tags">
            <div class="s1-tag">
              全部品种
            </div>
            <div class="s1-tag">
              商品
            </div>
            <div class="s1-tag">
              外汇
            </div>
            <div class="s1-tag">
              数字货币
            </div>
            <div class="s1-tag">
              指数
            </div>
          </div>
          <div class="s1-select">
            <div class="s1-select-desc">
              排序：
            </div>
            <el-select
              v-model="value"
              placeholder="Select"
              style="width: 124rem"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
        </div> -->
        <div class="s1-list">
          <NuxtLink
            v-for="(item, index) in dataList"
            :key="index"
            :to="localePath(`/market/opinion/${item.id}`)"
            class="s1-item"
          >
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
          </NuxtLink>
        </div>
        <div class="s1-info">
          *观点仅供参考，不构成投资建议
        </div>
        <seo-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[6, 12, 24, 48]"
          :total="total || 0"
          background
          layout="sizes, prev, pager, next"
        />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.opinion {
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
  .s1-top {
    margin-top: 32rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .s1-tags {
      display: flex;
      align-items: center;
      gap: 30rem;
      .s1-tag {
        padding: 8rem 24rem;
        border-radius: 100rem;
        background: #f3f6fb;
        font-size: 20rem;
        color: #040e2c;
        &:hover {
          background: #00245e;
          color: #fff;
          cursor: pointer;
        }
        &.active {
          background: #00245e;
          color: #fff;
          font-weight: 600;
        }
      }
    }
    .s1-select {
      display: flex;
      align-items: center;

      .s1-select-desc {
        color: #040e2c;
        font-size: 16rem;
      }
      :deep(.el-select) {
        --el-color-primary: #040e2c;
        --el-border-radius-base: 8rem;
        .el-select__wrapper {
          padding: 9rem 20rem;
          font-size: 16rem;
          min-height: 40rem;
          box-shadow: 0 0 0 1px #00245e;
          &.is-focused {
            box-shadow: 0 0 0 1px #00245e;
          }
        }
      }
    }
  }
  .s1-list {
    display: flex;
    flex-direction: column;
    gap: 20rem;
    margin-top: 32rem;
    .s1-item {
      background: #fff;
      border-radius: 12rem;
      padding: 12rem;
      .s1-item-title {
        font-weight: 600;
        font-size: 16rem;
        color: #040e2c;
      }
      .s1-item-desc {
        margin-top: 12rem;
        color: #4f566b;
        font-size: 12rem;
      }
      .s1-item-date {
        margin-top: 10rem;
        font-family: PingFang SC-Regular;
        color: #4f566b;
        font-size: 12rem;
      }
      &:hover {
        outline: 1rem solid #00245e;
        .s1-item-title {
          color: #00245e;
        }
      }
    }
  }
  .s1-info {
    margin-block: 16rem 0;
    color: #4f566b;
    font-size: 12rem;
    font-family: PingFang SC-Regular;
  }
}
</style>

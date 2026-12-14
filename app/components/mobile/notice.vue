<script lang="ts" setup>
import dayjs from 'dayjs';
import { getNoticeList, getNoticeType } from '~/api/web';

const localePath = useLocalePath();
const { t, locale } = useI18n();
const route = useRoute();
const queryValue = (value: unknown) => Array.isArray(value) ? value[0] || '' : value || '';
const code = computed(() => String(queryValue(route.query.code)));
const titleQuery = computed(() => String(queryValue(route.query.title)));
const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const title = ref(titleQuery.value);

const { data: typeList } = await useAsyncData(
  `pc-notice-types-${locale.value}`,
  async () => {
    const res = (await getNoticeType() as any)?.data || [];
    return res.map(({ name, code }) => ({ name, code }));
  },
  { default: () => [], watch: [locale] }
);
function search() {
  if (code.value) {
    navigateTo(localePath(`/about/notice?code=${code.value}&title=${title.value}`));
  }
  else {
    navigateTo(localePath(`/about/notice?title=${title.value}`));
  }
}

const { data: noticeData } = await useAsyncData(
  `pc-notice-list-${locale.value}`,
  async () => {
    const res: any = await getNoticeList({
      pageSize: pageSize.value,
      pageNum: page.value,
      ...(code.value ? { code: code.value } : {}),
      ...(titleQuery.value ? { title: titleQuery.value } : {})
    });
    const resList = res?.rows || [];
    const rows
      = resList.map(({ id, typeName, title, synopsis, publishTs, typeId }) =>
        ({ id, typeName, title, synopsis, publishTs, typeId }));
    return { rows, total: res?.total || 0 };
  },
  {
    default: () => ({ rows: [], total: 0 }),
    watch: [locale, code, titleQuery, page, pageSize]
  }
);
const dataList = computed(() => noticeData.value?.rows || []);
const total = computed(() => noticeData.value?.total || 0);
</script>

<template>
  <main class="notice">
    <section class="s1">
      <div class="s1-container">
        <div class="w375">
          <h1 class="banner-title">
            {{ t('noticePage.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('noticePage.description') }}
          </p>
          <div class="s1-bg">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/h5-notice-1-bg.webp"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="s2">
      <div class="s2-container">
        <div class="s2-head">
          <div class="s2-tags">
            <NuxtLink
              class="s2-tag"
              :class="{ active: code === '' }"
              :to="localePath(`/about/notice`)"
            >
              {{ t('noticePage.all') }}
            </NuxtLink>
            <NuxtLink
              v-for="value in typeList"
              :key="value.code"
              class="s2-tag"
              :class="{ active: code === value.code }"
              :to="localePath(`/about/notice?code=${value.code}`)"
            >
              {{ value.name }}
            </NuxtLink>
          </div>
          <div class="s2-search">
            <SvgIcon
              name="search"
              size="16rem"
            />
            <input
              v-model="title"
              type="text"
              :placeholder="t('noticePage.search')"
              @keydown.enter="search"
            >
          </div>
        </div>
        <div class="s2-list">
          <NuxtLink
            v-for="item in dataList"
            :key="item.id"
            class="s2-item"
            :to="localePath(`/about/notice/${item.id}`)"
          >
            <div class="s2-item-head">
              <div class="s2-item-tag">
                {{ item.typeName }}
              </div>
              <h3 class="s2-item-title clip-1">
                {{ item.title }}
              </h3>
            </div>
            <p
              class="s2-item-desc"
              v-html="lazyLoadHtmlImages(item.synopsis?.replace?.(/<[^>]*>/g, ''))"
            />
            <div class="s2-item-date">
              {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
            </div>
          </NuxtLink>
        </div>
        <seo-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[6, 12, 24, 48]"
          background
          layout="sizes, prev, pager, next"
          :total="total"
        />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.notice {
  background: #f8f8f8;
  .s1 {
    background: linear-gradient(180deg, #001232 0%, #011746 100%);
    padding-block: 32rem 50rem;
    text-align: center;
    .s1-container {
      width: 100%;
      .banner-title {
        color: #fff;
        font-size: 24rem;
      }
      .s1-desc {
        margin-top: 6rem;
        opacity: 0.7;
        font-size: 14rem;
      }
      .s1-bg {
        margin-top: 40rem;
        margin-inline: auto;
        width: 127rem;
      }
    }
  }
  .s2 {
    padding-bottom: 32rem;
    margin-top: 12rem;
    .s2-head {
      .s2-tags {
        display: flex;
        gap: 12rem;
        overflow-x: auto;
        padding-inline: 16rem;
        &::-webkit-scrollbar {
          display: none;
        }
        .s2-tag {
          padding: 5rem 24rem;
          color: #040e2c;
          background: #f3f6fb;
          border-radius: 100rem;
          font-size: 16rem;
          white-space: nowrap;
          &.active {
            font-weight: 600;
            color: #fff;
            background: #00245e;
          }
          &:hover {
            color: #fff;
            background: #00245e;
          }
        }
      }
      .s2-search {
        position: relative;
        margin-top: 16rem;
        margin-inline: 16rem;
        height: 36rem;
        .iconfont {
          position: absolute;
          z-index: 1;
          left: 12rem;
          top: 10rem;
        }
        input {
          height: 100%;
          padding-block: 11rem;
          color: #040e2cb5;
          outline: 1rem solid #00245e;
          border-radius: 8rem;
          background: #fff;
          padding-left: 38rem;
          width: 100%;
        }
      }
    }
    .s2-list {
      padding-inline: 16rem;
      margin-top: 32rem;
      display: flex;
      flex-direction: column;
      gap: 20rem;
      .s2-item {
        padding: 12rem;
        border-radius: 12rem;
        background: #fff;
        .s2-item-head {
          display: flex;
          gap: 8rem;
          align-items: center;
          .s2-item-tag {
            padding: 3rem 10rem;
            min-width: 68rem;
            border-radius: 4rem;
            background: #e6ebf9;
            color: #21468d;
            text-align: center;
            font-size: 12rem;
            white-space: nowrap;
          }
          .s2-item-title {
            color: #040e2c;
            font-size: 16rem;
            font-weight: 600;
          }
        }
        .s2-item-desc {
          margin-top: 12rem;
          font-size: 12rem;
          color: #4f566b;
          line-height: 17rem;
          font-family: PingFang SC-Regular;
        }
        .s2-item-date {
          margin-top: 10rem;
          color: #999;
          font-size: 12rem;
          font-family: PingFang SC-Regular;
        }
      }
    }
  }
}
</style>

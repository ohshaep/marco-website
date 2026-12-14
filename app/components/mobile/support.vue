<script lang="ts" setup>
import { getInvestmentList, getTradeClassify } from '@/api/web';

const localePath = useLocalePath();
const { t, locale } = useI18n();
const route = useRoute();
const router = useRouter();
const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const total = ref(20);
function handleSizeChange() {
  router.push({
    path: route.path,
    query: {
      pageNum: page.value,
      pageSize: pageSize.value
    }
  });
}

const code = route.params.code;
const { data: classifyData } = await useAsyncData(
  `academy-${locale.value}-aa`,
  async () => {
    const res = await getTradeClassify();
    return res.data || [{}];
  },
  {
    watch: [locale]
  }
);
const { data: textData } = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    const res = await getInvestmentList({ code, pageNum: page.value, pageSize: pageSize.value });
    return res.data || [];
  },
  {
    watch: [page, pageSize, locale]
  }
);
total.value = textData.value.total;
onMounted(() => {
  const dom = document.querySelector('.s1-tag.active');
  if (dom) {
    dom.scrollIntoView({
      inline: 'center', // 水平居中
      block: 'nearest', // 垂直方向尽量不动
      behavior: 'instant'
    });
  }
});
</script>

<template>
  <main class="support">
    <section class="s1">
      <div class="s1-container">
        <h1 class="banner-title">
          {{ t('supportPage.title') }}
        </h1>
        <div class="banner-subtitle mt-80">
          {{ t('supportPage.subtitle') }}
        </div>
        <div class="s1-tags">
          <div
            v-for="(item, index) in classifyData"
            :key="index"
            class="s1-tag"
            :class="{ active: item.code === code }"
          >
            <NuxtLink
              :to="localePath(`/academy/${item.code}`)"
              class="s1-tag-link"
            >
              {{ item.name }}
            </NuxtLink>
          </div>
        </div>
        <div class="s1-list  w375">
          <NuxtLink
            v-for="item in textData.records"
            :key="item.id"
            :to="localePath(`/academy/${item.type}/${item.id}`)"
            class="s1-list-item"
          >
            <h4 class="s1-item-title clip-1">
              {{ item.title }}
            </h4>
            <div
              class="s1-item-desc clip-2"
              v-html="item.synopsis"
            />
            <div class="s1-item-date">
              {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
            </div>
          </NuxtLink>
        </div>
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[6, 12, 24, 48]"
          background
          layout="sizes, prev, pager, next"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleSizeChange"
        />
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.support {
  background-color: #f8f8f8;
  .s1 {
    background: url('https://jyweb.hdbtkj.com/web/macro/h5-support-1-bg.webp') no-repeat;
    background-size: 100% auto;
    text-align: center;
    padding-top: 58rem;
    padding-bottom: 32rem;
    .banner-title {
      color: #fff;
      font-size: 24rem;
      line-height: 34rem;
    }
    .banner-subtitle {
      margin-top: 6rem;
      color: #fff;
      font-family: PingFang SC-Regular;
      font-size: 14rem;
    }
    .s1-tags {
      margin-top: 69rem;
      width: 100%;
      padding-inline: 16rem;
      display: flex;
      gap: 12rem;
      align-items: center;
      overflow: auto;
      &::-webkit-scrollbar {
        display: none;
      }

      .s1-tag {
        padding: 5rem 24rem;
        border-radius: 100rem;
        font-size: 16rem;
        color: #040e2c;
        background: #f3f6fb;
        white-space: nowrap;
        -webkit-user-select: none; /* Safari */
        -moz-user-select: none; /* 老版本 Firefox */
        -ms-user-select: none; /* IE/Edge */
        user-select: none;
        &.active {
          background: #00245e;
          font-weight: 500;
          color: #fff;
        }
        &:hover {
          background: #00245e;
          color: #fff;
        }
      }
    }
    .s1-list {
      margin-top: 20rem;
      display: flex;
      flex-direction: column;
      gap: 20rem;
      text-align: left;
      .s1-list-item {
        background: #fff;
        border-radius: 8rem;
        padding: 12rem;
        --color: #040e2c;
        &:hover {
          outline: 1rem solid #00245e;
          --color: #00245e;
        }

        .s1-item-title {
          font-weight: 600;
          font-size: 16rem;
          color: #040e2c;
          color: var(--color);
        }
        .s1-item-desc {
          margin-top: 12rem;
          font-family: PingFang SC-Regular;
          font-size: 14rem;
          color: #4f566b;
        }
        .s1-item-date {
          margin-top: 10rem;
          font-family: PingFang SC-Regular;
          font-size: 12rem;
          color: #4f566b;
        }
      }
    }
  }
}
</style>

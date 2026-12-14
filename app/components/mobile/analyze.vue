<script lang="ts" setup>
import dayjs from 'dayjs';
import { getAnalyzeList, getAnalyzeName } from '@/api/web';

const { t, locale } = useI18n();
const route = useRoute();
const { openRegister } = useRegister();
const total = ref(20);
const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const { data: dataList } = await useAsyncData(
  `${route.fullPath}-1`,
  async () => {
    const params = {
      pageNum: page.value,
      pageSize: pageSize.value
    };
    const res: any = await getAnalyzeList(params);
    total.value = res?.total || 20;
    return res.rows || [];
  },
  {
    watch: [locale]
  }
);
const { data: dataName } = await useAsyncData(
  'analyze-name',
  async () => {
    const res = await getAnalyzeName();
    return res.data || {
      name: '阿彩',
      tags: '季礼敦',
      intro: '天灵灵地灵灵'
    };
  },
  {
    watch: [locale]
  }
);
</script>

<template>
  <main class="analyze">
    <section class="s1">
      <div class="s1-container w375">
        <div class="s1-head">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/analyze-s1-icon.webp"
          />
          <h1 class="s1-title">
            {{ t('analyze.title') }}
          </h1>
        </div>
        <p class="s1-desc">
          {{ t('analyze.description') }}
        </p>
        <div class="s1-person">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            :src="dataName.image"
          />
          <div class="s1-person-detail">
            <h4 class="s1-person-title">
              {{ dataName.name }}
            </h4>
            <div class="s1-person-job">
              {{ dataName.tags }}
            </div>
          </div>
          <p class="s1-person-desc">
            {{ dataName.intro }}
          </p>
        </div>
        <div class="s1-time-list">
          <div class="s1-time-item">
            <h4 class="s1-time-item-title">
              {{ t('analyze.stats.experience.value') }}
            </h4>
            <p class="s1-time-item-desc">
              {{ t('analyze.stats.experience.label') }}
            </p>
          </div>
          <div class="s1-time-item">
            <h4 class="s1-time-item-title">
              {{ t('analyze.stats.subscribers.value') }}
            </h4>
            <p class="s1-time-item-desc">
              {{ t('analyze.stats.subscribers.label') }}
            </p>
          </div>
          <div class="s1-time-item">
            <h4 class="s1-time-item-title">
              {{ t('analyze.stats.reports.value') }}
            </h4>
            <p class="s1-time-item-desc">
              {{ t('analyze.stats.reports.label') }}
            </p>
          </div>
        </div>

        <h6 class="s1-list-title">
          {{ t('analyze.dailyColumn') }}
        </h6>
        <div class="s1-list">
          <NuxtLink
            v-for="value in dataList"
            :key="value.id"
            :to="$localePath(`/market/${value.id}`)"
            class="s1-item"
          >
            <h4 class="s1-item-title">
              {{ value.title }}
            </h4>
            <p class="s1-item-desc clip-1">
              {{ value.description }}
            </p>
            <div class="s1-item-date">
              {{ dayjs(value.publishTs).format('YYYY-MM-DD HH:mm') }}
            </div>
          </NuxtLink>
        </div>
        <p class="s1-list-info">
          {{ t('analyze.disclaimer') }}
        </p>
        <seo-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :page-sizes="[6, 9, 12, 24, 48]"
          :total="total || 0"
          background
          layout="sizes, prev, pager, next"
        />
        <div class="s1-bottom">
          <div class="s1-bottom-left">
            <h5 class="s1-bottom-title">
              {{ t('analyze.subscribe.title') }}
            </h5>
            <p class="s1-bottom-desc">
              {{ t('analyze.subscribe.description') }}
            </p>
          </div>
          <div class="s1-bottom-right">
            <button
              class="s1-bottom-btn"
              @click="openRegister"
            >
              {{ t('analyze.subscribe.action') }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.analyze {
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
  .s1-person {
    margin-top: 32rem;
    display: flex;
    gap: 16rem;
    align-items: center;
    padding: 12rem;
    border-radius: 16rem;
    box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
    background-color: #fff;
    flex-wrap: wrap;
    img {
      width: 150rem;
      height: 150rem;
    }
    .s1-person-detail {
      .s1-person-title {
        font-size: 20rem;
        font-weight: 600;
        color: #040e2c;
      }
      .s1-person-job {
        margin-top: 12rem;
        padding: 9rem 12rem;
        font-size: 14rem;
        font-weight: 500;
        color: #00245e;
        background: #e5eaf9;
        border-radius: 8rem;
        width: fit-content;
      }
    }
    .s1-person-desc {
      width: 100%;
      margin-top: 16rem;
      color: #4f566b;
      font-size: 14rem;
      font-family: PingFang SC-Regular;
    }
  }
  .s1-time-list {
    margin-top: 20rem;
    padding: 12rem;
    background: #00245e;
    border-radius: 12rem;
    display: flex;
    justify-content: space-between;
    text-align: center;
    .s1-time-item-title {
      font-weight: 600;
      font-size: 16rem;
    }
    .s1-time-item-desc {
      margin-top: 6rem;
      font-size: 12rem;
      color: rgba(255, 255, 255, 0.8);
    }
  }
  .s1-list-title {
    margin-top: 32rem;
    font-size: 24rem;
    color: #040e2c;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6rem;
    &::before {
      content: '';
      width: 3rem;
      height: 20rem;
      border-radius: 2rem;
      background: #00245e;
    }
  }
  .s1-list {
    margin-top: 32rem;
    display: flex;
    flex-direction: column;
    gap: 20rem;
    .s1-item {
      padding: 12rem;
      background-color: #fff;
      border-radius: 12rem;
      &:hover {
        box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
        outline: 1px solid #00245e;
        .s1-item-title {
          color: #00245e;
        }
      }
      .s1-item-title {
        color: #040e2c;
        font-size: 16rem;
        font-weight: 600;
      }
      .s1-item-date {
        margin-top: 12rem;
        font-size: 12rem;
        font-family: PingFang SC-Regular;
        color: #4f566b;
      }
      .s1-item-desc {
        margin-top: 12rem;
        color: #4f566b;
        font-size: 12rem;
        font-family: PingFang SC-Regular;
      }
    }
  }
  .s1-list-info {
    margin-top: 12rem;
    color: #4f566b;
    font-size: 12rem;
    font-family: PingFang SC-Regular;
  }
  .s1-bottom {
    margin-top: 32rem;
    padding-inline: 28rem;
    height: 279rem;
    background: url(https://jyweb.hdbtkj.com/web/macro/h5-analyze-s1-bottom-bg.webp);
    background-repeat: no-repeat;
    background-size: cover;
    padding-top: 44rem;
    .s1-bottom-title {
      font-size: 28rem;
      font-weight: 600;
    }
    .s1-bottom-desc {
      margin-top: 8rem;
      font-size: 15rem;
      font-family: PingFang SC-Regular;
      color: rgba(255, 255, 255, 0.62);
    }
    .s1-bottom-btn {
      margin-top: 52rem;
      padding: 14rem 40rem;
      background-color: #fff;
      font-size: 16rem;
      color: #00245e;
      font-weight: 600;
      border-radius: 30rem;
    }
  }
}
</style>

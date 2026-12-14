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
      name: '',
      tags: '',
      intro: ''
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
      <div class="s1-container w1200">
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
            <p class="s1-person-desc">
              {{ dataName.intro }}
            </p>
          </div>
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
            <div class="s1-item-head">
              <h4 class="s1-item-title">
                {{ value.title }}
              </h4>
              <div class="s1-item-date">
                {{ dayjs(value.publishTs).format('YYYY-MM-DD HH:mm') }}
              </div>
            </div>
            <p class="s1-item-desc clip-1">
              {{ value.description }}
            </p>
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
  .s1-person {
    margin-top: 50rem;
    display: flex;
    gap: 30rem;
    align-items: center;
    padding: 20rem 30rem;
    border-radius: 20rem;
    box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
    background-color: #fff;
    img {
      width: 240rem;
      height: 371rem;
    }
    .s1-person-detail {
      width: 720rem;
      .s1-person-title {
        font-size: 26rem;
        font-weight: 600;
        color: #040e2c;
      }
      .s1-person-job {
        margin-top: 12rem;
        padding: 9rem 24rem;
        font-weight: 500;
        color: #00245e;
        background: #e5eaf9;
        border-radius: 8rem;
        width: fit-content;
      }
      .s1-person-desc {
        margin-top: 20rem;
        color: #4f566b;
      }
    }
  }
  .s1-time-list {
    margin-top: 32rem;
    padding-block: 40rem;
    background: #00245e;
    border-radius: 20rem;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    text-align: center;
    .s1-time-item {
      position: relative;
      &:nth-child(n + 2)::after {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 1rem;
        height: 100%;
        background-color: #fff;
        opacity: 0.7;
      }
    }
    .s1-time-item-title {
      font-weight: 600;
      font-size: 40rem;
    }
  }
  .s1-list-title {
    margin-top: 50rem;
    font-size: 32rem;
    color: #040e2c;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8rem;
    &::before {
      content: '';
      width: 4rem;
      height: 30rem;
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
      padding: 32rem;
      background-color: #fff;
      border-radius: 16rem;
      &:hover {
        cursor: pointer;
        box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
        outline: 1px solid #00245e;
        .s1-item-title {
          color: #00245e;
        }
      }
      .s1-item-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .s1-item-title {
        color: #040e2c;
        font-size: 20rem;
        font-weight: 600;
      }
      .s1-item-date {
        font-size: 16rem;
        font-family: PingFang SC-Regular;
        color: #4f566b;
      }
      .s1-item-desc {
        margin-top: 16rem;
        color: #4f566b;
        font-family: PingFang SC-Regular;
      }
    }
  }
  .s1-list-info {
    margin-top: 20rem;
    color: #4f566b;
    font-family: PingFang SC-Regular;
  }
  .s1-bottom {
    margin-top: 100rem;
    padding-inline: 50rem;
    height: 230rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: url(https://jyweb.hdbtkj.com/web/macro/analyze-s1-bottom-bg.webp);
    background-repeat: no-repeat;
    background-size: cover;
    .s1-bottom-title {
      font-size: 36rem;
      font-weight: 600;
    }
    .s1-bottom-desc {
      margin-top: 12rem;
      font-family: PingFang SC-Regular;
    }
    .s1-bottom-btn {
      padding: 15rem 40rem;
      background-color: #fff;
      font-size: 20rem;
      color: #00245e;
      font-weight: 600;
      border-radius: 44rem;
      &:hover {
        background: #006cf6;
        color: #fff;
      }
    }
  }
}
</style>

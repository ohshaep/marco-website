<script lang="ts" setup>
import dayjs from 'dayjs';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { getCountdownArray, markUpcomingEvents, updateCountdown } from '@/utils/until';
import {
  countdownList,
  getNonFormCalendar,
  getNonFormSpecial,
  getNoticeList,
  irhpc,
  officialListData,
  recentListData
} from '~/api/web';

const localePath = useLocalePath();
const { t, locale } = useI18n();
const countdownUnits = computed(() => ({
  day: '天',
  hour: '时',
  minute: '分',
  second: '秒'
}));
const countdownUnitList = computed(() => [
  countdownUnits.value.day,
  countdownUnits.value.hour,
  countdownUnits.value.minute,
  countdownUnits.value.second
]);
function formatTimelineDate(dateTs: string) {
  return dayjs(dateTs).format('MM月DD日');
}
const list = ref({
  data: [],
  total: 20
});
  // 当前页码
const currentPage = ref(1);
// 每页条数，默认为6条/页
const pageSize = ref(8);

const countdown = ref([
  { value: '00', unit: countdownUnits.value.day },
  { value: '00', unit: countdownUnits.value.hour },
  { value: '00', unit: countdownUnits.value.minute },
  { value: '00', unit: countdownUnits.value.second }
]);
watch(locale, () => {
  countdown.value = countdown.value.map((item, index) => ({
    ...item,
    unit: countdownUnitList.value[index]
  }));
});

const timeline = ref([
  { dateTs: '2026-02-11 21:30:00', upcoming: 0 },
  { dateTs: '2026-03-11 21:30:00', upcoming: 0 },
  { dateTs: '2026-04-11 21:30:00', upcoming: 0 },
  { dateTs: '2026-05-11 21:30:00', upcoming: 0 },
  { dateTs: '2026-06-11 21:30:00', upcoming: 0 },
  { dateTs: '2026-07-11 21:30:00', upcoming: 1 }
]);
const noticeList = ref([]);
const specialList = ref([]);
const rateList = ref([
  { title: '公布时间', content: '' },
  { title: '当前利率', content: '' },
  { title: '本次变动', content: '' },
  { title: '下次公布', content: '' },
  { title: '下次预测', content: '' },
  { title: '最近膨胀', content: '' }
]);
const recentList = ref([]);
const probabilityList = ref<any[]>([]);
const officialList = ref([]);

const { data: federalData } = await useAsyncData(
  `mobile-federal-data${locale.value}`,
  async () => {
    const [
      countdownRes,
      listRes,
      noticeRes,
      specialRes,
      recentRes,
      probabilityRes,
      officialRes
    ]
      = await Promise.all([
        countdownList({ type: 2 }),
        getNonFormCalendar({ pageNum: currentPage.value, pageSize: pageSize.value }),
        getNoticeList({ code: 'federal', pageNum: 1, pageSize: 6 }),
        getNonFormSpecial({ code: 'fedMeeting' }),
        recentListData(),
        irhpc(),
        officialListData()
      ]);
    const events = [...((countdownRes as any)?.data || [])]
      .sort((a, b) => new Date(a.dateTs).getTime() - new Date(b.dateTs).getTime());
    const timelineData = markUpcomingEvents(events);
    const probabilityData = ((probabilityRes as any)?.data || []).map((item: any) => ({
      ...item,
      percentage: (
        item.data.reduce((sum: number, current: any) => sum + current.percentage, 0)
        / item.data.length
      ).toFixed(2)
    }));
    return {
      timeline: timelineData,
      list: { data: (listRes as any)?.rows || [], total: (listRes as any)?.total || 0 },
      notice: (noticeRes as any)?.rows || [],
      special: (specialRes as any)?.data.map(({ id, title, img, content }) =>
        ({ id, title, img, content })) || [],
      recent: (recentRes as any)?.code === 200 ? (recentRes as any).data?.slice(0, 6) || [] : [],
      probability: probabilityData,
      official: (officialRes as any) || []
    };
  },
  { watch: [locale, currentPage, pageSize] }
);
federalData.value.recent.forEach?.((item, index) => {
  if (index === 0) {
    rateList.value[3].content = dayjs(item.sreleaseDate).format('YYYY-MM-DD HH:mm');
    rateList.value[4].content = `${item.currentInterestRateMin}-${item.currentInterestRateMax}%`;
    rateList.value[5].content = item.recentInflation;
  }
  if (index === 1) {
    rateList.value[0].content = dayjs(item.sreleaseDate).format('YYYY-MM-DD HH:mm');
    rateList.value[1].content = `${item.currentInterestRateMin}-${item.currentInterestRateMax}%`;
    rateList.value[2].content = item.currentChange;
  }
});

watch(federalData, (data) => {
  if (!data) {
    return;
  }
  timeline.value = data.timeline;
  list.value = data.list;
  noticeList.value = data.notice;
  specialList.value = data.special;
  recentList.value = data.recent;
  probabilityList.value = data.probability;
  officialList.value = data.official;
}, { immediate: true });

let countdownTimer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  const upcoming = timeline.value.find(item => item.upcoming === 1);
  if (!upcoming) {
    return;
  }
  countdown.value = getCountdownArray(upcoming.dateTs, countdownUnits.value);
  countdownTimer = setInterval(() => {
    const result = updateCountdown(countdown.value);
    if (result) {
      countdown.value = result;
    }
  }, 1000);
});
onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }
});
</script>

<template>
  <main class="federal">
    <section class="federal-1">
      <div class="federal-1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="/wwgjs/h5-federal-1-bg.webp"
        />
      </div>
      <div class="federal-content">
        <div class="w375">
          <h1 class="banner-title mb-16 text-center">
            美联储仪息
          </h1>
          <div class="banner-subtitle text-center whitespace-pre-line">
            大事件大机遇 · 解读财富密码
          </div>
          <div class="federal-1-data">
            <h4 class="federal-1-data-title">
              2026年FOMC会议开幕时间
            </h4>
            <div class="federal-1-data-date">
              <template
                v-for="(item, index) in countdown"
                :key="index"
              >
                <span class="date">{{ Array.from(String(item.value))[0] }}</span>
                <span class="date">{{ Array.from(String(item.value))[1] }}</span>
                <span
                  v-if="index !== countdown.length - 1"
                  class="str"
                >
                  :
                </span>
              </template>
            </div>
            <div class="unit-list">
              <span
                v-for="(item, index) in countdown"
                :key="index"
                class="unit"
              >{{ item.unit }}</span>
            </div>
          </div>
        </div>
        <div class="date-line">
          <div
            v-for="item in timeline.slice(
              timeline.findIndex((item) => item.upcoming === 1) - 2,
              timeline.findIndex((item) => item.upcoming === 1),
            )"
            class="date-point"
          >
            {{ formatTimelineDate(item.dateTs) }}
          </div>
          <div
            v-for="item in timeline.slice(
              timeline.findIndex((item) => item.upcoming === 1),
              timeline.findIndex((item) => item.upcoming === 1) + 3,
            )"
            class="date-point right"
            :class="{ active: item.upcoming }"
          >
            {{ formatTimelineDate(item.dateTs) }}
          </div>
        </div>
      </div>
    </section>
    <section class="federal-2">
      <div class="w375 federal-content">
        <h2 class="h2 text-center">
          利息决议的变化及其影响
        </h2>
        <div class="rate-container">
          <div class="rate-data">
            <p class="title">
              关键利率及数据
            </p>
            <ul class="list">
              <template
                v-for="(item, index) in rateList"
                :key="index"
              >
                <li class="item">
                  <p class="item-title">
                    {{ item.title }}
                  </p>
                  <p class="item-content">
                    {{ item.content }}
                  </p>
                </li>
              </template>
            </ul>
            <div class="echarts-box">
              <p class="chart-title">
                利率走势
              </p>
              <federalPLineChart />
            </div>
          </div>
          <div class="rate-effect">
            <p class="title">
              美联储利率变化及影响
            </p>
            <table class="table">
              <thead class="table-thead">
                <tr>
                  <template
                    v-for="(item, index) in [
                      '决议时间',
                      '变动基点',
                      '变动后利率',
                    ]"
                    :key="index"
                  >
                    <th class="table-cell whitespace-pre-line">
                      {{ item }}
                    </th>
                  </template>
                </tr>
              </thead>
              <tbody class="table-tbody">
                <template
                  v-for="(item, index) in recentList"
                  :key="index"
                >
                  <tr>
                    <td class="table-cell">
                      {{ dayjs(item.sreleaseDate).format(`YYYY-MM-DD`) }}
                    </td>
                    <td
                      v-if="item.currentChange >= 0"
                      class="table-cell"
                    >
                      {{ item.currentChange }}
                    </td>
                    <td
                      v-else
                      class="table-cell"
                      style="color: #3fa97c"
                    >
                      {{ item.currentChange }}
                    </td>
                    <td class="table-cell">
                      {{ item.currentInterestRateMin }} - {{ item.currentInterestRateMax }}%
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="federal-3">
      <div class="w375">
        <h2 class="h2 text-center mb-96 whitespace-pre-line">
          掌握市场先机，准确布局决议
        </h2>
        <p class="probability-title">
          美联储决议前瞻
        </p>
        <ul class="probability-list">
          <template
            v-for="(item, index) in probabilityList"
            :key="index"
          >
            <li class="item">
              <FederalMBarChart :list="item.data" />
              <div class="info-box">
                <p class="title">
                  {{ item.title }}
                </p>
                <p class="percentage">
                  {{ item.percentage }}
                </p>
                <p
                  v-if="item.source"
                  class="source ellipsis-multiline-1"
                >
                  {{ item.source }}
                </p>
              </div>
            </li>
          </template>
        </ul>
        <p class="probability-title mt-96 whitespace-pre-line">
          美联储官员近期讲话一览
        </p>
        <div class="swiper-box">
          <Swiper
            :slides-per-view="1.2"
            :space-between="12"
            :modules="[Pagination]"
            :pagination="{
              clickable: true,
            }"
          >
            <template
              v-for="(item, index) in officialList"
              :key="index"
            >
              <SwiperSlide>
                <div class="item-header">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    class="item-image"
                    :src="item.image"
                  />
                  <div class="info-box">
                    <p class="info-title ellipsis-multiline-1">
                      <el-tooltip :content="item.name">
                        {{ item.name }}
                      </el-tooltip>
                    </p>
                    <p class="info-intro ellipsis-multiline-1">
                      <el-tooltip :content="item.position">
                        {{ item.position }}
                      </el-tooltip>
                    </p>
                  </div>
                </div>
                <p class="item-title ellipsis-multiline-1">
                  {{ item.title }}
                </p>
                <p class="item-content ellipsis-multiline-5">
                  {{ item.content }}
                </p>
              </SwiperSlide>
            </template>
          </Swiper>
        </div>
      </div>
    </section>
    <section class="federal-6">
      <div class="w375 federal-6-container">
        <div class="z-10 relative">
          <h2 class="title1 fadeIn whitespace-pre-line">
            美联储议息专题报告
          </h2>
          <div class="federal-6-list">
            <div
              v-for="(item, index) in specialList"
              :key="index"
              class="federal-6-item"
              @click="navigateTo({ path: localePath(`/market/federal/report/${item.id}`) })"
            >
              <div class="img">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  :src="item.img"
                />
              </div>
              <div class="text">
                <h4>{{ item.title }}</h4>
                <p v-html="lazyLoadHtmlImages(item.content?.replace?.(/<[^>]*>/g, ''))" />
                <div class="date">
                  {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
                </div>
              </div>
            </div>
          </div>
          <button
            class="link"
            @click="navigateTo({ path: localePath(`/market/federal/report`) })"
          >
            查看更多
            <SvgIcon
              name="link-arrow"
              size="12rem"
              class="align-bottom"
            />
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.federal {
  background-color: #090104;
  .federal-1 {
    position: relative;
    .federal-1-bg {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
    }

    .federal-content {
      position: relative;
      z-index: 1;
      padding-top: 100rem;
      .federal-1-data {
        margin-top: 32rem;
        border-radius: 8rem;
        background: linear-gradient(180deg, #06000e 0%, #260f24 100%);
        overflow: hidden;
        .federal-1-data-title {
          text-align: center;
          position: relative;
          font-size: 14rem;
          font-weight: 500;
          padding: 8rem 0;
          line-height: 20rem;
          background: linear-gradient(180deg, #40245e 0%, #743784 100%);
          &::before {
            position: absolute;
            left: 16rem;
            top: 50%;
            transform: translateY(-50%);
            content: '';
            width: 8rem;
            aspect-ratio: 1/1;
            border-radius: 50%;
            background: #090104;
          }
          &::after {
            position: absolute;
            right: 16rem;
            top: 50%;
            transform: translateY(-50%);
            content: '';
            width: 8rem;
            aspect-ratio: 1/1;
            border-radius: 50%;
            background: #090104;
          }
        }
        .federal-1-data-date {
          padding: 12rem 0 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4rem;
          .date {
            display: inline-block;
            border-radius: 6rem;
            font-size: 24rem;
            line-height: 28rem;
            font-weight: 600;
            padding: 8rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid #6b6170;
          }
        }
        .unit-list {
          margin: 4rem 12rem 12rem;
          display: flex;
          justify-content: space-around;
          .unit {
            font-size: 12rem;
          }
        }
      }
      .date-line {
        margin-top: 22rem;
        display: flex;
        justify-content: space-around;
        position: relative;
        background: #0f1015;
        padding-bottom: 16rem;
        &::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 2px;
          left: 0;
          top: 0;
          background: repeating-linear-gradient(
            90deg,
            #ffffff34,
            #ffffff34 10px,
            /* 虚线长度 */ transparent 10px,
            transparent 20px /* 间隙长度（虚线长度+间隙=周期） */
          );
        }
        .date-point {
          color: rgba($color: #fff, $alpha: 0.4);
          padding: 2rem 2rem;
          min-width: 54rem;
          margin-top: 10rem;
          border-radius: 6rem;
          font-size: 12rem;
          line-height: 17rem;
          position: relative;
          text-align: center;
          &.right {
            color: #fff;
            &.active {
              background-color: #f1b90a;
              color: #090104;
              &::before {
                top: -15rem;
                width: 12rem;
                height: 12rem;
                background-image: url(/wwgjs/time-line.webp);
                background-size: 100% 100%;
              }
            }

            &::before {
              background-color: #fff;
            }
          }
          &::before {
            content: '';
            position: absolute;
            width: 10rem;
            height: 10rem;
            border-radius: 50%;
            background: #57585b;
            top: -14rem;
            left: 50%;
            transform: translateX(-50%);
          }
        }
      }
    }
  }
  .federal-2 {
    margin-top: 50rem;

    .rate-container {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      justify-content: space-between;
      gap: 16rem;
      width: 100%;
      margin-top: 24rem;
      .rate-data {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 20rem;

        .title {
          position: relative;
          display: flex;
          align-items: flex-start;
          padding-left: 11rem;

          font-weight: 500;
          font-size: 14rem;
          color: #fff;
          line-height: 20rem;

          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            width: 3rem;
            height: 14rem;
            background: linear-gradient(90deg, #dc55f3 0%, #9231ad 100%);
            border-radius: 11rem;
          }
        }

        .list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16rem 15rem;
          width: 100%;

          .item {
            display: flex;
            flex-direction: column;
            gap: 8rem;
            background: #0f1015;
            border-radius: 8rem;
            padding: 12rem 11rem;

            .item-title {
              font-weight: 400;
              font-size: 12rem;
              color: #ffffff;
              line-height: 17rem;
            }

            .item-content {
              font-weight: 500;
              font-size: 14rem;
              color: #f1b90a;
              line-height: 20rem;
            }
          }
        }

        .echarts-box {
          position: relative;
          width: 100%;
          height: 261rem;
          border-radius: 8rem;
          background: #0f1015;

          .chart-title {
            position: absolute;
            top: 20rem;
            left: 20rem;
            font-weight: 400;
            font-size: 12rem;
            color: #fff;
            line-height: 17rem;
          }
        }
      }

      .rate-effect {
        display: flex;
        flex-direction: column;
        gap: 20rem;
        .title {
          position: relative;
          display: flex;
          align-items: flex-start;
          padding-left: 11rem;

          font-weight: 500;
          font-size: 14rem;
          color: #fff;
          line-height: 20rem;

          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            width: 3rem;
            height: 14rem;
            background: linear-gradient(90deg, #dc55f3 0%, #9231ad 100%);
            border-radius: 11rem;
          }
        }

        .table {
          display: flex;
          flex-direction: column;
          width: 100%;

          .table-thead {
            display: flex;
            flex-direction: column;
            background: #0f1015;
            border-radius: 8rem 8rem 0rem 0rem;

            tr {
              display: flex;
              align-items: center;
              padding-block: 16rem;
            }

            .table-cell {
              flex: 1;

              font-weight: 600;
              font-size: 12rem;
              color: #fff;
              line-height: 17rem;
              text-align: center;
            }
          }

          .table-tbody {
            display: flex;
            flex-direction: column;

            tr {
              display: flex;
              align-items: center;
              padding-block: 16rem;
              border-bottom: 1px solid rgba(107, 97, 112, 0.5);
            }

            .table-cell {
              flex: 1;

              font-weight: 400;
              font-size: 12rem;
              color: #fff;
              line-height: 17rem;
              text-align: center;
            }
          }
        }
      }
    }
  }
  .federal-3 {
    padding: 50rem 0 0;
    .probability-title {
      font-weight: 500;
      font-size: 14rem;
      color: #fff;
      line-height: 20rem;
      display: flex;
      align-items: center;
      gap: 8rem;
      &::before {
        content: '';
        border-radius: 11rem;
        display: block;
        width: 3rem;
        height: 14rem;
        background: linear-gradient(90deg, #dc55f3 0%, #9231ad 100%);
      }
    }

    .probability-list {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 16rem;
      width: 100%;

      margin: 10rem 0;

      .item {
        flex: 1;
        display: flex;
        flex-direction: column;
        border-radius: 8rem;
        position: relative;
        z-index: 0;
        &::before {
          content: '';
          position: absolute;
          left: -1px;
          top: -1px;
          z-index: -1;
          width: calc(100% + 2px);
          height: calc(100% + 2px);
          border-radius: 8rem;
          background: linear-gradient(180deg, rgba(9, 1, 4, 1), rgba(116, 55, 132, 1));
        }
        &::after {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          border-radius: 8rem;
          background: linear-gradient(180deg, #260f24 0%, #06000e 100%);
        }

        .info-box {
          position: relative;
          gap: 6rem;
          width: 100%;
          padding-block: 12rem;
          background: rgba($color: #fff, $alpha: 0.05);
          border-radius: 0 0 8rem 8rem;
          justify-content: center;
          display: flex;
          gap: 8rem;
          z-index: 1;
          .title {
            font-weight: 500;
            font-size: 14rem;
            color: #ffffff;
            line-height: 20rem;
          }

          .percentage {
            font-weight: 500;
            font-size: 14rem;
            color: #f1b90a;
            line-height: 20rem;
          }

          .source {
            position: absolute;
            right: 0;
            bottom: -30rem;
          }
        }
      }
    }

    .subtitle ~ .subtitle {
      margin-top: 75rem;
    }

    .swiper-box {
      position: relative;
      width: 100%;
      :deep(.swiper-pagination) {
        --swiper-pagination-bullet-size: 4rem;
        --swiper-pagination-bullet-horizontal-gap: 8rem;
        --swiper-pagination-bullet-inactive-color: #fff;
        --swiper-pagination-bullet-inactive-opacity: 1;
        --swiper-pagination-bullet-border-radius: 2rem;
        bottom: 0;
        .swiper-pagination-bullet-active {
          width: 20rem;
          background-color: #b024d7;
        }
      }
    }

    :deep(.swiper) {
      padding: 60rem 1px 24rem;

      .swiper-slide {
        height: auto;

        border-radius: 8rem;
        position: relative;
        z-index: 1;
        &::before {
          content: '';
          position: absolute;
          left: -1px;
          top: -1px;
          width: calc(100% + 2px);
          height: calc(100% + 2px);
          z-index: -2;
          border-radius: 8rem;
          background: linear-gradient(180deg, rgba(9, 1, 4, 1), rgba(116, 55, 132, 1));
        }
        &::after {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          border-radius: 8rem;
          background: linear-gradient(180deg, #260f24 0%, #06000e 100%);
        }
      }

      .item-header {
        display: flex;
        width: 100%;
        height: 80rem;
        border-radius: 16rem 16rem 0 0;
        background: rgba($color: #fff, $alpha: 0.05);
        position: relative;
        padding-left: 120rem;

        .item-image {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 120rem;
        }

        .info-box {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4rem;
          max-width: 160rem;
          margin-inline: 16rem;

          .info-title {
            font-weight: 500;
            font-size: 16rem;
            color: #ffffff;
            line-height: 22rem;
          }

          .info-intro {
            opacity: 0.7;
            font-size: 12rem;
            color: #fff;
            line-height: 17rem;
          }
        }
      }

      .item-title {
        position: relative;
        margin-top: 12rem;
        padding-inline: 12rem;
        font-weight: 500;
        font-size: 16rem;
        color: #fff;
        line-height: 22rem;
        text-align: left;

        &::before {
          vertical-align: middle;
          content: '';
          display: inline-block;
          width: 4rem;
          height: 4rem;
          background: #b024d7;
          border-radius: 50%;
          margin-right: 10rem;
        }
      }

      .item-content {
        margin: 12rem;
        font-weight: 400;
        font-size: 12rem;
        color: rgba($color: #fff, $alpha: 0.7);
        line-height: 17rem;
      }
    }
  }

  .federal-5 {
    margin-top: 50rem;

    .title1 {
      font-size: 24rem;
      font-weight: 600;
      margin-bottom: 60rem;
      text-align: center;
    }
    .federal-5-list-top {
      display: flex;
      flex-wrap: wrap;
      gap: 60rem;
      .item {
        padding: 8rem;
        border-radius: 8rem;
        background: linear-gradient(180deg, #260f24 0%, #06000e 100%);
        position: relative;
        cursor: pointer;
        .crown {
          position: absolute;
          width: 80rem;
          left: 50%;
          transform: translate(-50%, -80%);
          z-index: 1;
        }
        &::before {
          content: '';

          position: absolute;
          inset: 0;
          border-radius: 8rem;
          padding: 2px;
          /* 边框厚度 */
          background: linear-gradient(180deg, rgb(0, 0, 0), rgb(111, 31, 134));
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          z-index: 1;
          pointer-events: none;
        }
        .img {
          width: 100%;
          height: 200rem;
          overflow: hidden;
          img {
            height: 100%;
            border-radius: 8rem;
            object-fit: fill;
          }
        }
        .text {
          padding: 12rem 8rem;
          display: flex;
          flex-direction: column;
          gap: 12rem;
          h4 {
            font-size: 16rem;
            line-height: 1.4;
            font-weight: 500;
            display: -webkit-box;
            -webkit-line-clamp: 1; /* 显示两行 */
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          p {
            display: -webkit-box;
            -webkit-line-clamp: 2; /* 显示两行 */
            -webkit-box-orient: vertical;
            overflow: hidden;
            font-size: 12rem;
            opacity: 0.7;
          }
          .date {
            margin-top: auto;
            color: rgba(255, 255, 255, 0.7);
            font-size: 12rem;
            font-weight: 400;

            &::before {
              content: '';
              display: inline-block;
              width: 12rem;
              height: 12rem;
              color: #fff;
              background-size: 100% 100%;
              margin-right: 8rem;
              transform: translateY(2rem);
            }
          }
        }
      }
    }
    .federal-5-list-bottom {
      margin-top: 20rem;
      background: linear-gradient(180deg, #260f24 0%, #06000e 100%);
      border-radius: 8rem;
      position: relative;
      padding: 0 12rem 20rem;
      overflow: hidden;
      &::before {
        content: '';

        position: absolute;
        inset: 0;
        border-radius: 8rem;
        padding: 2px;
        /* 边框厚度 */
        background: linear-gradient(180deg, rgb(0, 0, 0), rgb(111, 31, 134));
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        z-index: 1;
        pointer-events: none;
      }
      .item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16rem 0;
        border-bottom: 1px solid #6b6170;
        .title {
          font-size: 14rem;
          max-width: 220rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          span {
            color: #b024d7;
          }
        }
        .date {
          font-size: 12rem;
          opacity: 0.7;
        }
      }
      .link {
        margin-top: 20rem;
        width: 100%;
        color: #fff;
        line-height: 1;
        text-align: center;
        font-size: 12rem;
        svg {
          display: inline-block;
        }
      }
    }
  }
  .federal-6 {
    margin-top: 50rem;
    padding-bottom: 50rem;

    .title1 {
      font-size: 24rem;
      font-weight: 600;
      margin-bottom: 24rem;
      text-align: center;
    }
    .swiper {
      overflow: visible;
    }
    .swiper-slide {
      height: auto;
    }
    .federal-6-list {
      .federal-6-item {
        display: flex;
        gap: 12rem;
        text-align: left;
        margin-bottom: 20rem;
        .img {
          border-radius: 8rem;
          overflow: hidden;
          width: 150rem;
          height: 103rem;
          flex-shrink: 0;
          object-fit: scale-down;
          img {
            width: 100%;
            height: 100%;
          }
        }

        .text {
          padding: 5rem 0;
          overflow: hidden;

          h4 {
            font-size: 14rem;
            margin-bottom: 12rem;
            font-weight: 500;
            max-width: 100%;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            line-height: 1;
          }

          p {
            font-size: 12rem;
            opacity: 0.7;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            min-height: 34rem;
          }
          .date {
            margin-top: 8rem;
            color: rgba(255, 255, 255, 0.7);
            font-size: 12rem;
            font-weight: 400;

            &::before {
              content: '';
              display: inline-block;
              width: 12rem;
              height: 12rem;
              color: #fff;
              background-size: 100% 100%;
              margin-right: 8rem;
              transform: translateY(2rem);
            }
          }
        }
      }
    }
    .link {
      width: 100%;
      color: #fff;
      line-height: 1;
      font-size: 12rem;
      text-align: center;
      svg {
        display: inline-block;
      }
    }
  }
}
</style>

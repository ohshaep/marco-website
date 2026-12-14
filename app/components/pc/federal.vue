<script lang="ts" setup>
import { dayjs } from 'element-plus';
import { Navigation } from 'swiper/modules';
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
  day: t('fomc.units.day'),
  hour: t('fomc.units.hour'),
  minute: t('fomc.units.minute'),
  second: t('fomc.units.second')
}));
const countdownUnitList = computed(() => [
  countdownUnits.value.day,
  countdownUnits.value.hour,
  countdownUnits.value.minute,
  countdownUnits.value.second
]);
function formatTimelineDate(dateTs: string) {
  return t('fomc.timelineDate', {
    month: dayjs(dateTs).format('MM'),
    day: dayjs(dateTs).format('DD')
  });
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
  { titleKey: 'fomc.rates.releaseTime', content: '' },
  { titleKey: 'fomc.rates.currentRate', content: '' },
  { titleKey: 'fomc.rates.change', content: '' },
  { titleKey: 'fomc.rates.nextRelease', content: '' },
  { titleKey: 'fomc.rates.nextForecast', content: '' },
  { titleKey: 'fomc.rates.latestInflation', content: '' }
]);
const recentList = ref([]);
const probabilityList = ref<any[]>([]);
const officialList = ref([]);

const { data: federalData } = await useAsyncData(
  `pc-federal-data-${locale.value}`,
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
      .sort((a, b) => a.dateTs - b.dateTs);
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
          src="https://jyweb.hdbtkj.com/web/wwgjs/federal-1-bg.webp"
        />
        <div class="date-line">
          <div
            v-for="item in timeline.slice(0, 3)"
            :key="item.dateTs"
            class="date-point"
          >
            {{ formatTimelineDate(item.dateTs) }}
          </div>
          <div class="date-empty" />
          <div
            v-for="item in timeline.slice(
              timeline.findIndex((item) => item.upcoming === 1),
              timeline.findIndex((item) => item.upcoming === 1) + 3,
            )"
            :key="item.upcoming"
            class="date-point right"
            :class="{ active: item.upcoming }"
          >
            {{ formatTimelineDate(item.dateTs) }}
          </div>
        </div>
      </div>
      <div class="w1200 federal-content">
        <h1 class="banner-title mb-64 text-center">
          {{ t('fomc.hero.title') }}
        </h1>
        <div class="banner-subtitle text-center">
          {{ t('fomc.hero.subtitle') }}
        </div>
        <div class="federal-1-data">
          <h4 class="federal-1-data-title">
            {{ t('fomc.hero.opening') }}
          </h4>
          <div class="federal-1-data-date">
            <template
              v-for="(item, index) in countdown"
              :key="index"
            >
              <span class="date">{{ Array.from(String(item.value))[0] }}</span>
              <span class="date">{{ Array.from(String(item.value))[1] }}</span>
              <span class="unit">{{ item.unit }}</span>
            </template>
          </div>
        </div>
      </div>
    </section>
    <section class="federal-2">
      <div class="w1200 federal-content">
        <h2 class="h2 text-center">
          {{ t('fomc.section2.title') }}
        </h2>
        <div class="rate-container">
          <div class="rate-data">
            <p class="title">
              {{ t('fomc.section2.keyRates') }}
            </p>
            <ul class="list">
              <template
                v-for="(item, index) in rateList"
                :key="index"
              >
                <li class="item">
                  <p class="item-title">
                    {{ t(item.titleKey) }}
                  </p>
                  <p class="item-content">
                    {{ item.content }}
                  </p>
                </li>
              </template>
            </ul>
            <div class="echarts-box">
              <p class="chart-title">
                {{ t('fomc.section2.chartTitle') }}
              </p>
              <federalPLineChart />
            </div>
          </div>
          <div class="rate-effect">
            <p class="title">
              {{ t('fomc.section2.rateChanges') }}
            </p>
            <table class="table">
              <thead class="table-thead">
                <tr>
                  <template
                    v-for="(item, index) in [
                      t('fomc.section2.table.date'),
                      t('fomc.section2.table.change'),
                      t('fomc.section2.table.rate'),
                    ]"
                    :key="index"
                  >
                    <th class="table-cell">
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
      <div class="w1200">
        <h2 class="h2 text-center">
          {{ t('fomc.section3.title') }}
        </h2>
        <p class="probability-title">
          {{ t('fomc.section3.forecast') }}
        </p>
        <ul class="probability-list">
          <template
            v-for="(item, index) in probabilityList"
            :key="index"
          >
            <li class="item">
              <FederalPBarChart :list="item.data" />
              <div class="info-box">
                <p class="title">
                  {{ item.title }}
                </p>
                <p
                  class="percentage"
                >
                  {{ item.percentage }}
                </p>
                <p
                  v-if="item.source"
                  class="source clip-1"
                >
                  {{ item.source }}
                </p>
              </div>
            </li>
          </template>
        </ul>
        <p class="probability-title">
          {{ t('fomc.section3.officials') }}
        </p>
        <div class="swiper-box">
          <Swiper
            :slides-per-view="3"
            :space-between="36"
            :modules="[Navigation]"
            :navigation="{
              nextEl: '.federal-3 .custom-next',
              prevEl: '.federal-3 .custom-prev',
            }"
          >
            <template
              v-for="(item, index) in officialList"
              :key="index"
            >
              <SwiperSlide>
                <div class="item-header">
                  <div class="item-image">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      :src="item.image"
                    />
                  </div>
                  <div class="info-box">
                    <p class="info-title clip-1">
                      <el-tooltip :content="item.name">
                        {{ item.name }}
                      </el-tooltip>
                    </p>
                    <p class="info-intro clip-2">
                      <el-tooltip :content="item.position">
                        {{ item.position }}
                      </el-tooltip>
                    </p>
                  </div>
                </div>
                <p class="item-title clip-1">
                  <el-tooltip placement="top">
                    <template #content>
                      <div class="max-w-800">
                        {{ item.title }}
                      </div>
                    </template>
                    {{ item.title }}
                  </el-tooltip>
                </p>
                <p class="item-content">
                  <el-tooltip placement="top">
                    <template #content>
                      <div class="max-w-800">
                        {{ item.content }}
                      </div>
                    </template>
                    {{ item.content }}
                  </el-tooltip>
                </p>
              </SwiperSlide>
            </template>
          </Swiper>
          <div class="custom-prev absolute top-1/2 left-2 z-10 cursor-pointer">
            <SvgIcon
              name="swiper-prev"
              size="40rem"
            />
          </div>
          <div class="custom-next absolute top-1/2 right-2 z-10 cursor-pointer">
            <SvgIcon
              name="swiper-next"
              size="40rem"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="federal-6">
      <div class="w1200 federal-6-container">
        <div class="z-10 relative">
          <h2 class="title1 fadeIn">
            {{ t('fomc.section6.title') }}
          </h2>
          <button
            class="link"
            @click="navigateTo({ path: localePath(`/market/fomc/report`) })"
          >
            {{ t('fomc.section6.more') }}
          </button>
          <div class="federal-6-list">
            <nuxt-link
              v-for="item in specialList"
              :key="item.id"
              class="item"
              :to="localePath(`/market/fomc/report/${item.id}`)"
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
                <p v-html="item.content?.replace?.(/<[^>]*>/g, '')" />
              </div>
            </nuxt-link>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.federal {
  padding-bottom: 100rem;
  background: #f8f8f8;
  .federal-1 {
    position: relative;
    .federal-1-bg {
      position: absolute;
      left: 0;
      top: 0;
      .date-line {
        margin-top: 44rem;
        display: flex;
        justify-content: space-around;
        position: relative;
        .date-empty {
          width: 1200rem;
        }
        &::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 2px;
          left: 0;
          top: 0;

          background: repeating-linear-gradient(90deg, #b2bdcf, #b2bdcf 10px, transparent 10px, transparent 20px);
        }
        .date-point {
          color: rgba($color: #4f566b, $alpha: 0.5);
          padding: 0 9rem;
          margin-top: 10rem;
          border-radius: 12px 12px 12px 12px;
          line-height: 22rem;
          position: relative;
          &.right {
            color: #4f566b;
            &.active {
              background: #00245e;
              color: #fff;
              &::before {
                top: -18rem;
                width: 16rem;
                height: 16rem;
                background-image: url(https://jyweb.hdbtkj.com/web/macro/time-line.webp);
                background-size: 100% 100%;
              }
            }

            &::before {
              background-color: #a3a7b1;
            }
          }
          &::before {
            content: '';
            position: absolute;
            width: 10rem;
            height: 10rem;
            border-radius: 50%;
            background: #a3a7b1;
            top: -14rem;
            left: 50%;
            transform: translateX(-50%);
          }
        }
      }
    }

    .federal-content {
      position: relative;
      z-index: 1;
      padding-top: 400rem;
      .banner-title {
        color: #fff;
      }
      .banner-subtitle {
        color: #fff;
      }
      .federal-1-data {
        margin-top: 50rem;
        border-radius: 16rem;
        background: #fff;
        overflow: hidden;
        .federal-1-data-title {
          text-align: center;
          position: relative;
          font-size: 28rem;
          font-weight: 500;
          padding: 24rem 0;
          line-height: 39rem;
          background: linear-gradient(0deg, #01245e 0%, #182c4d 100%);
          &::before {
            position: absolute;
            left: 40rem;
            top: 50%;
            transform: translateY(-50%);
            content: '';
            width: 16rem;
            aspect-ratio: 1/1;
            border-radius: 50%;
            background: #fff;
          }
          &::after {
            position: absolute;
            right: 40rem;
            top: 50%;
            transform: translateY(-50%);
            content: '';
            width: 16rem;
            aspect-ratio: 1/1;
            border-radius: 50%;
            background: #fff;
          }
        }
        .federal-1-data-date {
          padding: 32rem 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12rem;
          .date {
            color: #00245e;
            display: inline-block;
            border-radius: 8rem;
            font-size: 60rem;
            line-height: 70rem;
            font-weight: 600;
            padding: 20rem;
            background: #f3f6fb;
            border: 1px solid #ececec;
          }
          .unit {
            font-size: 20rem;
            color: #4f566b;
          }
        }
      }
    }
  }
  .federal-2 {
    margin-top: 100rem;
    .h2 {
      color: #040e2c;
    }
    .title {
      width: 100%;
      font-weight: 600;
      font-size: 34rem;
      color: #040e2c;
      line-height: 48rem;
      text-align: center;
    }

    .rate-container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      justify-content: space-between;
      gap: 100rem;
      width: 100%;
      margin-top: 50rem;

      .rate-data {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 32rem;

        .title {
          position: relative;
          display: flex;
          align-items: center;
          padding-left: 24rem;

          font-weight: 500;
          font-size: 28rem;
          color: #040e2c;
          line-height: 39rem;

          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            width: 8rem;
            height: 30rem;
            background: #00245e;
            border-radius: 11rem;
          }
        }

        .list {
          display: grid;
          grid-template-columns: 242rem 1fr 1fr;
          gap: 15rem;
          width: 100%;

          .item {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12rem;
            padding-block: 20rem;
            background: #fff;
            border-radius: 12rem;
            &:hover {
              background: #00245e;
              .item-title {
                color: #fff;
              }
              .item-content {
                color: #fff;
              }
            }

            .item-title {
              font-weight: 400;
              font-size: 16rem;
              color: #040e2c;
              line-height: 22rem;
              text-align: center;
            }

            .item-content {
              font-weight: 500;
              font-size: 20rem;
              color: #4f566b;
              line-height: 1.4;
              text-align: center;
            }
          }
        }

        .echarts-box {
          position: relative;
          width: 100%;
          height: 258rem;
          border-radius: 8rem;

          .chart-title {
            position: absolute;
            top: 20rem;
            left: 20rem;
            font-weight: 400;
            font-size: 16rem;
            color: #040e2c;
            line-height: 22rem;
          }
        }
      }

      .rate-effect {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 32rem;

        .title {
          position: relative;
          display: flex;
          align-items: center;
          padding-left: 24rem;

          font-weight: 500;
          font-size: 28rem;
          color: #040e2c;
          line-height: 39rem;

          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            width: 8rem;
            height: 30rem;
            background: #00245e;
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
            background: #fff;
            border-radius: 8rem 8rem 0rem 0rem;

            tr {
              display: flex;
              align-items: center;
              padding-block: 20rem;
            }

            .table-cell {
              flex: 1;

              font-weight: 600;
              font-size: 14rem;
              color: #040e2c;
              line-height: 20rem;
              text-align: center;
            }
          }

          .table-tbody {
            display: flex;
            flex-direction: column;

            tr {
              display: flex;
              align-items: center;
              padding-block: 24rem;
              border-bottom: 1px solid rgba(107, 97, 112, 0.5);
            }

            .table-cell {
              flex: 1;

              font-weight: 400;
              font-size: 16rem;
              color: #4f566b;
              line-height: 22rem;
              text-align: center;
            }
          }
        }
      }
    }
  }
  .federal-3 {
    padding: 100rem 0;
    .h2 {
      color: #040e2c;
      margin-bottom: 50rem;
    }
    .title {
      width: 100%;

      font-weight: 600;
      font-size: 34rem;
      color: #344356;
      line-height: 48rem;
      text-align: center;
    }

    .probability-title {
      font-size: 28rem;
      line-height: 1.4;
      font-weight: 500;
      display: flex;
      align-items: center;
      color: #040e2c;
      gap: 16rem;
      &::before {
        content: '';
        border-radius: 11rem;
        display: block;
        width: 8rem;
        height: 30rem;
        background: #00245e;
      }
    }

    .probability-list {
      display: flex;
      align-items: center;
      gap: 36rem;
      width: 100%;

      margin: 30rem 0 100rem;

      .item {
        flex: 1;
        display: flex;
        flex-direction: column;
        background: #ffffff;
        border-radius: 16rem;

        .info-box {
          position: relative;
          gap: 6rem;
          width: 100%;
          padding-block: 12rem;
          background: #00245e;
          border-radius: 0 0 16rem 16rem;
          text-align: center;

          .title {
            font-weight: 500;
            font-size: 20rem;
            color: #ffffff;
            line-height: 28rem;
          }

          .percentage {
            font-weight: 500;
            font-size: 20rem;
            color: #f1b90a;
            line-height: 28rem;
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
    }

    .swiper-prev {
      position: absolute;
      top: 50%;
      left: -120rem;
      transform: translateY(-50%);
      width: 6rem;
      height: 6rem;
      cursor: pointer;
    }

    .swiper-next {
      position: absolute;
      top: 50%;
      right: -120rem;
      transform: translateY(-50%);
      width: 6rem;
      height: 6rem;
      cursor: pointer;
    }

    ::v-deep(.swiper) {
      padding: 80rem 1px 1px;

      .swiper-slide {
        height: auto;
        background: #00245e;
        border-radius: 16rem;
        position: relative;
      }

      .item-header {
        display: flex;
        width: 100%;
        height: 130rem;
        border-radius: 16rem 16rem 0 0;
        background: #f3f6fb;

        .item-image {
          width: 200rem;
          object-fit: contain;
          position: relative;

          img {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
          }
        }

        .info-box {
          padding-top: 20rem;
          gap: 06rem;
          max-width: 160rem;
          margin-inline: 20rem;

          .info-title {
            font-weight: 500;
            font-size: 28rem;
            color: #040e2c;
            line-height: 39rem;
          }

          .info-intro {
            margin-top: 8rem;
            font-size: 16rem;
            color: #4f566b;
            line-height: 22rem;
          }
        }
      }

      .item-title {
        position: relative;
        margin-top: 20rem;
        padding-inline: 24rem;
        font-weight: 500;
        font-size: 20rem;
        color: #fff;
        line-height: 28rem;
        text-align: left;
        gap: 12rem;
        display: flex;
        align-items: center;

        &::before {
          content: '';
          width: 8rem;
          height: 8rem;
          background: #fff;
          border-radius: 50%;
        }
      }

      .item-content {
        margin: 16rem 24rem 24rem;
        font-weight: 400;
        font-size: 16rem;
        color: rgba($color: #fff, $alpha: 0.7);
        line-height: 22rem;
        display: -webkit-box;
        -webkit-line-clamp: 5;
        line-clamp: 5;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
    .custom-prev {
      &.swiper-button-disabled {
        cursor: not-allowed;
      }
      left: unset;
      right: calc(100% + 12rem);
      transform: translateY(-50%);

      color: #00245e;
      &:hover {
        color: #006cf6;
      }
    }

    .custom-next {
      &.swiper-button-disabled {
        cursor: not-allowed;
      }
      right: unset;
      left: calc(100% + 12rem);
      transform: translateY(-50%);

      color: #00245e;
      &:hover {
        color: #006cf6;
      }
    }
  }

  .federal-5 {
    .link {
      position: absolute;
      top: 10rem;
      right: 0;
      background: #00245e;
      border-radius: 8rem;
      color: #fff;
      transition: all 0.3s;
      padding: 11rem 16rem;
      line-height: 1;
      cursor: pointer;

      &:hover {
        color: #ffffff;
        background: #006cf6;
      }
    }

    .title1 {
      font-size: 40rem;
      font-weight: 600;
      margin-bottom: 80rem;
      text-align: center;
      color: #00245e;
    }
    .federal-5-list-top {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 36rem;
      .item {
        padding: 8rem;
        border-radius: 16rem;
        background: #fff;
        position: relative;
        cursor: pointer;
        .crown {
          position: absolute;
          width: 80rem;
          left: 50%;
          transform: translate(-50%, -80%);
          z-index: 1;
        }

        &:nth-child(1) {
          order: 1;
          margin-bottom: 50rem;
        }
        &:nth-child(2) {
          order: 0;
        }
        &:nth-child(3) {
          order: 3;
        }
        .img {
          width: 360rem;
          height: 248rem;
          overflow: hidden;
          img {
            height: 100%;
            border-radius: 16rem;
            object-fit: fill;
          }
        }
        .text {
          padding: 16rem;
          display: flex;
          flex-direction: column;
          gap: 16rem;
          h4 {
            color: #040e2c;
            font-size: 20rem;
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

            color: #4f566b;
          }
          .date {
            margin-top: auto;
            color: #4f566b;
            font-size: 16rem;
            font-weight: 400;

            &::before {
              content: '';
              display: inline-block;
              width: 16rem;
              height: 16rem;
              color: #fff;
              background-image: url(https://jyweb.hdbtkj.com/web/macro/time-line.webp);
              background-size: 100% 100%;
              margin-right: 8rem;
              transform: translateY(2rem);
            }
          }
        }
      }
    }
    .federal-5-list-bottom {
      margin-top: 50rem;
      .item {
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24rem 32rem;
        border-bottom: 1px solid #6b6170;
        .title {
          font-size: 20rem;
          max-width: 850rem;
          text-overflow: ellipsis;
          white-space: nowrap;
          overflow: hidden;
          color: #040e2c;
          font-weight: 500;
          span {
            color: #00245e;
          }
        }
        .date {
          color: #4f566b;
        }
      }
    }
  }
  .federal-6 {
    margin-top: 0rem;
    .link {
      position: absolute;
      top: 10rem;
      right: 0;
      background: #00245e;
      border-radius: 8rem;
      color: #fff;
      transition: all 0.3s;
      padding: 11rem 16rem;
      line-height: 1;
      cursor: pointer;

      &:hover {
        background: #006cf6;
      }
    }

    .title1 {
      font-size: 40rem;
      font-weight: 600;
      margin-bottom: 50rem;
      text-align: center;
      color: #040e2c;
    }
    .federal-6-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      row-gap: 50rem;
    }
    .item {
      width: calc(100% / 3 - 24rem);
      height: 100%;
      padding: 8rem;
      border-radius: 16rem;
      text-align: left;
      background: #ffffff;
      position: relative;
      cursor: pointer;
      box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.1);
      outline: 1px solid #ececec;

      .img {
        border-radius: 16rem;
        overflow: hidden;
        height: 248rem;
        width: 100%;
        object-fit: scale-down;
        img {
          width: 100%;
          height: 100%;
        }
      }

      .text {
        padding: 16rem 24rem 24rem;

        h4 {
          font-size: 20rem;
          margin-bottom: 16rem;
          font-weight: 500;
          max-width: 100%;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          color: #040e2c;
        }

        p {
          font-size: 16rem;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          min-height: 44rem;
          color: #4f566b;
        }
      }
    }

    :deep(.swiper) {
      padding-bottom: 56rem;
    }
  }
}
</style>

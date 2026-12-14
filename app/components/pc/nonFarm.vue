<script lang="ts" setup>
import { dayjs } from 'element-plus';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { getCountdownArray, markUpcomingEvents, updateCountdown } from '@/utils/until';
import {
  countdownList,
  getNonFarmPayrollDataAndImpact,
  getNonFormCalendar,
  getNonFormSpecial,
  getNoticeList
} from '~/api/web';

const localePath = useLocalePath();
const { t, locale } = useI18n();
const nfp2Index = ref(0);
const nfp2 = computed(() => [
  t('nfpPage.tabs.intro'),
  t('nfpPage.tabs.adp'),
  t('nfpPage.tabs.impact')
]);
const nfp2Content = computed(() => [
  [
    { title: t('nfpPage.intro.releaseTime'), desc: t('nfpPage.intro.releaseTimeValue') },
    { title: t('nfpPage.intro.frequency'), desc: t('nfpPage.intro.frequencyValue') },
    { title: t('nfpPage.intro.importance'), desc: '4' },
    { title: t('nfpPage.intro.agency'), desc: t('nfpPage.intro.agencyValue') },
    { title: t('nfpPage.intro.website'), desc: 'http://stats.bls.gov/home.htm' },
    { title: t('nfpPage.intro.definition'), desc: t('nfpPage.intro.definitionValue') }
  ],
  [
    { desc: t('nfpPage.adp.items.0') },
    { desc: t('nfpPage.adp.items.1') },
    { desc: t('nfpPage.adp.items.2') },
    { desc: t('nfpPage.adp.items.3') },
    { desc: t('nfpPage.adp.items.4') }
  ],
  [
    { desc: t('nfpPage.impact.items.0') },
    { desc: t('nfpPage.impact.items.1') },
    { desc: t('nfpPage.impact.items.2') },
    { desc: t('nfpPage.impact.items.3') }
  ]
]);
const chartRanges = computed(() => [
  { type: 0, label: t('nfpPage.ranges.halfYear') },
  { type: 1, label: t('nfpPage.ranges.oneYear') },
  { type: 2, label: t('nfpPage.ranges.twoYears') },
  { type: 3, label: t('nfpPage.ranges.threeYears') },
  { type: 4, label: t('nfpPage.ranges.all') }
]);
const tableHeaders = computed(() => [
  t('nfpPage.table.date'),
  t('nfpPage.table.previous'),
  t('nfpPage.table.forecast'),
  t('nfpPage.table.actual'),
  t('nfpPage.table.effect')
]);
const countdownUnits = computed(() => ({
  day: t('nfpPage.units.day'),
  hour: t('nfpPage.units.hour'),
  minute: t('nfpPage.units.minute'),
  second: t('nfpPage.units.second')
}));
const countdownUnitList = computed(() => [
  countdownUnits.value.day,
  countdownUnits.value.hour,
  countdownUnits.value.minute,
  countdownUnits.value.second
]);
function formatTimelineDate(dateTs: string) {
  return t('nfpPage.timelineDate', {
    month: dayjs(dateTs).format('MM'),
    day: dayjs(dateTs).format('DD')
  });
}
const nfData = ref({
  beginTime: '',
  endTime: '',
  type: 4 // 时间类型(:0半年，1一年，2两年 3三年，4按照时间段查询)
});
const nfResList = ref([]);
const chartKey = ref(0);
const rpValue = ref([]);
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
const chartParams = computed(() => ({ ...nfData.value }));

const { data: nfpData } = await useAsyncData(
  `pc-non-farm-data-${locale.value}`,
  async () => {
    const [countdownRes, impactRes, listRes, noticeRes, specialRes]
      = await Promise.all([
        countdownList({ type: 1 }),
        getNonFarmPayrollDataAndImpact(chartParams.value),
        getNonFormCalendar({ pageNum: currentPage.value, pageSize: pageSize.value }),
        getNoticeList({ code: 'NFP', pageNum: 1, pageSize: 6 }),
        getNonFormSpecial({ code: 'nonFarmPayrolls' })
      ]);
    const events = [...((countdownRes as any)?.data || [])]
      .sort((a, b) => a.dateTs - b.dateTs);

    return {
      timeline: markUpcomingEvents(events),
      impact: (impactRes as any) || [],
      list: { data: (listRes as any)?.rows || [], total: (listRes as any)?.total || 0 },
      notice:
      (noticeRes as any)?.rows.map(({ id, img, publishTs, synopsis, title }) =>
        ({ id, img, publishTs, synopsis, title })) || [],
      special: (specialRes as any)?.data.map(({ id, title, img, content }) =>
        ({ id, title, img, content })) || []
    };
  },
  { watch: [locale, currentPage, pageSize, chartParams] }
);

watch(nfpData, (data) => {
  if (!data) {
    return;
  }
  timeline.value = data.timeline;
  nfResList.value = data.impact;
  chartKey.value++;
  list.value = data.list;
  noticeList.value = data.notice;
  specialList.value = data.special;
}, { immediate: true });
function changeType(type) {
  if (nfData.value.type === type)
    return;
  nfData.value.type = type;
}
function getAffectStatusClass(status: string) {
  if (status?.includes('利空') || status?.toLowerCase() === 'bearish')
    return 'tr-red';
  if (status?.includes('利多') || status?.toLowerCase() === 'bullish')
    return 'tr-blue';
  return '';
}
function formatAffectStatus(status: string) {
  if (status?.includes('利空') || status?.toLowerCase() === 'bearish')
    return t('nfpPage.effect.bearish');
  if (status?.includes('利多') || status?.toLowerCase() === 'bullish')
    return t('nfpPage.effect.bullish');
  return status;
}
function handleChange(e: string[] | null) {
  if (e) {
    nfData.value.type = 4;
    nfData.value.beginTime = e[0];
    nfData.value.endTime = e[1];
  }
  else {
    nfData.value.type = 4;
    nfData.value.beginTime = '';
    nfData.value.endTime = '';
  }
}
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
  <main class="nfp">
    <section class="nfp-1">
      <div class="nfp-1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/wwgjs/nfp-1-bg.webp"
        >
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
        </nuxtimg>
      </div>
      <div class="w1200 nfp-content">
        <h1 class="banner-title mb-64 text-center">
          {{ t('nfpPage.hero.title') }}
        </h1>
        <div class="banner-subtitle text-center">
          {{ t('nfpPage.hero.subtitle') }}
        </div>
        <div class="nfp-1-data">
          <h4 class="nfp-1-data-title">
            {{ t('nfpPage.hero.countdown') }}
          </h4>
          <div class="nfp-1-data-date">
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
    <section class="nfp-2">
      <div class="w1200 nfp-2-container">
        <h2 class="h2 text-center">
          {{ t('nfpPage.section2.title') }}
        </h2>
        <div class="nfp-2-tags">
          <div
            v-for="(item, index) in nfp2"
            :key="index"
            class="nfp-2-tag"
            :class="{ active: index === nfp2Index }"
            @click="nfp2Index = index"
          >
            {{ item }}
          </div>
        </div>
        <div class="nfp-2-content">
          <div
            v-for="(group, groupIndex) in nfp2Content"
            v-show="nfp2Index === groupIndex"
            :key="groupIndex"
            class="nfp-2-item"
          >
            <div
              v-for="(item, itemIndex) in group"
              :key="itemIndex"
              class="nfp-2-item-li"
            >
              <div
                v-if="item.title"
                class="nfp-2-item-li-title"
              >
                {{ item.title }}
              </div>
              <div class="nfp-2-item-li-desc">
                <template v-if="item.desc === '4'">
                  <div class="icons">
                    <SvgIcon
                      v-for="i in 5"
                      :key="i"
                      name="star"
                      size="16rem"
                    />
                  </div>
                </template>
                <template v-else>
                  {{ item.desc }}
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="nfp-3">
      <div class="nfp-3-container w1200">
        <div class="h2 text-center">
          {{ t('nfpPage.section3.title') }}
        </div>
        <div class="nfp-3-content">
          <div class="echarts-box">
            <div class="toolbar">
              <div class="toolbar-btns">
                <div
                  v-for="item in chartRanges"
                  :key="item.type"
                  class="btn"
                  :class="nfData.type === item.type ? 'active' : ''"
                  @click="changeType(item.type)"
                >
                  {{ item.label }}
                </div>
                <div class="date">
                  <el-date-picker
                    v-model="rpValue"
                    type="daterange"
                    :range-separator="t('nfpPage.datePicker.to')"
                    :start-placeholder="t('nfpPage.datePicker.start')"
                    :end-placeholder="t('nfpPage.datePicker.end')"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    :clearable="true"
                    @change="handleChange"
                  />
                </div>
              </div>
            </div>
            <ChartPLineChart
              v-if="nfResList?.length > 0"
              :key="chartKey"
              :list="nfResList"
            />
          </div>
          <div class="nfp-3-table">
            <table class="table">
              <thead class="table-thead">
                <tr>
                  <template
                    v-for="(item, index) in tableHeaders"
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
                  v-for="(item, index) in list.data"
                  :key="index"
                >
                  <tr :class="getAffectStatusClass(item.affectStatus)">
                    <td class="table-cell">
                      {{ item.pubTime }}
                    </td>
                    <td class="table-cell">
                      {{ item.previous }}
                    </td>
                    <td class="table-cell">
                      {{ item.consensus }}
                    </td>
                    <td class="table-cell">
                      {{ item.actual }}
                    </td>
                    <td class="table-cell">
                      <div class="borderStyle">
                        {{ formatAffectStatus(item.affectStatus) }}
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
            <seo-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :total="list.total || 0"
              :page-sizes="[6, 8, 12, 24, 48]"
              layout="sizes,prev, pager, next"
              background
            />
          </div>
        </div>
      </div>
    </section>
    <section class="nfp-4">
      <div class="w1200 nfp-4-container">
        <div class="z-10 relative">
          <h2 class="title1 fadeIn">
            {{ t('nfpPage.noticeTitle') }}
          </h2>
          <button
            class="link"
            @click="navigateTo({ path: localePath(`/about/notice`) })"
          >
            {{ t('nfpPage.more') }}
          </button>
          <div class="nfp-4-swiper">
            <Swiper
              :slides-per-view="3"
              :space-between="50"
              :modules="[Navigation, Autoplay]"
              :navigation="{
                nextEl: '.nfp-4-swiper .custom-next',
                prevEl: '.nfp-4-swiper .custom-prev',
              }"
              :autoplay="{
                delay: 4000,
              }"
            >
              <SwiperSlide
                v-for="item in noticeList"
                :key="item.id"
              >
                <div
                  class="item"
                  @click="navigateTo({ path: localePath(`/about/notice/${item.id}`) })"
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
                    <p v-html="item.synopsis" />
                    <div class="date">
                      {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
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
      </div>
    </section>
    <section class="nfp-6">
      <div class="w1200 nfp-6-container">
        <div class="z-10 relative">
          <h2 class="title1 fadeIn">
            {{ t('nfpPage.reportTitle') }}
          </h2>
          <button
            class="link"
            @click="navigateTo({ path: localePath(`/market/nfp/report`) })"
          >
            {{ t('nfpPage.more') }}
          </button>
          <Swiper
            :slides-per-view="3"
            :space-between="50"
          >
            <SwiperSlide
              v-for="item in specialList"
              :key="item.id"
            >
              <div
                class="item"
                @click="navigateTo({ path: localePath(`/market/nfp/report/${item.id}`) })"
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
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.nfp {
  background-color: #f8f8f8;
  .nfp-1 {
    position: relative;
    .nfp-1-bg {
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
          border-radius: 12rem 12rem 12rem 12rem;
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

    .nfp-content {
      position: relative;
      z-index: 1;
      padding-top: 400rem;
      .banner-title {
        color: #fff;
      }
      .banner-subtitle {
        color: #fff;
      }
      .nfp-1-data {
        margin-top: 50rem;
        border-radius: 16rem;
        background: #fff;
        overflow: hidden;
        .nfp-1-data-title {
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
        .nfp-1-data-date {
          padding: 32rem 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12rem;
          .date {
            display: inline-block;
            border-radius: 8rem;
            font-size: 60rem;
            line-height: 70rem;
            font-weight: 600;
            padding: 20rem;
            background: #f3f6fb;
            border: 1px solid #ececec;
            color: #00245e;
          }
          .unit {
            font-size: 20rem;
            color: #4f566b;
          }
        }
      }
    }
  }
  .nfp-2 {
    margin-top: 100rem;
    .h2 {
      color: #040e2c;
    }
    .nfp-2-tags {
      margin: 50rem auto;
      width: fit-content;
      display: flex;
      padding: 4rem;
      border-radius: 12rem;
      border: 1rem solid #ececec;
      .nfp-2-tag {
        padding: 12rem 0;
        width: 144rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8rem;
        font-size: 16rem;
        line-height: 22rem;
        font-weight: 500;
        cursor: pointer;
        color: #040e2c;
        &.active {
          background: #00245e;
          color: #ffffff;
        }
      }
    }
    .nfp-2-content {
      padding: 32rem;
      border: 1rem solid #ececec;
      border-radius: 16rem;
      background-color: #fff;
      .nfp-2-item {
        display: flex;
        flex-direction: column;
        gap: 28rem;
        &:not(:first-child) {
          .nfp-2-item-li {
            .nfp-2-item-li-desc {
              color: #040e2c;
            }
          }
        }
        .nfp-2-item-li {
          display: flex;
          align-items: flex-start;
          .nfp-2-item-li-title {
            white-space: nowrap;
            display: flex;
            gap: 12rem;
            align-items: center;
            line-height: 22rem;
            color: #00245e;
            &::before {
              content: '';
              display: inline-block;
              background: #00245e;
              width: 8rem;
              height: 8rem;
              border-radius: 50%;
            }
          }
          .nfp-2-item-li-desc {
            color: rgba($color: #040e2c, $alpha: 0.7);
            line-height: 22rem;
            align-self: center;
            .icons {
              display: inline-flex;

              gap: 4rem;
              font-size: 16rem;
              svg {
                color: #f1b90a !important;
                &:last-child {
                  color: #fff !important;
                }
              }
            }
          }
        }
      }
    }
  }
  .nfp-3 {
    margin-top: 100rem;
    .h2 {
      color: #040e2c;
    }
    .echarts-box {
      display: flex;
      flex-direction: column;
      padding-block: 20rem;
      margin-top: 20rem;

      .toolbar {
        position: relative;
        z-index: 1;
        transform: translateY(100%);
        width: fit-content;
        .toolbar-btns {
          display: flex;
          align-items: center;
          gap: 4rem;
          width: fit-content;
          border: 1px solid #c9c9c9;
          border-radius: 12rem;
          background: #fff;
          padding: 4rem;
          .btn {
            padding: 2rem 11rem;
            border-radius: 8rem;
            color: #040e2c;
            cursor: pointer;
            &.active {
              background: #00245e;
              color: #fff;
            }
          }
          .date {
            :deep(.el-date-editor) {
              background-color: unset;
              box-shadow: none;
              --el-font-size-base: 16rem;
              --el-text-color-regular: #fff;
              line-height: 22rem;
              .el-range__icon {
                display: none;
              }
              .el-range-separator {
                font-size: 16rem;
                color: #fff;
              }
            }
          }
        }

        :deep(.ant-picker-range) {
          padding: 0.06rem 0.12rem;
          margin-top: 0.3rem;
          background: #ffffff;
          border-radius: 5rem;
          border: 1px solid #dddddd;

          .ant-picker-input input {
            font-family:
              PingFangSC,
              PingFang SC;
            font-weight: 400;
            font-size: 0.14rem;
            color: #344356;
            line-height: 0.2rem;
          }
        }
      }
    }
    .nfp-3-table {
      .table {
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 1200rem;
        margin-top: 30rem;
        box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.1);

        .table-thead {
          display: flex;
          flex-direction: column;
          border-radius: 8rem 8rem 0px 0px;
          background: #00245e;

          tr {
            display: flex;
            align-items: center;
            padding-block: 12rem;
            border-bottom: 1px solid #eeeeee;
          }

          .table-cell {
            flex: 1;
            font-family: PingFang SC-Regular;
            font-size: 14rem;
            color: #fff;
            line-height: 20rem;
            text-align: left;
            font-weight: 400;
          }

          .table-cell:nth-child(1) {
            padding-left: 32rem;
            text-align: left;
          }
        }

        .table-tbody {
          display: flex;
          flex-direction: column;

          tr {
            display: flex;
            align-items: center;
            padding-block: 20rem;
            border-bottom: 1px solid #eeeeee;
            color: #040e2c;
            background-color: #fff;
          }
          .tr-red {
            color: #040e2c;
            .borderStyle {
              color: #e80000;
            }
            &:hover {
              color: #00245e;
              background: #f3f6fb;
            }
          }
          .tr-blue {
            color: #040e2c;
            .borderStyle {
              color: #11c766;
            }
            &:hover {
              color: #00245e;
              background: #f3f6fb;
            }
          }

          .table-cell {
            flex: 1;
            font-family: PingFang SC-Regular;
            font-weight: 400;
            font-size: 16rem;
            color: #040e2c;
            .borderStyle {
              padding: 6rem 12rem;
              border-radius: 4rem;
              border: 1px solid currentColor;
              width: fit-content;
            }
          }

          .table-cell:nth-child(1) {
            padding-left: 32rem;
            text-align: left;
          }
        }
      }
    }
  }
  .nfp-4 {
    margin-top: 100rem;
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
      color: #00245e;
    }
    .nfp-4-swiper {
      position: relative;
      .swiper-slide {
        height: auto;
      }
      .custom-prev {
        left: unset;
        right: calc(100% + 12rem);
        transform: translateY(-50%);
        color: #00245e;
        &:hover {
          color: #006cf6;
        }
      }

      .custom-next {
        right: unset;
        left: calc(100% + 12rem);
        transform: translateY(-50%);
        color: #00245e;
        &:hover {
          color: #006cf6;
        }
      }
      .swiper-button-disabled {
        cursor: not-allowed;
      }
    }

    .item {
      height: 100%;
      padding: 8rem;
      border-radius: 16rem;
      text-align: left;
      background: #ffffff;
      position: relative;
      cursor: pointer;

      .img {
        height: 248rem;
        width: 100%;
        object-fit: scale-down;
        img {
          width: 100%;
          height: 100%;
          border-radius: 8rem;
        }
      }

      .text {
        padding: 16rem;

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
          opacity: 0.7;
          margin-bottom: 16rem;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          min-height: 44rem;
          color: #4f566b;
        }

        .date {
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

    :deep(.swiper) {
      padding-bottom: 56rem;
    }
  }
  .nfp-5 {
    margin-top: 100rem;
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
      margin-bottom: 80rem;
      text-align: center;
      color: #040e2c;
    }
    .nfp-5-list-top {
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
    .nfp-5-list-bottom {
      margin-top: 50rem;
      .item {
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24rem 32rem;
        border-bottom: 1px solid #e6e6e6;
        .title {
          font-size: 20rem;
          color: #040e2c;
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
  .nfp-6 {
    margin-top: 100rem;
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
    .swiper-slide {
      height: auto;
    }

    .item {
      height: 100%;
      padding: 8rem;
      border-radius: 16rem;
      text-align: left;
      background: #fff;
      position: relative;
      cursor: pointer;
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
          opacity: 0.7;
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

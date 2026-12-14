<script lang="ts" setup>
import dayjs from 'dayjs';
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
  '非农数据',
  'ADP影响',
  '金银影响'
]);
const nfp2Content = computed(() => [
  [
    {
      title: '发布时间：',
      desc: '通常为每月第一周周五 北京时间（冬令时：21:30）（夏令时：20:30）'
    },
    {
      title: '发布频率：',
      desc: '每月一次，每年共12次'
    },
    {
      title: '重要性：',
      desc: '4'
    },
    {
      title: '公布机构：',
      desc: '美国劳工部'
    },
    {
      title: '非农数据公布官网：',
      desc: 'http://stats.bls.gov/home.htm'
    },
    {
      title: '数据释义：',
      desc: '非农数据通常指美国非农就业率，它能反映出制造行业和服务行业的发展及其增长，数字减少便代表企业减低生产，经济步入萧条。当社会经济较快时，消费自然随之而增加，消费性以及服务性行业的职位也就增多。当非农业就业数字大幅增加时，表明了一个健康的经济状况，理论上对汇率应当有利，并可能预示着更高的利率，而潜在的高利率促使外汇市场更多地推动该国货币价值，反之亦然。因此，该数据是观察社会经济和金融发展程度和状况的一项重要指标。'
    }
  ],
  [
    { desc: 'Automatic Data Processing简称ADP，就是美国自动数据处理公司，发布的就业人数比较权威。' },
    { desc: '一般在非农数据前两天（即每个月第一个星期三）公布，对非农数据有一定的预示作用，人称“小非农”。' },
    { desc: '本报告采集自约50万家匿名美国企业，是美国就业情况的反映，涵盖近3500万美国员工。' },
    { desc: 'ADP调查仅包括私营部门的就业数据，不包括政府部门就业。如果就业人数高，则说明经济发展良好，则对美元指数是利好消息，反之，则为利空。黄金白银跟美元是成反比的。' },
    { desc: 'ADP反应的是私营部门的就业问题，如果这个数据好，基本上就可以确定，非农会走好。' }
  ],
  [
    { desc: '美国非农数据是跟其失业率数据一起发布的，两个数据交相辉映，往往会达到事半功倍的效果。与该国消费市场以及经济发展程度关系密切。因此非农数据的数值增大，则表明美国经济走好，利好美元，而利空黄金；反之若其数值减小，则表明美国经济陷入低迷，自然是利空美元，利多黄金。' },
    { desc: '然而，我们经常可以看见非农数据有前值、预测值和实际公布值三项数值，而前值是我们已知的上月份发布的实际数值，这是此次数据的一个基础。而预测值就是市场在这个基础上，根据美国一个月以来的经济数据来推测其经济发展情况的好坏，来对之后到来的非农数据进行一个数值上的预测，预测值代表的是市场的期望。' },
    { desc: '因此，我们要想通过实际公布值来判断市场的反映，就要对比实际公布值与预测数值的差距如何，由此进一步判断黄金的价格走势。简单来说，当实际公布数值大于预测数值时，利空黄金；当实际公布数值小于预测数值时，利多黄金。' },
    { desc: '现货黄金的走势影响，也是有一定时限的。所以投资者要在其数据公布之前做好准备，如此才能从容获利。' }
  ]
]);
const chartRanges = computed(() => [
  { type: 0, label: '半年' },
  { type: 1, label: '一年' }
]);
const tableHeaders = computed(() => [
  '日期',
  '前值(万)',
  '预测值(万)',
  '公布值(万)',
  '利多&利空'
]);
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
const nfData = ref({
  beginTime: '',
  endTime: '',
  type: 0 // 时间类型(:0半年，1一年，2两年 3三年，4按照时间段查询)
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
const pageSize = ref(6);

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
  `mobile-non-farm-data-${locale.value}`,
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
      .sort((a, b) => new Date(a.dateTs).getTime() - new Date(b.dateTs).getTime());

    return {
      timeline: markUpcomingEvents(events),
      impact: (impactRes as any) || [],
      list: { data: (listRes as any)?.rows || [], total: (listRes as any)?.total || 0 },
      notice:
      (noticeRes as any)?.rows.map(({ id, img, publishTs, synopsis, title }) =>
        ({ id, img, publishTs, synopsis, title })) || [],
      special: (specialRes as any)?.data.map(({ id, title, img, publishTs, content }) =>
        ({ id, title, img, publishTs, content })) || []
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
  if (status === '利空')
    return 'tr-red';
  if (status === '利多')
    return 'tr-blue';
  return '';
}
function formatAffectStatus(status: string) {
  if (status === '利空')
    return '利空';
  if (status === '利多')
    return '利多';
  return status;
}
function handleChange(e: string[] | null) {
  if (e) {
    nfData.value.type = 4;
    nfData.value.beginTime = e[0];
    nfData.value.endTime = e[1];
  }
  else {
    nfData.value.type = 0;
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
          src="https://jyweb.hdbtkj.com/web/wwgjs/h5-nfp-1-bg.webp"
        />
      </div>
      <div class="nfp-content">
        <div class="w375">
          <h1 class="banner-title mb-16 text-center">
            超级非农夜
          </h1>
          <div class="banner-subtitle text-center">
            积极备战 · 权威解读
          </div>
          <div class="nfp-1-data">
            <h4 class="nfp-1-data-title">
              距离下次非农数据公布还剩下
            </h4>
            <div class="nfp-1-data-date">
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
    <section class="nfp-2">
      <div class="w375 nfp-2-container">
        <h2 class="h2 text-center whitespace-pre-line">
          贵金属投资者最为关注的数据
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
                      size="14rem"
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
      <div class="nfp-3-container w375">
        <div class="h2 text-center">
          贵金属投资者最为关注的数据
        </div>
        <div class="nfp-3-content">
          <div class="echarts-box">
            <div class="toolbar">
              <div class="toolbar-btns">
                <div
                  v-for="item in chartRanges"
                  :key="item.type"
                  class="btn"
                  :class="nfData.type == item.type ? 'active' : ''"
                  @click="changeType(item.type)"
                >
                  {{ item.label }}
                </div>
                <div class="date">
                  <el-date-picker
                    v-model="rpValue"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    :clearable="true"
                    @change="handleChange"
                  />
                </div>
              </div>
            </div>
            <ChartMLineChart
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
                      {{ dayjs(item.pubTime).format('YY-MM') }}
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
              :pager-count="5"
              :page-sizes="[6, 12, 24, 48]"
              layout="sizes, prev, pager, next"
              background
            />
          </div>
        </div>
      </div>
    </section>
    <section class="nfp-4">
      <div class="w375 nfp-4-container">
        <div class="z-10 relative">
          <h2 class="title1 fadeIn">
            非农公告
          </h2>
          <Swiper
            :slides-per-view="1.2"
            :space-between="12"
          >
            <SwiperSlide v-for="item in noticeList">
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
                  <p v-html="lazyLoadHtmlImages(item.synopsis?.replace?.(/<[^>]*>/g, ''))" />
                  <div class="date">
                    {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
          <button
            class="link"
            @click="navigateTo({ path: localePath(`/about/notice`) })"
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
    <section class="nfp-6">
      <div class="w375 nfp-6-container">
        <div class="z-10 relative">
          <h2 class="title1 fadeIn whitespace-pre-line">
            非农专题报告
          </h2>
          <div class="nfp-6-list">
            <div
              v-for="item in specialList"
              :key="item.id"
              class="nfp-6-item"
              @click="navigateTo({ path: localePath(`/market/nonFarm/report/${item.id}`) })"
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
            @click="navigateTo({ path: localePath(`/market/nonFarm/report`) })"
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
.nfp {
  background: #f8f8f8;
  .nfp-1 {
    position: relative;
    .nfp-1-bg {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
    }

    .nfp-content {
      position: relative;
      z-index: 1;
      padding-top: 100rem;
      .nfp-1-data {
        margin-top: 32rem;
        border-radius: 8rem;
        background: #fff;
        box-shadow: 0px 0px 20px 0px rgba(201, 201, 201, 0.15);
        overflow: hidden;
        .nfp-1-data-title {
          text-align: center;
          position: relative;
          font-size: 14rem;
          font-weight: 500;
          padding: 8rem 0;
          line-height: 20rem;
          background: linear-gradient(180deg, #01245e 0%, #182c4d 100%);
          white-space: pre-line;
          &::before {
            position: absolute;
            left: 16rem;
            top: 50%;
            transform: translateY(-50%);
            content: '';
            width: 8rem;
            aspect-ratio: 1/1;
            border-radius: 50%;
            background: #fff;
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
            background: #fff;
          }
        }
        .nfp-1-data-date {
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
            background: #f3f6fb;
            border: 1px solid #ececec;
            color: #00245e;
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
        background: #f8f8f8;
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
            #00245e49,
            #00245e49 10px,
            /* 虚线长度 */ transparent 10px,
            transparent 20px /* 间隙长度（虚线长度+间隙=周期） */
          );
        }
        .date-point {
          color: rgba($color: #a3a7b1, $alpha: 0.4);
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
              background-color: #00245e;
              color: #fff;
              &::before {
                top: -15rem;
                width: 12rem;
                height: 12rem;
                background-image: url(https://jyweb.hdbtkj.com/web/macro/time-line.webp);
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
            background: #a3a7b1;
            top: -14rem;
            left: 50%;
            transform: translateX(-50%);
          }
        }
      }
    }
  }
  .nfp-2 {
    margin-top: 50rem;
    .h2 {
      color: #040e2c;
    }
    .nfp-2-tags {
      margin: 24rem auto 20rem;
      display: flex;
      justify-content: center;
      gap: 12rem;
      overflow: auto;
      padding: 1px;
      &::-webkit-scrollbar {
        display: none;
      }
      .nfp-2-tag {
        padding: 6rem 16rem;
        border-radius: 8rem;
        font-size: 14rem;
        line-height: 20rem;
        font-weight: 500;
        color: #040e2c;
        outline: 1px solid #ececec;
        background: #ffffff;
        &.active {
          background: #00245e;
          color: #fff;
          outline: none;
        }
      }
    }
    .nfp-2-content {
      padding: 20rem 16rem;
      outline: 1rem solid #ececec;
      border-radius: 8rem;
      background-color: #fff;
      .nfp-2-item {
        display: flex;
        flex-direction: column;
        gap: 16rem;
        .nfp-2-item-li {
          position: relative;
          padding-left: 14rem;
          &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0.65em;
            display: inline-block;
            background: #00245e;
            width: 6rem;
            height: 6rem;
            border-radius: 50%;
          }
          .nfp-2-item-li-title {
            white-space: nowrap;
            line-height: 20rem;
            font-size: 12rem;
            display: inline;
            color: #00245e;
            font-weight: 500;
          }
          .nfp-2-item-li-desc {
            color: #4f566b;
            line-height: 20rem;
            font-size: 12rem;
            display: inline;
            .icons {
              display: inline-flex;
              font-size: 14rem;
              vertical-align: text-top;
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
    margin-top: 50rem;
    .h2 {
      color: #040e2c;
    }
    .echarts-box {
      display: flex;
      flex-direction: column;

      .toolbar {
        margin: 24rem 0;

        .toolbar-btns {
          display: flex;
          align-items: center;
          gap: 12rem;
          padding: 4rem;
          .btn {
            padding: 5rem 12rem;
            border-radius: 4rem;
            font-size: 12rem;
            line-height: 17rem;
            background-color: #fff;
            color: #00245e;
            cursor: pointer;
            &.active {
              background: #00245e;
              color: #fff;
            }
          }
          .date {
            margin-left: auto;
            width: 200rem;
            :deep(.el-date-editor) {
              background-color: unset;
              box-shadow: none;
              --el-font-size-base: 12rem;
              --el-text-color-regular: #00245e;
              line-height: 22rem;
              --el-date-editor-daterange-width: 200rem;
              --el-component-size: 27rem;
              outline: 1px solid #ececec;
              background: #fff;
              padding: 0;
              .el-range__icon {
                display: none;
              }
              .el-range-separator {
                font-size: 12rem;
                color: #00245e;
              }
              .el-range-input {
                line-height: 27rem;
                height: 27rem;
              }
            }
          }
        }

        :deep(.ant-picker-range) {
          padding: 0.06rem 0.12rem;
          margin-top: 0.3rem;
          background: #ffffff;
          border-radius: 5px;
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
        margin-top: 16rem;

        .table-thead {
          display: flex;
          flex-direction: column;
          border-radius: 8rem 8rem 0px 0px;
          background: #00245e;

          tr {
            display: flex;
            align-items: center;
            padding-block: 12rem;
            border-bottom: 1px solid #e6e6e6;
          }

          .table-cell {
            flex: 1;
            font-family:
              PingFangSC,
              PingFang SC;
            font-weight: 600;
            font-size: 11.4rem;
            color: #fff;
            line-height: 17rem;
            text-align: left;
          }

          .table-cell:nth-child(1) {
            padding-left: 12rem;
            text-align: left;
          }
        }

        .table-tbody {
          display: flex;
          flex-direction: column;

          tr {
            display: flex;
            align-items: center;
            padding-block: 12rem;
            border-bottom: 1px solid #eeeeee;
            color: #040e2c;
          }
          .tr-red {
            .borderStyle {
              color: #e80000;
            }
          }
          .tr-blue {
            .borderStyle {
              color: #11c766;
            }
          }

          .table-cell {
            flex: 1;
            font-family:
              PingFangSC,
              PingFang SC;
            font-weight: 400;
            font-size: 12rem;
            .borderStyle {
              padding: 2rem 8rem;
              border-radius: 2rem;
              border: 1px solid currentColor;
              width: fit-content;
            }
          }

          .table-cell:nth-child(1) {
            padding-left: 12rem;
            text-align: left;
          }
        }
      }
      :deep(.seo-pagination) {
        margin-top: 40rem;
      }
    }
  }
  .nfp-4 {
    margin-top: 50rem;
    overflow: hidden;
    .link {
      margin-top: 20rem;
      width: 100%;
      color: #4f566b;
      line-height: 1;
      font-size: 12rem;
      text-align: center;
    }

    .title1 {
      font-size: 24rem;
      font-weight: 600;
      margin-bottom: 24rem;
      text-align: center;
      color: #040e2c;
    }
    .swiper {
      overflow: visible;
    }
    .swiper-slide {
      height: auto;
    }

    .item {
      height: 100%;
      padding: 4rem;
      border-radius: 8rem;
      text-align: left;
      background: #ffffff;
      position: relative;
      cursor: pointer;

      .img {
        height: 146rem;
        width: 100%;
        object-fit: scale-down;
        img {
          width: 100%;
          height: 100%;
          border-radius: 8rem;
        }
      }

      .text {
        padding: 12rem 8rem;

        h4 {
          font-size: 16rem;
          margin-bottom: 12rem;
          color: #040e2c;
          font-weight: 500;
          max-width: 100%;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        p {
          font-size: 12rem;
          opacity: 0.7;
          margin-bottom: 8rem;
          color: #4f566b;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          min-height: 34rem;
        }

        .date {
          color: #4f566b;
          font-size: 12rem;
          font-weight: 400;

          &::before {
            content: '';
            display: inline-block;
            width: 12rem;
            height: 12rem;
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
  .nfp-5 {
    margin-top: 50rem;

    .title1 {
      font-size: 24rem;
      font-weight: 600;
      margin-bottom: 50rem;
      text-align: center;
      color: #040e2c;
    }
    .nfp-5-list-top {
      display: flex;
      flex-wrap: wrap;
      gap: 60rem;
      .item {
        padding: 4rem 12rem;
        border-radius: 8rem;
        background: #fff;
        position: relative;
        outline: 1rem solid #ececec;
        cursor: pointer;
        .crown {
          position: absolute;
          width: 80rem;
          left: 50%;
          transform: translate(-50%, -80%);
          z-index: 1;
        }

        .img {
          width: 100%;
          height: 180rem;
          overflow: hidden;
          img {
            height: 100%;
            border-radius: 8rem;
          }
        }
        .text {
          padding: 12rem 0;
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
            color: #040e2c;
          }
          p {
            display: -webkit-box;
            -webkit-line-clamp: 2; /* 显示两行 */
            -webkit-box-orient: vertical;
            overflow: hidden;
            font-size: 12rem;
            color: #4f566b;
          }
          .date {
            margin-top: auto;
            color: #4f566b;
            font-size: 12rem;
            font-weight: 400;

            &::before {
              content: '';
              display: inline-block;
              width: 12rem;
              height: 12rem;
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
      margin-top: 20rem;
      background: #fff;
      border-radius: 8rem;
      position: relative;
      padding: 0 12rem 20rem;
      overflow: hidden;
      outline: 1rem solid #ececec;
      .item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16rem 0;
        border-bottom: 1px solid #e6e6e6;
        .title {
          font-size: 14rem;
          max-width: 220rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: #040e2c;
          span {
            color: #00245e;
            font-weight: 600;
          }
        }
        .date {
          font-size: 12rem;
          opacity: 0.7;
          color: #4f566b;
        }
      }
      .link {
        margin-top: 20rem;
        width: 100%;
        color: #4f566b;
        line-height: 1;
        text-align: center;
        font-size: 12rem;
      }
    }
  }
  .nfp-6 {
    margin-top: 50rem;
    padding-bottom: 32rem;

    .title1 {
      font-size: 24rem;
      font-weight: 600;
      margin-bottom: 24rem;
      text-align: center;
      color: #040e2c;
    }
    .swiper {
      overflow: visible;
    }
    .swiper-slide {
      height: auto;
    }
    .nfp-6-list {
      .nfp-6-item {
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
            color: #040e2c;
          }

          p {
            font-size: 12rem;

            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            min-height: 34rem;
            color: #4f566b;
          }
          .date {
            margin-top: 8rem;
            color: #4f566b;
            font-size: 12rem;
            font-weight: 400;

            &::before {
              content: '';
              display: inline-block;
              width: 12rem;
              height: 12rem;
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
    .link {
      width: 100%;
      color: #4f566b;
      line-height: 1;
      font-size: 12rem;
      text-align: center;
    }
  }
}
</style>

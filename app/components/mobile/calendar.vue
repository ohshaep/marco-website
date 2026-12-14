<script setup lang="ts">
import { dayjs } from 'element-plus';
import {
  getCalendarHolidayList,
  getCalendarIncidentList,
  getCalendarList
} from '@/api/web';

const route = useRoute();
const router = useRouter();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const importantOnly = ref(false);
// URL 参数统一作为页面状态来源
const tag = computed(() => {
  const code = route.query.code;
  return typeof code === 'string' ? code : '';
});

const date = computed(() => {
  const value = route.query.date;
  return typeof value === 'string' ? value : dayjs().format('YYYY-MM-DD');
});

const page = computed(() => {
  const value = Number(route.query.page);
  return Number.isInteger(value) && value > 0 ? value : 1;
});

const pageSize = computed(() => {
  const value = Number(route.query.pageSize);
  return [10, 15, 20, 50].includes(value) ? value : 10;
});

const tagList = [
  { code: '', name: t('calendar.tag1') },
  { code: 'event', name: t('calendar.tag2') },
  { code: 'holiday', name: t('calendar.tag3') }
];

// 统一更新 URL
function updateQuery(params: Record<string, string | number | undefined>) {
  const query = {
    ...route.query,
    ...params
  };

  Object.keys(query).forEach((key) => {
    if (query[key] === undefined || query[key] === '') {
      delete query[key];
    }
  });

  return router.push({
    path: route.path,
    query,
    hash: route.hash
  });
}

// 获取当前分类对应的数据
const {
  data: calendarData,
  pending,
  error,
  refresh
} = await useAsyncData(
  'market-calendar',
  async () => {
    const params = {
      date: date.value,
      pageNum: page.value,
      pageSize: pageSize.value,
      importantOnly: importantOnly.value
    };

    let res;

    if (tag.value === 'event') {
      res = await getCalendarIncidentList(params);
    }
    else if (tag.value === 'holiday') {
      res = await getCalendarHolidayList(params);
    }
    else {
      res = await getCalendarList(params);
    }

    return {
      rows: res.rows || [],
      total: Number(res.total) || 0
    };
  },
  {
    watch: [tag, date, page, pageSize, locale, importantOnly],
    default: () => ({
      rows: [],
      total: 0
    })
  }
);

const tableData = computed(() => calendarData.value?.rows ?? []);
const total = computed(() => calendarData.value?.total ?? 0);

// ==================== 日期选择 ====================

// 当前星期名称，完整获取周日到周六
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, index) => t(`calendar.weekdays.long[${index}]`))
);

// 日期列表起始日期，和当前选中日期分开管理
const startDate = ref(date.value);

// 监听 URL 日期变化
watch(date, (value) => {
  const current = dayjs(value);
  const start = dayjs(startDate.value);
  const end = start.add(4, 'day');

  // 当前选中日期不在显示的 5 天范围内，才调整日期列表
  if (current.isBefore(start, 'day') || current.isAfter(end, 'day')) {
    startDate.value = value;
  }
});

// 日期选择
function selectDate(value: string | Date | { fullDate?: string } | null) {
  if (!value) {
    return;
  }

  const selectedDate = typeof value === 'string'
    ? value
    : value instanceof Date
      ? dayjs(value).format('YYYY-MM-DD')
      : value.fullDate;

  if (!selectedDate || selectedDate === date.value) {
    return;
  }

  updateQuery({
    date: selectedDate,
    page: undefined
  });
}

// 生成连续 5 天
const weekDates = computed(() => {
  return Array.from({ length: 5 }, (_, index) => {
    const currentDate = dayjs(startDate.value).add(index, 'day');

    return {
      dateStr: currentDate.format('MM-DD'),
      weekday: weekdays.value[currentDate.day()],
      fullDate: currentDate.format('YYYY-MM-DD'),
      isToday: currentDate.isSame(dayjs(), 'day')
    };
  });
});

// 上一组：向前移动 5 天
function prevWeek() {
  startDate.value = dayjs(startDate.value)
    .subtract(5, 'day')
    .format('YYYY-MM-DD');

  updateQuery({
    date: startDate.value,
    page: undefined
  });
}

// 下一组：向后移动 5 天
function nextWeek() {
  startDate.value = dayjs(startDate.value)
    .add(5, 'day')
    .format('YYYY-MM-DD');

  updateQuery({
    date: startDate.value,
    page: undefined
  });
}

// 回到今天
function goToCurrentWeek() {
  const today = dayjs().format('YYYY-MM-DD');

  startDate.value = today;

  updateQuery({
    date: today,
    page: undefined
  });
}

// ==================== 表格格式化 ====================

function formatEmpty(row: unknown, column: unknown, cellValue: unknown) {
  return cellValue === null || cellValue === undefined || cellValue === ''
    ? '-'
    : cellValue;
}

const affectStatusOptions = computed(() => [
  {
    style: 'green',
    source: '利多',
    label: '利多'
  },
  {
    style: 'red',
    source: '利空',
    label: '利空'
  },
  {
    style: 'grey',
    source: '未公布',
    label: '未公布'
  },
  {
    style: 'yellow',
    source: '无影响',
    label: '无影响'
  }
]);

function formatAffectStatus(status?: string) {
  return (
    affectStatusOptions.value.find(item => item.source === status)?.label
    || status
    || '---'
  );
}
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
            {{ t('calendar.title') }}
          </h1>
        </div>
        <div class="s1-tags">
          <NuxtLink
            v-for="value in tagList"
            :key="value.code"
            class="s1-tag"
            :class="{ active: value.code === tag }"
            :to="localePath({
              path: '/market/calendar',
              query: {
                code: value.code || undefined,
                date: route.query.date,
                page: undefined,
                pageSize: route.query.pageSize,
              },
            })"
          >
            {{ value.name }}
          </NuxtLink>
        </div>
        <div class="s1-top">
          <div class="s1-select">
            <el-date-picker
              :model-value="date"
              type="date"
              value-format="YYYY-MM-DD"
              :placeholder="t('calendar.selectDate')"
              @update:model-value="selectDate"
            />
            <div
              v-if="tag !== 'holiday'"
              class="s1-import"
              :class="{ active: importantOnly }"
              @click="importantOnly = !importantOnly"
            >
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/raido.webp"
              />
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/raido-active.webp"
              />
              {{ t('calendar.important') }}
            </div>
          </div>
          <div
            class="s1-select-desc"
            @click="goToCurrentWeek"
          >
            {{ t('calendar.backNow') }}
          </div>
        </div>
        <div class="s1-content">
          <div class="date-list-content">
            <div
              class="prev"
              @click="prevWeek"
            >
              <SvgIcon
                name="left-arrow"
                size="12rem"
              />
            </div>

            <div class="date-list">
              <div
                v-for="item in weekDates"
                :key="item.fullDate"
                class="date-item"
                :class="{ active: item.fullDate === date }"
                @click="selectDate(item)"
              >
                <div>{{ item.weekday }}</div>
                <div>{{ item.dateStr }}</div>
              </div>
            </div>

            <div
              class="next"
              @click="nextWeek"
            >
              <SvgIcon
                name="right-arrow"
                size="12rem"
              />
            </div>
          </div>
          <div
            v-if="tag === 'event'"
            class="s1-list"
          >
            <div
              v-for="(value, index) in tableData"
              :key="index"
              class="s1-item"
            >
              <div class="s1-item-top">
                <div class="s1-item-time">
                  {{ dayjs(value.publishTs).format('YYYY-MM-DD HH:mm') }}
                </div>
                <div class="s1-item-star">
                  <SvgIcon
                    v-for="i in 5"
                    :key="i"
                    name="star"
                    class="shrink-0"
                    size="12rem"
                    :style="{
                      color: i <= value.star ? '#f1b90a !important' : '#caccd3 !important',
                    }"
                  />
                </div>
              </div>
              <div class="s1-item-middle">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  :src="value.nationalFlag"
                />
                <h4
                  class="s1-item-title clip-2"
                  style="margin-right: 0;"
                >
                  {{ value.eventContent }}
                </h4>
              </div>
            </div>
          </div>
          <div
            v-else-if="tag === 'holiday'"
            class="s1-list"
          >
            <div
              v-for="(value, index) in tableData"
              :key="index"
              class="s1-item"
            >
              <div class="s1-item-top">
                <div class="s1-item-time">
                  {{ dayjs(value.date).format('YYYY-MM-DD HH:mm') }}
                </div>
                <div class="s1-item-trade">
                  {{ value.exchangeName }}
                </div>
              </div>
              <div class="s1-item-middle holiday">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  :src="value.nationalFlag"
                />
                <div class="s1-item-text">
                  <h4
                    class="s1-item-title clip-2"
                    style="margin-right: 0;"
                  >
                    {{ `${value.country}·${value.name}` }}
                  </h4>
                  <p>{{ value.content }}</p>
                </div>
              </div>
            </div>
          </div>
          <div
            v-else
            class="s1-list"
          >
            <div
              v-for="(value, index) in tableData"
              :key="index"
              class="s1-item"
            >
              <div class="s1-item-top">
                <div class="s1-item-time">
                  {{ value.publishTs }}
                </div>
                <div class="s1-item-star">
                  <SvgIcon
                    v-for="i in 5"
                    :key="i"
                    name="star"
                    class="shrink-0"
                    size="12rem"
                    :style="{
                      color: i <= value.star ? '#f1b90a !important' : '#caccd3 !important',
                    }"
                  />
                </div>
              </div>
              <div class="s1-item-middle">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  :src="value.nationalFlag"
                />
                <h4 class="s1-item-title">
                  {{ value.title }}
                </h4>
                <button
                  class="s1-item-tag"
                  :class="[
                    affectStatusOptions.find((item) => item.source === value.affectStatus)
                      ?.style || '',
                  ]"
                >
                  {{ formatAffectStatus(value.affectStatus) }}
                </button>
              </div>
              <div class="s1-item-bottom">
                <span class="s1-item-li">
                  {{ t('calendar.previous') }} {{ value.previous }}
                </span>
                <span class="s1-item-li">
                  {{ t('calendar.consensus') }} {{ value.consensus }}
                </span>
                <span class="s1-item-li">
                  {{ t('calendar.actual') }} {{ value.actual }}
                </span>
              </div>
            </div>
          </div>
          <seo-pagination
            v-model:current-page="page"
            v-model:page-size="pageSize"
            :page-sizes="[10, 15, 20, 50]"
            background
            layout="sizes, prev, pager, next"
            :total="total"
          />
        </div>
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
    margin-top: 12rem;
    font-size: 16rem;
    font-family: PingFang SC-Regular;
    color: #4f566b;
  }
  .s1-tags {
    margin-top: 24rem;
    display: flex;
    align-items: center;
    gap: 16rem;
    .s1-tag {
      padding: 8rem 24rem;
      border-radius: 100rem;
      background: #ffffff;
      font-size: 14rem;
      color: #040e2c;
      &.active {
        background: #00245e;
        color: #fff;
        font-weight: 500;
      }
    }
  }
  .s1-top {
    margin-top: 18rem;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .s1-select {
      display: flex;
      align-items: center;
      gap: 0;
      :deep(.el-input) {
        height: unset;
        width: 150rem;
        position: relative;
        z-index: 1;

        &::after {
          content: '';
          background: url('/svg/right-arrow.svg');
          width: 12rem;
          height: 12rem;
          background-size: cover;
          position: absolute;
          top: 50%;
          right: 15rem;
          transform: translateY(-50%);
          transition: 0.3s;
          z-index: -1;
        }
        &.is-focus {
          &::after {
            transform: translateY(-50%) rotate(90deg);
          }
        }

        .el-input__wrapper {
          padding: 0;
          background-color: transparent;
          border-radius: 8rem;
          box-shadow: none;
          font-size: 16rem;

          .el-input__icon {
            font-size: 22rem;
            svg {
              color: #00245e;
            }
          }

          .el-input__inner {
            color: #040e2c;
            font-size: 16rem;
          }
          .el-input__suffix {
            display: none;
          }
        }
      }
      .s1-import {
        display: flex;
        gap: 8rem;
        align-items: center;
        font-size: 12rem;
        color: #040e2c;
        img {
          width: 16rem;
          &:nth-child(2) {
            display: none;
          }
        }
        &.active {
          img {
            display: none;
            &:nth-child(2) {
              display: block;
            }
          }
        }
      }
    }
    .s1-select-desc {
      color: #00245e;
      font-size: 14rem;
      cursor: pointer;
    }
  }
  .s1-content {
    padding: 16rem 0 32rem;
    margin-top: 32rem;
    border-radius: 20rem;
    background: #ffffff;
    .date-list-content {
      padding-bottom: 20rem;
      padding-inline: 14rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1rem solid #dddddd;
      .date-list {
        display: flex;
        justify-content: center;
        gap: 4rem;

        .date-item {
          padding-block: 10rem;
          text-align: center;
          width: 52rem;
          border-radius: 8rem;
          font-size: 12rem;
          line-height: 17rem;
          cursor: pointer;
          color: #040e2c;

          &.active {
            background: #00245e;
            color: #fff;
          }
        }
      }

      .prev,
      .next {
        display: flex;
        align-items: center;
        gap: 3rem;
        color: #4f566b;
        font-size: 16rem;
        cursor: pointer;
        line-height: 1;

        &:hover {
          color: #040e2c;
        }
      }
    }
    .s1-list {
      margin-inline: 12rem;
      .s1-item {
        padding: 16rem 0;
        border-bottom: 1rem solid #dddddd;
        .s1-item-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .s1-item-time {
            color: #040e2c;
            font-size: 12rem;
            font-weight: 500;
          }
          .s1-item-star {
            display: flex;
            gap: 2rem;
          }
          .s1-item-trade {
            color: #4f566b;
            font-size: 12rem;
            font-family: PingFang SC-Regular;
          }
        }
        .s1-item-middle {
          margin-top: 6rem;
          display: flex;
          align-items: center;
          img {
            width: 32rem;
            flex-shrink: 0;
          }
          .s1-item-title {
            margin-left: 12rem;
            margin-right: 20rem;
            font-size: 16rem;
            line-height: 22rem;
            color: #040e2c;
          }
          .s1-item-tag {
            flex-shrink: 0;
            margin-left: auto;
            --color: #f12e30;
            width: 60rem;
            border: 1px solid var(--color);
            border-radius: 2rem;
            padding: 2rem 0;
            text-align: center;
            font-size: 12rem;
            color: var(--color);

            &.green {
              --color: #11c766;
            }

            &.yellow {
              --color: #f1b90a;
            }

            &.grey {
              --color: #6b6170;
            }
          }
          .s1-item-text {
            p {
              margin-top: 2rem;
              color: #4f566b;
              font-size: 12rem;
              margin-left: 12rem;
            }
          }
          &.holiday {
            align-items: flex-start;
            img {
              margin-top: 5rem;
            }
          }
        }
        .s1-item-bottom {
          margin-top: 12rem;
          display: flex;
          padding-left: 44rem;
          justify-content: space-between;
          .s1-item-li {
            font-size: 12rem;
            color: #040e2c;
          }
        }
      }
    }
  }
  .country {
    width: 32rem;
    margin-right: 12rem;
  }
}
</style>

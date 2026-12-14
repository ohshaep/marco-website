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

// 统一更新 URL，避免各个操作分别维护状态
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

// 日期选择
function selectDate(value: string | Date | { fullDate?: string } | null) {
  if (!value)
    return;

  const selectedDate = typeof value === 'string'
    ? value
    : value instanceof Date
      ? dayjs(value).format('YYYY-MM-DD')
      : value.fullDate;

  if (!selectedDate || selectedDate === date.value)
    return;

  updateQuery({
    date: selectedDate,
    page: undefined
  });
}
// 周日期
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, index) => t(`calendar.weekdays.long[${index}]`))
);

const currentBaseDate = computed(() => dayjs(date.value));

function getWeekDates(baseDate = currentBaseDate.value) {
  const monday = baseDate.day() === 0
    ? baseDate.subtract(6, 'day')
    : baseDate.subtract(baseDate.day() - 1, 'day');

  return Array.from({ length: 7 }, (_, index) => {
    const currentDate = monday.add(index, 'day');

    return {
      dateStr: currentDate.format('MM-DD'),
      weekday: weekdays.value[index],
      fullDate: currentDate.format('YYYY-MM-DD'),
      isToday: currentDate.isSame(dayjs(), 'day')
    };
  });
}

const weekDates = computed(() => getWeekDates(currentBaseDate.value));

function prevWeek() {
  updateQuery({
    date: currentBaseDate.value.subtract(7, 'day').format('YYYY-MM-DD'),
    page: undefined
  });
}

function nextWeek() {
  updateQuery({
    date: currentBaseDate.value.add(7, 'day').format('YYYY-MM-DD'),
    page: undefined
  });
}

function goToCurrentWeek() {
  selectDate(dayjs().format('YYYY-MM-DD'));
}

// 表格格式化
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
function tableRowClassName({ row }: { row: { star?: number } }) {
  return row.star && row.star > 3 ? 'important' : '';
}
</script>

<template>
  <main class="calendar">
    <section class="s1">
      <div class="s1-container w1200">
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
              class="s1-select-desc"
              @click="goToCurrentWeek"
            >
              {{ t('calendar.backNow') }}
            </div>
          </div>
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
        <div class="s1-content">
          <div class="date-list-content">
            <div
              class="prev"
              @click="prevWeek"
            >
              <SvgIcon
                name="left-arrow"
                size="14rem"
              />{{ t('calendar.prev') }}
            </div>
            <div class="date-list">
              <div
                v-for="item in weekDates"
                :key="item.weekday"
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
              {{ t('calendar.next') }}
              <SvgIcon
                name="right-arrow"
                size="14rem"
              />
            </div>
          </div>
          <el-table
            v-if="tag === 'event'"
            :data="tableData"
            :row-class-name="tableRowClassName"
            stripe
            table-layout="auto"
            style="width: 100%"
          >
            <el-table-column
              prop="eventTime"
              :label="t('calendar.time')"
            >
              <template #default="scope">
                {{ dayjs(scope.row.eventTime).format('YYYY-MM-DD HH:mm') }}
              </template>
            </el-table-column>
            <el-table-column
              prop="nationalFlag"
              :label="t('calendar.country')"
            >
              <template #default="scope">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  class="country"
                  :src="scope.row.nationalFlag"
                />
              </template>
            </el-table-column>
            <el-table-column
              class-name="title"
              prop="eventContent"
              :label="t('calendar.eventContent')"
            />
            <el-table-column
              prop="star"
              :label="t('calendar.important1')"
            >
              <template #default="scope">
                <div class="star flex flex-nowrap gap-4">
                  <SvgIcon
                    v-for="i in 5"
                    :key="i"
                    name="star"
                    class="shrink-0"
                    size="14rem"
                    :style="{
                      color: i <= scope.row.star ? '#f1b90a !important' : '#caccd3 !important',
                    }"
                  />
                </div>
              </template>
            </el-table-column>
          </el-table>
          <el-table
            v-else-if="tag === 'holiday'"
            :data="tableData"
            stripe
            table-layout="auto"
            style="width: 100%"
          >
            <el-table-column
              prop="date"
              :label="t('calendar.time')"
            >
              <template #default="scope">
                {{ dayjs(scope.row.date).format('YYYY-MM-DD HH:mm') }}
              </template>
            </el-table-column>
            <el-table-column
              prop="country"
              :label="t('calendar.country')"
            >
              <template #default="scope">
                <div class="flex items-center">
                  <div class="country">
                    <NuxtImg
                      :alt="t('alt.macro')"
                      loading="lazy"
                      decoding="async"
                      :src="scope.row.nationalFlag"
                    />
                  </div>
                  <div class="country-indicator">
                    {{ scope.row.country }}
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="exchangeName"
              :label="t('calendar.market')"
              :formatter="formatEmpty"
            />
            <el-table-column
              prop="name"
              :label="t('calendar.festival')"
              :formatter="formatEmpty"
            />
            <el-table-column
              prop="content"
              :label="t('calendar.arrangement')"
              :formatter="formatEmpty"
            />
          </el-table>
          <el-table
            v-else
            :data="tableData"
            :row-class-name="tableRowClassName"
            table-layout="auto"
            stripe
            style="width: 100%"
          >
            <el-table-column
              prop="pubTime"
              :label="t('calendar.time')"
            >
              <template #default="scope">
                {{ dayjs(scope.row.pubTime).format('YYYY-MM-DD HH:mm') }}
              </template>
            </el-table-column>
            <el-table-column
              prop="nationalFlag"
              :label="t('calendar.country')"
            >
              <template #default="scope">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  class="country"
                  :src="scope.row.nationalFlag"
                />
              </template>
            </el-table-column>
            <el-table-column
              class-name="title"
              prop="title"
              :label="t('calendar.eventContent')"
            />
            <el-table-column
              prop="importance"
              :label="t('calendar.important1')"
            >
              <template #default="scope">
                <div class="star flex flex-nowrap gap-4">
                  <SvgIcon
                    v-for="i in 5"
                    :key="i"
                    name="star"
                    class="shrink-0"
                    size="14rem"
                    :style="{
                      color: i <= scope.row.star ? '#f1b90a !important' : '#caccd3 !important',
                    }"
                  />
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="previous"
              :label="t('calendar.previous')"
              :formatter="formatEmpty"
            />
            <el-table-column
              prop="consensus"
              :label="t('calendar.consensus')"
              :formatter="formatEmpty"
            />
            <el-table-column
              prop="actual"
              :label="t('calendar.actual')"
              :formatter="formatEmpty"
            />

            <el-table-column
              prop="affectStatus"
              :label="t('calendar.affectStatus')"
            >
              <template #default="scope">
                <div
                  class="tag"
                  :class="[
                    affectStatusOptions.find((item) => item.source === scope.row.affectStatus)
                      ?.style || '',
                  ]"
                >
                  {{ formatAffectStatus(scope.row.affectStatus) }}
                </div>
              </template>
            </el-table-column>
          </el-table>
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
.calendar {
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
  .s1-tags {
    margin-top: 50rem;
    display: flex;
    align-items: center;
    gap: 30rem;
    .s1-tag {
      padding: 8rem 24rem;
      border-radius: 100rem;
      background: #ffffff;
      font-size: 16rem;
      color: #040e2c;
      &:hover {
        background: #00245e;
        color: #fff;
        font-weight: 500;
        cursor: pointer;
      }
      &.active {
        background: #00245e;
        color: #fff;
        font-weight: 500;
      }
    }
  }
  .s1-top {
    margin-top: 50rem;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .s1-select {
      display: flex;
      align-items: center;
      gap: 16rem;

      .s1-select-desc {
        color: #4f566b;
        font-size: 16rem;
        cursor: pointer;
        &:hover {
          color: #00245e;
        }
      }
      :deep(.el-input) {
        height: unset;
        width: 152rem;

        .el-input__wrapper {
          padding: 11rem 16rem;
          background: #f3f6fb;
          border-radius: 8rem;
          box-shadow: 0 0 0 1px #00245e inset;
          font-size: 16rem;

          .el-input__icon {
            font-size: 22rem;
            svg {
              color: #00245e;
            }
          }

          .el-input__inner {
            color: #00245e;
          }
          .el-input__suffix {
            display: none;
          }
        }
      }
    }
    .s1-import {
      cursor: pointer;
      display: flex;
      gap: 8rem;
      align-items: center;
      font-size: 20rem;
      color: #040e2c;
      img {
        width: 20rem;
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
  .s1-content {
    padding: 40rem;
    margin-top: 32rem;
    border-radius: 20rem;
    background: #ffffff;
    .date-list-content {
      margin-bottom: 20rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .date-list {
        display: flex;
        justify-content: center;
        gap: 68rem;

        .date-item {
          text-align: center;
          padding: 7rem 12rem;
          border-radius: 8rem;
          font-size: 16rem;
          line-height: 22rem;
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
    .el-table {
      --el-fill-color-blank: transparent;
      --el-table-header-text-color: #ffffff;
      font-size: 16rem;

      :deep(.el-table__inner-wrapper) {
        padding: 0;

        &::before {
          display: none;
        }

        th {
          border: unset;
          padding: 13rem 0;
          background: #f6f6f7;
          .cell {
            font-weight: 500;
          }
        }

        tr {
          th,
          td {
            &:first-child {
              padding-left: 32rem;
            }

            &:last-child {
              padding-right: 32rem;
            }
          }

          td {
            border-bottom: 1rem solid #dddddd;
            background-color: transparent;
          }
        }

        tbody {
          tr {
            &.important {
              td.title {
                .cell {
                  color: #f12e30;
                }
              }
            }

            &:hover {
              .cell {
                color: #00245e;
              }
            }
          }
          td {
            padding: 24rem 0;
            .cell {
              color: rgba(25, 9, 1, 0.7);
            }
          }
        }

        .cell {
          padding: 0;
          color: #190901;
          font-weight: 400;
        }
      }

      .tag {
        --color: #f12e30;
        width: 94rem;
        border: 1px solid var(--color);
        border-radius: 4rem;
        padding: 6rem 12rem;
        text-align: center;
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
    }
  }
  .country {
    width: 32rem;
    margin-right: 12rem;
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .calendar .s1-content .date-list-content {
    gap: 20rem;
    .date-list {
      flex: 1;
      gap: 20rem;
      justify-content: space-between;
    }
  }
}
</style>

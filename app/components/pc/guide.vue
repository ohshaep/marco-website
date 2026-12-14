<script lang="ts" setup>
import dayjs from 'dayjs';
import { getHomeTable, getInvestmentClassify, getInvestmentList, getMarkerNews } from '@/api/web';

const props = defineProps({
  bannerData: {
    type: Object,
    default: () => ({
      title: '交易基础',
      desc: '入门必看的核心概念与操作逻辑',
      backImg: 'https://jyweb.hdbtkj.com/web/macro/guide-bg-1.webp'
    })
  }
});
const route = useRoute();
const { t, locale } = useI18n();
const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const code: any = computed(() => route.params.code || '');
const category = computed(() => route.params.category || '');

const { data: tagList } = await useAsyncData(
  `getInvestmentClassify-${locale.value}-${code.value}`,
  async () => {
    const res = await getInvestmentClassify();
    const item = res?.data.filter(item => (item.code === code.value));
    return item[0].investmentClass;
  },
  {
    watch: [locale]
  }
);
const { data: textData } = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    const params = {
      pageSize: pageSize.value,
      pageNum: page.value,
      code: category.value as string
    };
    const res = await getInvestmentList(params);
    return {
      records: res?.data?.records || [],
      total: res?.data?.total || 0
    };
  },
  {
    watch: [locale, pageSize, page, code]
  }
);
const articleList = computed(() => textData.value?.records ?? []);
const total = computed(() => textData.value?.total ?? 0);
const { data: sildData } = await useAsyncData(
  `getMarkerNew-${locale.value}-1-6`,
  async () => {
    const res = await getMarkerNews({ pageSize: 6, pageNum: 1 }, { typeId: 2 });
    return res.data?.records || [];
  },
  {
    watch: [locale]
  }
);
const box = ref();
const { initDrag } = useDragScroll();

const config = useRuntimeConfig();
const home2List = ref([]);
const subscriptionMessage = reactive({
  action: 'subscribe',
  requestId: 'sub-1',
  symbols: ['SILVER'],
  streams: ['tick']
});
const {
  status,
  connect,
  send
} = useWebSocket({
  url: `${useRuntimeConfig().public.NUXT_PUBLIC_WWS}/ws/v1/market`,
  onMessage(data) {
    handlePrice(data);
  },
  onError(error) {
    console.error(error);
  }
});
const { data: homeTable } = await useAsyncData(
  'details-tag',
  async () => {
    const params = {
      pageNum: 1,
      pageSize: 6
    };
    const res = await getHomeTable(params);
    const data = res?.rows || [];
    subscriptionMessage.symbols = data.map(item => (item.code));
    return res;
  },
  {
    watch: [locale]
  }
);
function sendMessage() {
  if (status.value !== 'open') {
    return;
  }
  const res = homeTable.value;
  const data = res?.rows || [];
  subscriptionMessage.symbols = data.map(item => (item.code));
  home2List.value = data.map((item) => {
    return {
      img: item.icon || 'https://jyweb.hdbtkj.com/web/macro/gold.webp',
      code: item.code,
      name: item.name,
      percentage: '-',
      bid: '-',
      ask: '-',
      closes: []
    };
  });
  send(subscriptionMessage);
}
watchEffect(() => {
  const res = homeTable.value;
  if (res) {
    sendMessage();
  }
});

const { data: items } = await useFetch(`${config.public.NUXT_PUBLIC_MARKET_API}/api/v1/market/previous-closes`, {
  method: 'POST',
  body: () => ({
    symbols: subscriptionMessage.symbols
  }),
  transform: (res: any) => res.items || [],
  watch: [subscriptionMessage.symbols]
});
function handlePrice(data) {
  // 1. 在 items 中找到对应的 element
  if (!items.value)
    return;
  const element = items.value.find(el => el.symbol === data.symbol);
  if (!element)
    return;

  // 2. 提前处理数据，避免循环中重复计算和报错
  const preClose = Number(element.preClose);
  const bid = Number(data.bid);

  // 异常校验：如果 preClose 不存在或者为 0，无法计算涨跌幅，直接更新 bid 即可
  if (!preClose || Number.isNaN(preClose) || Number.isNaN(bid)) {
    const target = home2List.value.find(m => m.code === data.symbol);
    if (target) {
      target.bid = data.bid;
    }
    return;
  }

  // 3. 计算百分比并拼接符号
  const diff = bid - preClose;
  const percentValue = ((diff / preClose) * 100).toFixed(2);
  const percentage = diff > 0 ? `+${percentValue}%` : `${percentValue}%`;

  // 4. 在 messageList 中找到目标对象直接修改
  const targetMessage = home2List.value.find(item => item.code === data.symbol);
  if (targetMessage) {
    targetMessage.bid = data.bid;
    targetMessage.percentage = percentage;
  }
}

onMounted(() => {
  connect();
  initDrag(box.value);
});
</script>

<template>
  <main class="guide">
    <section
      class="s1"
      :style="{ backgroundImage: `url(${props.bannerData.backImg})` }"
    >
      <div class="s1-container w1200">
        <div class="s1-banner">
          <h1 class="banner-title">
            {{ props.bannerData.title }}
          </h1>
          <p class="s1-desc">
            {{ props.bannerData.desc }}
          </p>
        </div>
        <div
          ref="box"
          class="s1-tags"
        >
          <NuxtLink
            v-for="value in tagList"
            :key="value.value"
            class="s1-tag"
            :class="{ active: category === value.code }"
            :to="$localePath(`/academy/${code}/${value.code}`)"
          >
            {{ value.name }}
          </NuxtLink>
        </div>
        <div class="s1-content">
          <div class="s1-left">
            <div class="s1-list">
              <NuxtLink
                v-for="value in articleList"
                :key="value.id"
                class="s1-item"
                :to="$localePath(`/academy/${code}/${category}/${value.id}`)"
              >
                <NuxtImg
                  :alt="t('alt.macro')"
                  :src="value.img"
                />
                <h4 class="s1-item-title clip-1">
                  {{ value.title }}
                </h4>
                <p class="s1-item-desc clip-2">
                  {{ value.synopsis }}
                </p>
                <div class="s1-item-date">
                  {{ dayjs(value.publishTs).format('YYYY-MM-DD HH:mm') }}
                </div>
              </NuxtLink>
            </div>
          </div>
          <div class="s1-right">
            <div class="s1-right-top">
              <h4 class="s1-right-top-title">
                {{ t('guide.information') }}
              </h4>
              <div class="s1-right-top-list">
                <NuxtLink
                  v-for="value in sildData"
                  :key="value.id"
                  class="s1-right-top-item"
                  :to="$localePath(`/market/flash/${value.id}`)"
                >
                  <div class="s1-right-top-item-box">
                    <h5 class="s1-right-top-item-title clip-2">
                      {{ value.title }}
                    </h5>
                  </div>
                  <p class="s1-right-top-item-desc clip-1">
                    {{ value.synopsis }}
                  </p>
                  <div class="s1-right-top-item-date">
                    {{ dayjs(value.publishTs).format('YYYY-MM-DD HH:mm') }}
                  </div>
                </NuxtLink>
              </div>
            </div>
            <div class="s1-right-bottom">
              <h4 class="s1-right-bottom-title">
                {{ t('newsPage.hotProducts') }}
              </h4>
              <div class="s1-right-bottom-list">
                <div
                  v-for="i in home2List"
                  :key="i"
                  class="s1-right-bottom-item"
                >
                  <div class="s1-right-bottom-tag">
                    {{ i.code }}&nbsp;{{ i.name }}
                  </div>
                  <div class="s1-right-bottom-num">
                    {{ i.bid }}
                  </div>
                  <div
                    class="s1-right-bottom-btn"
                    :class="{ green: (i.percentage.includes('-')) }"
                  >
                    {{ i.percentage }}
                  </div>
                </div>
              </div>
            </div>
          </div>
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
.guide {
  padding-bottom: 100rem;
  background: #f8f8f8;
  .s1 {
    background-size: 100% auto;
    background-repeat: no-repeat;
    .s1-banner {
      text-align: center;
      height: 480rem;
      padding-top: 220rem;
    }
    .banner-title {
      color: #fff;
    }
    .s1-desc {
      margin-top: 20rem;
      font-size: 20rem;
      opacity: 0.7;
    }
    .s1-tags {
      margin-top: 40rem;
      padding-block: 10rem;
      display: flex;
      gap: 30rem;
      overflow: auto;

      &::-webkit-scrollbar {
        display: none;
      }
      .s1-tag {
        user-select: none;
        padding: 8rem 24rem;
        border-radius: 100rem;
        font-size: 20rem;
        background: #fff;
        color: #040e2c;
        box-shadow: 0px 0px 7px 0px rgba(201, 201, 201, 0.2);
        white-space: nowrap;
        &:hover {
          background: #00245e;
          color: #fff;
        }
        &.active {
          background: #00245e;
          color: #fff;
          font-weight: 600;
        }
      }
    }
    .s1-content {
      margin-top: 40rem;
      display: flex;
      gap: 32rem;
      .s1-left {
        flex: 1;
        .s1-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 50rem 36rem;
          .s1-item {
            box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.15);
            background-color: #fff;
            border-radius: 20rem;
            img {
              border-radius: 20rem 20rem 0 0;
              height: 220rem;
            }
            .s1-item-title {
              padding: 16rem 24rem 0;
              font-size: 20rem;
              color: #040e2c;
              font-weight: 500;
            }
            .s1-item-desc {
              margin-top: 16rem;
              padding-inline: 24rem;
              height: 44rem;
              font-size: 16rem;
              line-height: 22rem;
              color: #4f566b;
            }
            .s1-item-date {
              padding-inline: 24rem;
              padding-bottom: 16rem;
              margin-top: 12rem;
              color: #999;
            }
          }
        }
      }
      .s1-right {
        width: 376rem;
        flex-shrink: 0;
        .s1-right-top {
          border-radius: 20rem;
          box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
          background: #ffffff;
          padding: 24rem 24rem 12rem;
          .s1-right-top-title {
            font-size: 20rem;
            color: #040e2c;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8rem;
            &::before {
              content: '';
              width: 4rem;
              height: 20rem;
              border-radius: 2rem;
              background-color: #00245e;
              transform: translateY(2rem);
            }
          }
          .s1-right-top-list {
            margin-top: 10rem;
            .s1-right-top-item {
              display: block;
              padding: 14rem 0 12rem 18rem;
              border-bottom: 1rem solid #999;
              &:last-child {
                border-bottom: none;
              }
              .s1-right-top-item-box {
                position: relative;
                &::before {
                  content: '';
                  position: absolute;
                  left: -18rem;
                  top: 50%;
                  transform: translateY(-4rem);
                  width: 8rem;
                  height: 8rem;
                  border-radius: 50%;
                  background: #00245e;
                }
              }
              &:hover {
                .s1-right-top-item-title {
                  color: #00245e;
                  text-shadow:
                    0 0 0.5px currentColor,
                    0 0 0.5px currentColor;
                }
              }
              .s1-right-top-item-title {
                font-size: 18rem;
                color: #040e2c;
              }
              .s1-right-top-item-desc {
                margin-top: 12rem;
                font-size: 14rem;
                color: #4f566b;
              }
              .s1-right-top-item-date {
                margin-top: 12rem;
                font-size: 14rem;
                color: #999;
              }
            }
          }
        }
        .s1-right-bottom {
          margin-top: 32rem;
          padding: 24rem 24rem 12rem;
          background: #fff;
          box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
          border-radius: 20rem;
          .s1-right-bottom-title {
            font-weight: 600;
            font-size: 20rem;
            color: #040e2c;
            display: flex;
            align-items: center;
            gap: 8rem;
            &::before {
              content: '';
              display: inline-block;
              width: 4rem;
              height: 20rem;
              border-radius: 2rem;
              background: #00245e;
            }
          }
          .s1-right-bottom-list {
            margin-top: 10rem;
            .s1-right-bottom-item {
              padding-block: 12rem;
              box-shadow: 0 1px 0 0 #dddddd;
              display: flex;
              align-items: center;
              justify-content: flex-end;
              gap: 24rem;
              &:last-child {
                box-shadow: unset;
              }
              .s1-right-bottom-tag {
                margin-right: auto;
                font-size: 16rem;
                color: #040e2c;
                font-family: PingFang SC-Regular;
              }
              .s1-right-bottom-num {
                font-weight: 500;
                font-size: 16rem;
                color: #040e2c;
              }
              .s1-right-bottom-btn {
                width: 72rem;
                padding-block: 4rem;
                background: #fee9e8;
                border-radius: 6rem;
                text-align: center;
                color: #f12e30;
                &.green {
                  color: #02ae39;
                  background: #e0f7e8;
                }
              }
            }
          }
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .news .s1-content .s1-right .s1-right-top .s1-right-top-desc {
    text-align: center;
    padding-inline: 10rem;
  }
}
</style>

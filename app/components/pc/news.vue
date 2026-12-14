<script lang="ts" setup>
import dayjs from 'dayjs';
import { getHomeTable, getHotDetail, getInvestmentClassify, getNewList, getNewsTags } from '@/api/web';

const total = ref(20);
const page = ref(1);
const pageSize = ref(6);
const { openRegister } = useRegister();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const category = computed(() => route.query.category || '');
const config = useRuntimeConfig();
const { data: tagsData } = await useAsyncData(
  `pc-news-tags-${locale.value}`,
  async () => (await getNewsTags() as any)?.data || []
);
const { data: firstData } = await useAsyncData(
  `firstData-${locale.value}`,
  async () => {
    const res: any = await getNewList({
      pageNum: 1,
      pageSize: 1
    });
    const rowsList = res?.rows || [];
    const rows
      = rowsList.map(({ id, title, summary, publishTs, category, groupId }) =>
        ({ id, title, summary, publishTs, category, groupId }));
    return rows[0];
  },
  {
    watch: [category, pageSize, page, locale]
  }
);
const { data: newsData } = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    const res: any = await getNewList({
      pageNum: page.value,
      pageSize: pageSize.value,
      category: category.value
    });
    const rowsList = res?.rows || [];
    const rows
      = rowsList.map(({ id, title, summary, publishTs, pcImage, mobileImage, category, groupId }) =>
        ({ id, title, summary, publishTs, pcImage, mobileImage, category, groupId }));
    total.value = res.total || 0;
    return rows;
  },
  {
    watch: [category, pageSize, page, locale]
  }
);
const { data: classifyData } = await useAsyncData(
  `academy-${locale.value}-aa`,
  async () => {
    const res = await getInvestmentClassify();
    return res.data || [{}];
  },
  {
    watch: [locale]
  }
);
function classLink(item: any) {
  let link = '#';
  classifyData.value.forEach((b) => {
    if (b.investmentClass.some(a => a.code === item.type)) {
      link = localePath(`/academy/${b.code}/${item.type}/${item.id}`);
    }
  });
  return link;
}
const { data: hotList } = await useAsyncData(
  `hot-detail-${locale.value}`,
  async () => (await getHotDetail({ pageSize: 5 }) as any)?.data || [],
  {
    watch: [locale]
  }
);
function getTag(key) {
  return tagsData.value.filter((item) => {
    return item.key === key;
  })[0]?.value || t('newsPage.other');
}
const home2List = ref([]);
const subscriptionMessage = reactive({
  action: 'subscribe',
  requestId: 'sub-1',
  symbols: ['XAUUSD'],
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
  onClose() {
    console.log('WebSocket 已断开');
  },
  onError(error) {
    console.error('WebSocket 错误：', error);
  }
});
const { data: homeTable } = await useAsyncData(
  `${route.fullPath}-data`,
  async () => {
    const params = {
      pageNum: 1,
      pageSize: 6
    };
    const res = await getHomeTable(params);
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
      ask: '-'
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

const { data: items } = await useFetch(`${config.public.NUXT_PUBLIC_MARKET_API}/api/v1/market/sparklines`, {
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
});
</script>

<template>
  <main class="news">
    <section class="s1">
      <div class="s1-container w1200">
        <div class="s1-head">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/news-icon.webp"
          />
          <h1 class="s1-title">
            {{ t('newsPage.title') }}
          </h1>
        </div>
        <div class="s1-desc">
          {{ t('newsPage.description') }}
        </div>
        <div class="s1-top">
          <div class="s1-top-left">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/news-img.webp"
            />
          </div>
          <div class="s1-top-right">
            <div class="s1-top-tag">
              {{ t('newsPage.featured.tag') }}
            </div>
            <NuxtLink
              :to="$localePath(`/market/news/${firstData.groupId}`)"
              class="s1-top-title clip-1"
            >
              {{ firstData.title }}
            </NuxtLink>
            <p class="s1-top-desc clip-2">
              {{ firstData.summary }}
            </p>
            <div class="s1-top-date">
              {{ dayjs(firstData.publishTs).format('YYYY-MM-DD HH:mm') }}
            </div>
          </div>
        </div>
        <div class="s1-content">
          <div class="s1-left">
            <div class="s1-tags">
              <NuxtLink
                class="s1-tag"
                :to="$localePath(`/market/news`)"
                :class="{ active: category === '' }"
              >
                {{ t('newsPage.all') }}
              </NuxtLink>
              <NuxtLink
                v-for="value in tagsData"
                :key="value.value"
                class="s1-tag"
                :class="{ active: category === value.key }"
                :to="$localePath(`/market/news?category=${value.key}`)"
              >
                {{ value.value }}
              </NuxtLink>
            </div>
            <div class="s1-list">
              <NuxtLink
                v-for="item in newsData"
                :key="item.id"
                :to="$localePath(`/market/news/${item.groupId}`)"
                class="s1-item"
              >
                <div class="s1-item-head">
                  <div class="s1-item-tag">
                    {{ getTag(item.category) }}
                  </div>
                  <h4 class="s1-item-title">
                    {{ item.title }}
                  </h4>
                </div>
                <div
                  class="s1-item-desc clip-2"
                  v-html="lazyLoadHtmlImages(item.summary?.replace?.(/<[^>]*>/g, ''))"
                />
                <div class="s1-item-date">
                  {{ dayjs(item.publishTs).format('YYYY-MM-DD') }}
                </div>
              </NuxtLink>
            </div>
          </div>
          <div class="s1-right">
            <div class="s1-right-top">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                src="https://jyweb.hdbtkj.com/web/macro/news-icon1.webp"
              />
              <h3 class="s1-right-top-title">
                {{ t('newsPage.join.title') }}
              </h3>
              <p class="s1-right-top-desc">
                {{ t('newsPage.join.description') }}
              </p>
              <button
                class="s1-right-top-btn"
                @click="openRegister"
              >
                <SvgIcon
                  name="gift"
                  size="20rem"
                />
                {{ t('newsPage.join.action') }}
              </button>
            </div>
            <div class="s1-right-middle">
              <h3 class="s1-right-middle-title">
                {{ t('newsPage.popular') }}
              </h3>
              <div class="s1-right-middle-ul">
                <p
                  v-for="(item, i) in hotList"
                  :key="i"
                  class="s1-right-middle-li"
                >
                  <span class="s1-right-middle-li-order">{{ i + 1 }}</span>
                  <NuxtLink
                    class="clip-1"
                    :to="classLink(item)"
                  >
                    {{ item.title }}
                  </NuxtLink>
                </p>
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
.news {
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
  .s1-top {
    margin-top: 50rem;
    display: flex;
    gap: 50rem;
    .s1-top-left {
      width: 430rem;
      flex-shrink: 0;
    }
    .s1-top-right {
      .s1-top-tag {
        padding: 9rem 15rem;
        border-radius: 64rem;
        outline: 1rem solid #00245e;
        font-size: 16rem;
        font-weight: 500;
        color: #00245e;
        background: #f3f6fb;
        width: fit-content;
        display: flex;
        align-items: center;
        gap: 4rem;
        &::before {
          content: '';
          display: inline-block;
          width: 20rem;
          height: 20rem;
          background: url(https://jyweb.hdbtkj.com/web/macro/blue-star.webp);
          background-size: 100% 100%;
        }
      }
      .s1-top-title {
        margin-top: 16rem;
        font-size: 26rem;
        font-weight: 600;
        color: #040e2c;
      }
      .s1-top-desc {
        margin-top: 16rem;
        font-size: 16rem;
        color: #4f566b;
      }
      .s1-top-date {
        margin-top: 20rem;
        color: #4f566b;
        font-family: PingFang SC-Regular;
      }
    }
  }
  .s1-content {
    margin-top: 50rem;
    display: flex;
    gap: 32rem;
    .s1-left {
      flex: 1;
      .s1-tags {
        display: flex;
        gap: 30rem;
        .s1-tag {
          padding: 8rem 24rem;
          border-radius: 100rem;
          font-size: 20rem;
          background: #f3f6fb;
          color: #040e2c;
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
      .s1-list {
        margin-top: 50rem;
        display: flex;
        flex-direction: column;
        gap: 20rem;
        .s1-item {
          padding: 24rem;
          border-radius: 20rem;
          box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
          background-color: #fff;
          &:hover {
            outline: 1rem solid #00245e;
          }
          .s1-item-head {
            display: flex;
            align-items: center;
            gap: 12rem;
            .s1-item-tag {
              padding: 4rem 20rem;
              background: #e6ebf9;
              border-radius: 8rem;
              color: #21468d;
              font-weight: 500;
              font-size: 16rem;
            }
            .s1-item-title {
              font-weight: 600;
              font-size: 20rem;
              color: #040e2c;
            }
          }
          .s1-item-desc {
            margin-top: 16rem;
            font-size: 16rem;
            color: #4f566b;
          }
          .s1-item-date {
            margin-top: 16rem;
            font-size: 16rem;
            color: #999;
            display: flex;
            align-items: center;
            gap: 8rem;
            &::before {
              content: '';
              display: inline-block;
              width: 16rem;
              height: 16rem;
              background: url(https://jyweb.hdbtkj.com/web/macro/news-time.webp);
              background-size: 100% 100%;
            }
          }
        }
      }
    }
    .s1-right {
      width: 376rem;
      flex-shrink: 0;
      .s1-right-top {
        margin: 24rem;
        box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
        outline: 24rem solid #fff;
        padding: 40rem 0 33rem;
        background: #f3f6fb;
        border-radius: 20rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        img {
          width: 50rem;
        }
        .s1-right-top-title {
          font-size: 32rem;
          font-weight: 600;
          color: #040e2c;
        }
        .s1-right-top-desc {
          margin-top: 6rem;
          font-size: 16rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
          margin-bottom: 12rem;
        }
        .s1-right-top-btn {
          width: 256rem;
          margin-top: 20rem;
          display: flex;
          gap: 8rem;
          align-items: center;
          justify-content: center;
          height: 44rem;
          background: #00245e;
          border-radius: 67rem;
          color: #fff;
          font-weight: 500;
          &:hover {
            background: #006cf6;
          }
        }
      }
      .s1-right-middle {
        margin-top: 56rem;
        background: #fff;
        box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
        border-radius: 20rem;
        padding: 24rem 24rem 20rem;
        .s1-right-middle-title {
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
        .s1-right-middle-ul {
          margin-top: 24rem;
          .s1-right-middle-li {
            font-family: PingFang SC-Regular;
            font-size: 16rem;
            color: #040e2c;
            display: flex;
            align-items: center;
            gap: 18rem;
            margin-bottom: 20rem;

            &:last-child {
              margin-bottom: 0;
            }
            .s1-right-middle-li-order {
              flex-shrink: 0;
              width: 30rem;
              height: 30rem;
              line-height: 30rem;
              text-align: center;
              font-size: 14rem;
              font-weight: 500;
              background: #eff1f4;
              color: #49535c;
              border-radius: 6rem;
            }
            &:nth-child(-n + 3) {
              .s1-right-middle-li-order {
                background: #00245e;
                color: #fff;
              }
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
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .news .s1-content .s1-right .s1-right-top .s1-right-top-desc {
    text-align: center;
    padding-inline: 10rem;
  }
}
</style>

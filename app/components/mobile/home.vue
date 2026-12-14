<script setup lang="ts">
import { Autoplay, Grid, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { getHomeTable, getHomeTags } from '@/api/web';

const { locale, t } = useI18n();
const route = useRoute();
const counterSection = ref<HTMLElement | null>(null);
const { openRegister } = useRegister();
const config = useRuntimeConfig();
function formatNumber(num: number) {
  return num.toLocaleString();
}

const { counts } = useCountUp(counterSection, [5000000, 61097186, 7112097186]);

const total = ref(20);
const home5List = reactive([
  {
    title: '2026年度全球最佳经纪商',
    desc: 'Global Broker of the Year 2026',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img1.webp'
  },
  {
    title: '2026年度最值得信赖外汇经纪商',
    desc: 'Most Trusted FX Broker 2026',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img2.webp'
  },
  {
    title: '2026年度最佳交易执行机构',
    desc: 'Best Execution Venue 2026',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img3.webp'
  },
  {
    title: '2025年度全球最佳经纪商',
    desc: 'Global FX Broker of the Year 2025',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img4.webp'
  },
  {
    title: '2025年度最透明外汇经纪商',
    desc: 'Most Transparent FX Broker 2025',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img5.webp'
  },
  {
    title: '2025年度最佳多资产交易平台',
    desc: 'Best Trading Execution 2025',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img6.webp'
  },
  {
    title: '2024年度全球最佳外汇经纪商',
    desc: 'Global FX Broker of the Year 2024',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img7.webp'
  },
  {
    title: '2024年度最值得信赖经纪商',
    desc: 'Most Trusted Broker 2024',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img8.webp'
  },
  {
    title: '2024年度最佳移动交易应用',
    desc: 'Best Mobile Trading App 2024',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img9.webp'
  },
  {
    title: '2023年度最佳交易执行力',
    desc: 'Best Trading Execution 2023',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img10.webp'
  },
  {
    title: '2023年度最佳客户支持服务',
    desc: 'Best Customer Support 2023',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img11.webp'
  },
  {
    title: '2021年度全球最佳外汇经纪商',
    desc: 'Global FX Broker of the Year 2021',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img12.webp'
  },
  {
    title: '2021年度最佳ECN外汇经纪商',
    desc: 'Best ECN Broker 2021',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img13.webp'
  },
  {
    title: '2021年度最佳FinTech金融科技提供商',
    desc: 'Best FinTech Provider 2021',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img14.webp'
  },
  {
    title: '2019年度全球最佳零售经纪商',
    desc: 'Best Global Retail Broker 2019',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img15.webp'
  },
  {
    title: '2019年度最佳交易软件',
    desc: 'Best Trading Software 2019',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img16.webp'
  },
  {
    title: '2019年度最佳新兴市场经纪商',
    desc: 'Best Broker in Emerging Markets 2019',
    img: 'https://jyweb.hdbtkj.com/web/macro/home-5-img17.webp'
  }
]);
const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const sectorId = ref('');
const searchText = ref('');
const keyword = ref('');
const { data: homeTags } = await useAsyncData(
  `homeTags-${locale.value}`,
  async () => {
    const res = await getHomeTags();
    return res?.data || [];
  },
  {
    watch: [locale]
  }
);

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
  `${route.fullPath}`,
  async () => {
    const params = {
      keyword: keyword.value,
      sectorId: sectorId.value,
      pageNum: page.value,
      pageSize: pageSize.value
    };
    const res = await getHomeTable(params);
    total.value = res?.total || 6;
    return res;
  },
  {
    watch: [locale, page, pageSize, sectorId, keyword]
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
      target.ask = data.ask;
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
    targetMessage.ask = data.ask;
    targetMessage.percentage = percentage;
  }
}

onMounted(() => {
  connect();
});
</script>

<template>
  <main class="home">
    <section class="home-1">
      <div class="home-1-container">
        <div class="home-1-left">
          <h1 class="home-1-title">
            {{ t('home.section1.title') }}
          </h1>
          <div class="home-1-desc">
            {{ t('home.section1.description') }}
          </div>
          <button
            class="home-1-btn"
            @click="openRegister"
          >
            {{ t('home.section1.openAccount') }}
          </button>
        </div>
        <div class="home-1-right">
          <div class="home-1-right-bg">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/home-1-right.webp"
            />
          </div>
        </div>
      </div>
      <div
        ref="counterSection"
        class="home-1-list w375"
      >
        <div class="home-1-item">
          <h4 class="home-1-item-title">
            {{ t('home.section1.registeredUsers') }}
          </h4>
          <div class="home-1-item-num">
            {{ formatNumber(counts[0]) }}+
          </div>
        </div>
        <div class="home-1-item">
          <h4 class="home-1-item-title">
            {{ t('home.section1.orders') }}
          </h4>
          <div class="home-1-item-num">
            {{ formatNumber(counts[1]) }}+
          </div>
        </div>
        <div class="home-1-item">
          <h4 class="home-1-item-title">
            {{ t('home.section1.totalTradingVolume') }}
          </h4>
          <div class="home-1-item-num">
            ${{ formatNumber(counts[2]) }}+
          </div>
        </div>
      </div>

      <div class="home-1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-home-1-bg1.webp"
        />
      </div>
    </section>
    <section class="hom-2">
      <div class="hom-2-container w375">
        <h2 class="h2 text-center">
          {{ t('home.section2.title') }}
        </h2>
        <div class="home-2-content">
          <div class="home-2-top">
            <div class="home-2-top-left">
              <div
                class="home-2-top-left-li"
                :class="{ active: !sectorId }"
                @click="sectorId = ''"
              >
                {{ t('home.section2.h5marketHotList') }}
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/fire.webp"
                />
              </div>
              <div
                v-for="value in homeTags"
                :key="value.id"
                class="home-2-top-left-li"
                :class="{ active: sectorId === value.id }"
                @click="sectorId = value.id"
              >
                {{ value.name }}
              </div>
            </div>
            <div class="home-2-top-right">
              <input
                id="code"
                v-model="searchText"
                type="text"
                class="home-2-top-right-search"
                :placeholder="t('home.section2.searchPlaceholder')"
              >
              <button
                class="home-2-top-right-btn"
                @click="keyword = searchText"
              >
                {{ t('home.section2.search') }}
              </button>
            </div>
          </div>
          <div class="home-2-table">
            <div class="home-2-th">
              <div class="home-2-td">
                {{ t('home.section2.table.product') }}
              </div>
              <div class="home-2-td">
                {{ t('home.section2.table.buy') }}
              </div>
              <div class="home-2-td">
                {{ t('home.section2.table.sell') }}
              </div>
              <div class="home-2-td">
                {{ t('home.section2.table.change') }}
              </div>
            </div>
            <div
              v-for="item in home2List"
              :key="item.id"
              class="home-2-tr"
            >
              <div class="home-2-td">
                <div class="home-2-product">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    :src="item.img"
                  />
                  <div class="home-2-product-text">
                    <div class="home-2-product-name">
                      {{ item.code }}
                    </div>
                    <div class="home-2-product-currency">
                      {{ item.name }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="home-2-td">
                {{ item.ask }}
              </div>
              <div class="home-2-td">
                {{ item.bid }}
              </div>
              <div class="home-2-td">
                <span :style="{ color: item.percentage.includes('+') ? '#F12E30' : '#02AE39' }">
                  {{ item.percentage }}
                </span>
              </div>
            </div>
          </div>
          <el-pagination
            v-model:current-page="page"
            v-model:page-size="pageSize"
            :pager-count="3"
            :page-sizes="[6, 9, 12, 24, 48]"
            :total="total || 0"
            background
            layout="sizes, prev, pager, next"
          />
        </div>
      </div>
    </section>
    <section class="home-3">
      <div class="home-3-container w375">
        <h2 class="h2 text-center">
          {{ t('home.section3.title') }}
        </h2>
        <div class="home-3-list">
          <div class="home-3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/home-3-img1.webp"
            />
            <h4 class="home-3-item-title">
              {{ t('home.section3.newcomer.title') }}
            </h4>
            <div class="home-3-item-desc">
              {{ t('home.section3.newcomer.description') }}
            </div>
          </div>
          <div class="home-3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/home-3-img2.webp"
            />
            <h4 class="home-3-item-title">
              {{ t('home.section3.reward.title') }}
            </h4>
            <div class="home-3-item-desc">
              {{ t('home.section3.reward.description') }}
            </div>
          </div>
          <div class="home-3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              src="https://jyweb.hdbtkj.com/web/macro/home-3-img3.webp"
            />
            <h4 class="home-3-item-title">
              {{ t('home.section3.invite.title') }}
            </h4>
            <div class="home-3-item-desc">
              {{ t('home.section3.invite.description') }}
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="home-4">
      <div class="home-4-container w375">
        <h2 class="h2 text-center">
          {{ t('home.section4.title') }}
        </h2>
        <h3 class="h3 m-64 text-center">
          {{ t('home.section4.subtitle') }}
        </h3>
        <div class="home-4-swiper-box">
          <Swiper
            :modules="[Navigation, Pagination]"
            :slides-per-view="1"
            :space-between="12"
            class="home-4-swiper"
            :pagination="{ clickable: true }"
          >
            <SwiperSlide>
              <div class="home-4-item">
                <div class="home-4-item-title">
                  {{ t('home.section4.beginner.title') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
                  />{{ t('home.section4.beginner.virtualBalance') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
                  />{{ t('home.section4.beginner.marketData') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
                  />{{ t('home.section4.beginner.noFinancialRisk') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
                  />{{ t('home.section4.beginner.knowledge') }}
                </div>
                <button
                  class="home-4-item-btn"
                  @click="openRegister"
                >
                  {{ t('home.section4.beginner.action') }}
                </button>
                <div class="home-4-item-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-img1.webp"
                  />
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide class="second">
              <div class="home-4-item">
                <div class="home-4-item-title">
                  {{ t('home.section4.trader.title') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
                  />{{ t('home.section4.trader.indicators') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
                  />{{ t('home.section4.trader.bonus') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
                  />{{ t('home.section4.trader.rebate') }}
                </div>
                <div class="home-4-item-li">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
                  />{{ t('home.section4.trader.protection') }}
                </div>
                <button
                  class="home-4-item-btn"
                  @click="openRegister"
                >
                  {{ t('home.section4.trader.action') }}
                </button>
                <div class="home-4-item-img second">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    src="https://jyweb.hdbtkj.com/web/macro/home-4-img2.webp"
                  />
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      <div class="home-4-bottom">
        <h2 class="home-4-bottom-title">
          {{ t('home.section4.steps.h5title') }}
        </h2>
        <div class="home-4-steps">
          <div class="home-4-step">
            <div class="home-4-step-num">
              1
            </div>
            <div class="home-4-step-text">
              <div class="home-4-step-title">
                {{ t('home.section4.steps.register.title') }}
              </div>
              <div class="home-4-step-desc clip-2">
                {{ t('home.section4.steps.register.line1') }}<br>{{ t('home.section4.steps.register.line2') }}
              </div>
            </div>
          </div>
          <div class="home-4-step">
            <div class="home-4-step-num">
              2
            </div>
            <div class="home-4-step-text">
              <div class="home-4-step-title">
                {{ t('home.section4.steps.deposit.title') }}
              </div>
              <div class="home-4-step-desc clip-2">
                {{ t('home.section4.steps.deposit.line1') }}<br>{{ t('home.section4.steps.deposit.line2') }}
              </div>
            </div>
          </div>
          <div class="home-4-step">
            <div class="home-4-step-num">
              3
            </div>
            <div class="home-4-step-text">
              <div class="home-4-step-title">
                {{ t('home.section4.steps.trade.title') }}
              </div>
              <div class="home-4-step-desc clip-2">
                {{ t('home.section4.steps.trade.line1') }}<br>{{ t('home.section4.steps.trade.line2') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="home-5">
      <div class="home-5-container w375">
        <div class="home-5-top">
          <div class="home-5-top-left">
            <h2 class="home-5-top-left-title">
              {{ t('home.section5.title') }}
            </h2>
            <h3 class="h3">
              {{ t('home.section5.description1') }} <br>{{ t('home.section5.description2') }}
            </h3>
          </div>
          <div class="home-5-top-right">
            <div class="home-5-top-right-item">
              <div class="home-5-top-right-img">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/home-5-icon1.webp"
                />
              </div>
              <div class="home-5-top-right-title">
                5,000,000+
              </div>
              <div class="home-5-top-right-desc">
                {{ t('home.section5.globalClients') }}
              </div>
            </div>
            <div class="home-5-top-right-item">
              <div class="home-5-top-right-img">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/home-5-icon2.webp"
                />
                Wikifx：9.23
              </div>
              <div class="home-5-top-right-ul">
                <NuxtImg
                  v-for="j in 4"
                  :key="j + 1 "
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/home-5-icon-star.webp"
                />
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/home-5-icon-star1.webp"
                />
              </div>
              <div class="home-5-top-right-desc">
                {{ t('home.section5.viewReviews') }}
              </div>
            </div>
          </div>
        </div>
        <h2 class="h2 text-center">
          {{ t('home.section5.awardsTitle') }}
        </h2>
        <div class="home-5-swiper">
          <Swiper
            :modules="[Autoplay, Grid]"
            :slides-per-view="2"
            :speed="4000"
            :grid="{ rows: 2, fill: 'row' }"
            :autoplay="{
              delay: 0,
              disableOnInteraction: false,
            }"
          >
            <SwiperSlide
              v-for="(item, index) in home5List"
              :key="index"
            >
              <div class="home-5-item">
                <div class="home-5-item-img">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    :src="item.img"
                  />
                </div>
                <div class="home-5-item-title">
                  {{ t(`home.section5.awards.${index}.title`) }}
                </div>
                <div class="home-5-item-desc">
                  {{ t(`home.section5.awards.${index}.description`) }}
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
        <div class="home-5-bg">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="lazy"
            decoding="async"
            src="https://jyweb.hdbtkj.com/web/macro/home-5-bg.webp"
          />
        </div>
      </div>
    </section>
    <section class="home-6">
      <div class="home-6-container w375">
        <h2 class="h2 text-center">
          {{ t('home.section6.title') }}
        </h2>
        <div class="home-6-list">
          <div class="home-6-item">
            <div class="home-6-item-top">
              <div class="home-6-item-country">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/HongKong.webp"
                />
                <div class="home-6-item-address">
                  <div class="home-6-item-address-tag">
                    HKG
                  </div>
                  <div class="home-6-item-address-desc">
                    {{ t('home.section6.hkgx.country') }}
                  </div>
                </div>
              </div>
              <div class="home-6-item-type">
                <span>{{ t('home.section6.licenseType') }}</span>
                <span>{{ t('home.section6.hkgx.license') }}</span>
              </div>
            </div>
            <div class="home-6-item-title">
              HKGK
            </div>
            <div class="home-6-item-desc">
              {{ t('home.section6.hkgx.description') }}
            </div>
          </div>
          <div class="home-6-item">
            <div class="home-6-item-top">
              <div class="home-6-item-country">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/Australia.webp"
                />
                <div class="home-6-item-address">
                  <div class="home-6-item-address-tag">
                    AUS
                  </div>
                  <div class="home-6-item-address-desc">
                    {{ t('home.section6.asic.country') }}
                  </div>
                </div>
              </div>
              <div class="home-6-item-type">
                <span>{{ t('home.section6.licenseType') }}</span>
                <span>{{ t('home.section6.asic.license') }}</span>
              </div>
            </div>
            <div class="home-6-item-title">
              ASIC
            </div>
            <div class="home-6-item-desc">
              {{ t('home.section6.asic.description') }}
            </div>
          </div>
          <div class="home-6-item">
            <div class="home-6-item-top">
              <div class="home-6-item-country">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/Seychelles.webp"
                />
                <div class="home-6-item-address">
                  <div class="home-6-item-address-tag">
                    SYC
                  </div>
                  <div class="home-6-item-address-desc">
                    {{ t('home.section6.fsa.country') }}
                  </div>
                </div>
              </div>
              <div class="home-6-item-type">
                <span>{{ t('home.section6.licenseType') }}</span>
                <span>SD232</span>
              </div>
            </div>
            <div class="home-6-item-title">
              FSA
            </div>
            <div class="home-6-item-desc">
              {{ t('home.section6.fsa.description') }}
            </div>
          </div>
          <div class="home-6-item">
            <div class="home-6-item-top">
              <div class="home-6-item-country">
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  src="https://jyweb.hdbtkj.com/web/macro/NewZealand.webp"
                />
                <div class="home-6-item-address">
                  <div class="home-6-item-address-tag">
                    NZL
                  </div>
                  <div class="home-6-item-address-desc">
                    {{ t('home.section6.fspr.country') }}
                  </div>
                </div>
              </div>
              <div class="home-6-item-type">
                <span>{{ t('home.section6.licenseType') }}</span>
                <span>{{ t('home.section6.fspr.license') }}</span>
              </div>
            </div>
            <div class="home-6-item-title">
              FSPR
            </div>
            <div class="home-6-item-desc">
              {{ t('home.section6.fspr.description') }}
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="home-7">
      <div class="home-7-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-home-7-bg.webp"
        />
      </div>
      <div class="home-7-container">
        <div class="home-7-content w375">
          <h2 class="home-7-title">
            {{ t('home.section7.title') }}
          </h2>
          <h3 class="home-7-subtitle">
            {{ t('home.section7.line1') }}
          </h3>
          <div class="home-7-btns">
            <button
              class="home-7-btn"
              @click="openRegister"
            >
              {{ t('home.section7.startTrading') }}
            </button>
            <button
              class="home-7-btn"
              @click="openRegister"
            >
              {{ t('home.section7.demoTrading') }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="css" scoped>
.home {
  .home-1 {
    background: #000f28;
    padding-top: 32rem;
    padding-bottom: 24rem;
    position: relative;
    z-index: 1;
    .home-1-container {
      .home-1-left {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        .home-1-title {
          font-size: 32rem;
          line-height: 45rem;
          color: #fff;
          font-weight: 600;
          white-space: pre-line;
        }
        .home-1-desc {
          width: 342rem;
          margin-top: 6rem;
          font-size: 14rem;
          line-height: 20rem;
          font-weight: 400;
        }
        .home-1-btn {
          margin-top: 16rem;
          padding: 10rem 36rem;
          background: #00245e;
          border-radius: 8rem;
          font-weight: 600;
          font-size: 12rem;
        }
      }
      .home-1-right {
        margin-top: 32rem;
      }
    }
    .home-1-list {
      margin-top: 50rem;
      display: flex;
      align-items: center;
      flex-direction: column;
      gap: 12rem;
      .home-1-item {
        width: 253rem;
        background: #0a1c35;
        border-radius: 16rem;
        padding-block: 12rem;
        text-align: center;
        .home-1-item-title {
          font-size: 12rem;
          color: #fff;
          font-weight: 400;
          line-height: 17rem;
          margin-bottom: 4rem;
          opacity: 0.7;
        }
        .home-1-item-num {
          font-weight: 800;
          font-family: var(--font-heavy);
          font-size: 24rem;
          line-height: 35rem;
        }
      }
    }
    .home-1-tips {
      margin-top: 80rem;
      display: flex;
      align-items: center;
      font-size: 16rem;
      line-height: 22rem;
      font-family: PingFang SC-Regular;
      span {
        margin-left: auto;
      }
      img {
        width: 38rem;
        flex-shrink: 0;
      }
    }
    .home-1-bg {
      position: absolute;
      left: 0;
      bottom: 141rem;
      width: 295rem;
      z-index: -1;
    }
  }
  .hom-2 {
    padding: 32rem 0;
    background: #f8f8f8;
    .h2 {
      color: #040e2c;
    }
    .home-2-content {
      padding-block: 18rem 32rem;
      margin-top: 32rem;
      border-radius: 16rem;
      box-shadow: 0px 0px 39px 0px rgba(201, 201, 201, 0.1);
      background-color: #fff;
      .home-2-top {
        .home-2-top-left {
          display: flex;
          justify-content: center;
          gap: 20rem;
          .home-2-top-left-li {
            &:first-child {
              font-weight: 600;
              font-size: 16rem;
              line-height: 22rem;
            }
            font-size: 14rem;
            color: rgba(51, 51, 51, 0.7);
            font-weight: 400;
            font-family: PingFang SC-Regular;
            line-height: 20rem;
            display: flex;
            align-items: center;
            gap: 8rem;
            img {
              width: 16rem;
              height: 16rem;
              gap: 6rem;
            }
            &.active {
              color: #00245e;
            }
          }
        }
        .home-2-top-right {
          margin-top: 16rem;
          display: flex;
          justify-content: center;
          gap: 12rem;
          align-items: center;
          input {
            width: 240rem;
            height: 30rem;
            line-height: 30rem;
            background: #f6f6f7;
            font-size: 12rem;
            color: #4f566b;
            padding-inline: 12rem;
            border-radius: 8rem;
            &::placeholder {
              color: #4f566b;
            }
            &:focus {
              outline: none;
            }
          }
          .home-2-top-right-btn {
            width: 74rem;
            height: 30rem;
            text-align: center;
            line-height: 30rem;
            background: #00245e;
            border-radius: 8rem;
            color: #fff;
            font-size: 12rem;
            font-weight: 500;
          }
        }
      }
      .home-2-table {
        margin-top: 10rem;

        .home-2-th {
          display: flex;
          padding: 10rem 16rem;
          .home-2-td {
            flex: 1;
            font-size: 16rem;
            line-height: 22rem;
            color: #666;
            opacity: 0.7;
            font-family: PingFang SC-Regular;
            text-align: center;
            &:first-child {
              min-width: 95rem;
              text-align: left;
            }
          }
        }
        .home-2-tr {
          display: flex;
          padding: 6rem 16rem;
          .home-2-td {
            color: rgba(51, 51, 51, 0.7);
            font-size: 12rem;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            .home-2-product {
              flex: 1;
              display: flex;
              align-items: center;
              text-align: left;
              gap: 8rem;
              img {
                width: 20rem;
                height: 20rem;
                flex-shrink: 0;
              }
              .home-2-product-text {
                opacity: 0.7;
                .home-2-product-name {
                  color: #333;
                  font-size: 12rem;
                  line-height: 17rem;
                  font-weight: 500;
                }
                .home-2-product-currency {
                  color: #333;
                  font-size: 12rem;
                  line-height: 17rem;
                  font-weight: 400;
                  font-family: PingFang SC-Regular;
                  width: 67rem;
                  overflow: hidden;
                  white-space: nowrap;
                  text-overflow: ellipsis;
                }
              }
            }
          }
          &:hover {
            background: #f6f6f7;
          }
        }
      }
    }
  }
  .home-3 {
    padding-block: 32rem;
    .h2 {
      color: #040e2c;
    }
    .home-3-list {
      margin-top: 32rem;
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 16rem;
      .home-3-item {
        background: #fff;
        box-shadow: 0px 0px 36px 0px rgba(201, 201, 201, 0.25);
        border-radius: 16rem;
        padding: 16rem;
        text-align: center;
        &:hover {
          img {
            filter: none;
          }
        }
        img {
          width: 40rem;
          margin-inline: auto;
          filter: brightness(0.35) saturate(0.9);
        }
        .home-3-item-title {
          margin-top: 12rem;
          font-weight: 600;
          font-size: 16rem;
          color: #040e2c;
          line-height: 22rem;
        }
        .home-3-item-desc {
          line-height: 17rem;
          margin-top: 8rem;
          font-size: 12rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
        }
      }
    }
  }
  .home-4 {
    padding-block: 32rem;
    background: #f8f8f8;
    overflow: hidden;
    .h2 {
      color: #040e2c;
    }
    .h3 {
      margin-top: 4rem;
      color: #4f566b;
      font-size: 12rem;
      line-height: 17rem;
    }
    .home-4-swiper-box {
      position: relative;
      .home-4-swiper {
        position: initial;
        margin: 0;
        width: 310rem;
        overflow: visible;
        .home-4-item {
          position: relative;
          border-radius: 16rem;
          padding: 25rem 16rem 20rem;
          box-shadow: 0px 0px 18px 0px rgba(201, 201, 201, 0.1);
          background: #fff;
          overflow: hidden;
          .home-4-item-title {
            font-weight: 600;
            font-size: 24rem;
            color: #040e2c;
            margin-bottom: 12rem;
          }
          .home-4-item-li {
            margin-bottom: 20rem;
            display: flex;
            align-items: center;
            gap: 8rem;
            font-size: 12rem;
            color: #4f566b;
            font-weight: 500;
            img {
              width: 16rem;
              flex-shrink: 0;
            }
          }
          .home-4-item-btn {
            width: 100%;
            border-radius: 5rem;
            text-align: center;
            padding-block: 9rem;
            border: 1px solid #00245e;
            font-weight: 500;
            font-size: 12rem;
            color: #00245e;
          }
          .home-4-item-img {
            position: absolute;
            width: 133rem;
            top: 24rem;
            right: 24rem;
          }
          &:hover {
            .home-4-item-btn {
              background-color: #00245e;
              color: #fff;
            }
          }
        }
        .second {
          .home-4-item {
            background: linear-gradient(134deg, #0c121f 0%, #142447 100%);
            .home-4-item-title {
              color: #fff;
            }
            .home-4-item-li {
              color: rgba(255, 255, 255, 0.7);
            }
            .home-4-item-btn {
              width: 102rem;
              border: 1px solid #f95e0d;
              color: #f95e0d;
            }
            &:hover {
              .home-4-item-btn {
                background-color: #f95e0d;
                color: #fff;
              }
            }
            .home-4-item-img {
              width: 192rem;
              top: unset;
              bottom: 0;
              right: 0;
            }
          }
        }
        :deep(.swiper-pagination) {
          bottom: -32rem;
          .swiper-pagination-bullet {
            height: 4rem;
            width: 4rem;
            background-color: #00245e;
          }
          .swiper-pagination-bullet.swiper-pagination-bullet-active {
            width: 20rem;
            border-radius: 4rem;
            background: #006cf6;
          }
        }
      }
    }

    .home-4-bottom {
      margin-top: 74rem;
      .home-4-bottom-title {
        font-size: 24rem;
        font-weight: 600;
        color: #040e2c;
        text-align: center;
      }

      .home-4-steps {
        margin-top: 32rem;
        position: relative;
        z-index: 1;
        width: 232rem;
        margin-inline: auto;
        &::after {
          content: '';
          position: absolute;
          width: 2rem;
          height: 228rem;
          background-color: #00245e;
          z-index: -1;
          left: 19rem;
          top: 12rem;
        }
        .home-4-step {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40rem;
          .home-4-step-text {
            width: 168rem;
            flex-shrink: 0;
            .home-4-step-title {
              font-weight: 500;
              font-size: 16rem;
              color: #040e2c;
            }
            .home-4-step-desc {
              margin-top: 8rem;
              color: #4f566b;
              font-size: 12rem;
            }
          }
          .home-4-step-num {
            text-align: center;
            width: 40rem;
            height: 40rem;
            border-radius: 50%;
            line-height: 40rem;
            font-size: 20rem;
            color: #fff;
            font-weight: 500;
            background: linear-gradient(180deg, #164b9f 0%, #00245e 100%);
            position: relative;
          }
          &:last-child {
            margin-bottom: 0;
            .home-4-step-num {
              background: #f8f8f8;
              outline: 1px solid #00245e;
              color: #00245e;
              &::before {
                content: '';
                position: absolute;
                width: 2rem;
                height: 68rem;
                left: 19rem;
                bottom: 100%;
                background-color: #999;
              }
            }
            .home-4-step-text {
              opacity: 0.7;
            }
          }
        }
      }
    }
  }
  .home-5 {
    padding-block: 32rem 50rem;
    background: #000e22;
    .home-5-container {
      position: relative;
      z-index: 1;
      .home-5-top {
        .home-5-top-left {
          text-align: center;
          .home-5-top-left-title {
            font-weight: 600;
            font-size: 24rem;
            color: #fff;
          }
          .h3 {
            margin-top: 8rem;
            color: #ffffff;
            font-size: 12rem;
            opacity: 0.7;
          }
        }
        .home-5-top-right {
          margin-top: 32rem;
          display: grid;
          gap: 16rem;
          grid-template-columns: repeat(2, 1fr);
          .home-5-top-right-item {
            padding: 16rem;
            border-radius: 16rem;
            background: rgba(255, 255, 255, 0.04);
            backdrop-filter: blur(10rem);
            .home-5-top-right-img {
              width: 26rem;
            }
            .home-5-top-right-title {
              margin-top: 8rem;
              font-family: var(--font-bold);
              font-size: 24rem;
              line-height: 29rem;
            }
            .home-5-top-right-desc {
              margin-top: 5rem;
              font-size: 12rem;
              font-weight: 500;
            }
            &:last-child {
              .home-5-top-right-img {
                width: auto;
                display: flex;
                align-items: center;
                gap: 12rem;
                font-size: 14rem;
                line-height: 20rem;
                img {
                  width: 26rem;
                  flex-shrink: 0;
                }
              }
              .home-5-top-right-ul {
                margin-top: 14rem;
                display: flex;
                gap: 8rem;
                img {
                  width: 20rem;
                  flex-shrink: 0;
                }
              }
              .home-5-top-right-desc {
                margin-top: 8rem;
                font-size: 12rem;
                font-weight: 500;
              }
            }
          }
        }
      }
      .h2 {
        margin-top: 32rem;
        color: #fff;
      }
      .home-5-swiper {
        margin-top: 50rem;
        :deep(.swiper) {
          .swiper-wrapper {
            transition-timing-function: linear !important;
            row-gap: 50rem;
          }
        }
        .home-5-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          .home-5-item-img {
            width: 136rem;
            margin-inline: auto;
          }
          .home-5-item-title {
            margin-top: 12rem;
            font-weight: 500;
            font-size: 12rem;
            color: #fff;
            line-height: 17rem;
          }
          .home-5-item-desc {
            font-size: 10rem;
            opacity: 0.7;
            line-height: 14rem;
          }
        }
      }
      .home-5-bg {
        position: absolute;
        z-index: -1;
        width: 100%;
        top: 160rem;
        left: 0;
      }
    }
  }
  .home-6 {
    padding: 32rem 0;
    .h2 {
      color: #040e2c;
    }
    .home-6-list {
      margin-top: 32rem;
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 16rem;
      .home-6-item {
        border-radius: 16rem;
        box-shadow: 0px 0px 23px 0px rgba(201, 201, 201, 0.1);
        overflow: hidden;
        padding: 16rem;
        background: #f3f6fb;
        overflow: hidden;
        .home-6-item-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .home-6-item-country {
            display: flex;
            align-items: center;
            gap: 8rem;
            img {
              width: 26rem;
              flex-shrink: 0;
            }
            .home-6-item-address {
              .home-6-item-address-tag {
                font-family: PingFang SC-Regular;
                font-size: 12rem;
                color: #040e2c;
                line-height: 17rem;
                opacity: 0.7;
              }
              .home-6-item-address-desc {
                color: #040e2c;
                font-size: 12rem;
                font-family: PingFang SC-Regular;
                line-height: 17rem;
              }
            }
          }
          .home-6-item-type {
            display: flex;
            background-color: #fff;
            border-radius: 46rem;
            overflow: hidden;

            span {
              min-width: 62rem;
              text-align: center;
              padding-block: 2rem;
              color: #040e2c;
              font-size: 12rem;
              line-height: 17rem;
              font-weight: 400;
              &:last-child {
                background: #bbc4d3;
                color: #fff;
              }
            }
          }
        }
        .home-6-item-title {
          margin-top: 12rem;
          font-size: 32rem;
          font-family: var(--font-bold);
          color: #040e2c;
          font-weight: bold;
        }
        .home-6-item-desc {
          margin-top: 12rem;
          font-weight: 500;
          font-size: 12rem;
          color: #040e2c;
        }
        &:hover {
          background: #00245e;
          .home-6-item-top {
            .home-6-item-country {
              .home-6-item-address {
                .home-6-item-address-tag {
                  color: #ffffff;
                }
                .home-6-item-address-desc {
                  color: #ffffff;
                }
              }
            }
            .home-6-item-type {
              background: #f3f6fb;
              color: #040e2c;
              span {
                &:last-child {
                  color: #040e2c;
                  background-color: #fff;
                }
              }
            }
          }
          .home-6-item-title {
            color: #ffffff;
          }
          .home-6-item-desc {
            color: #ffffff;
          }
        }
      }
    }
  }
  .home-7 {
    position: relative;
    min-height: 191rem;
    .home-7-container {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      padding-top: 27rem;
      text-align: center;
      .home-7-title {
        font-weight: 600;
        font-size: 20rem;
        color: #ffffff;
      }
      .home-7-subtitle {
        font-size: 12rem;
        line-height: 17rem;
        margin-top: 6rem;
        width: 268rem;
        margin-inline: auto;
      }
      .home-7-btns {
        margin-top: 16rem;
        display: flex;
        justify-content: center;
        gap: 20rem;
        .home-7-btn {
          min-width: 104rem;
          padding-block: 10rem;
          background: #fff;
          border-radius: 61rem;
          font-size: 12rem;
          font-weight: 500;
          color: #4b4e5c;
          &:hover {
            color: #4b4e5c;
            background: #f3f6fb;
          }
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .home {
    .hom-2 .home-2-content .home-2-top .home-2-top-left {
      overflow-x: auto;
      padding-inline: 30rem;
      justify-content: flex-start;
      gap: 30rem;
      .home-2-top-left-li {
        white-space: nowrap;
      }
    }
    .home-4 .home-4-swiper-box .home-4-swiper {
      .swiper-slide {
        height: auto;
        .home-4-item {
          height: 100%;
          display: flex;
          flex-direction: column;
          .home-4-item-btn {
            margin-top: auto;
          }
          .home-4-item-img {
            width: 100rem;
            top: 60rem;
            &.second {
              bottom: 30rem;
              top: unset;
            }
          }
        }
      }
    }
    .home-7 {
      .home-7-container {
        .home-7-btns {
          .home-7-btn {
            padding-inline: 10rem;
            white-space: nowrap;
          }
        }
      }
    }
  }
}
</style>

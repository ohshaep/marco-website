<script setup lang="ts">
import dayjs from 'dayjs';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { getHomeTable, getHomeTags, getNoticeList } from '@/api/web';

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
    server: false,
    lazy: true,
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
    return res;
  },
  {
    server: false,
    lazy: true,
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
  total.value = res?.total || 6;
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

const { data: items } = await useFetch(`${config.public.NUXT_PUBLIC_MARKET_API}/api/v1/market/sparklines`, {
  method: 'POST',
  body: () => ({
    symbols: subscriptionMessage.symbols
  }),
  transform: (res: any) => res.items || [],
  server: false,
  lazy: true,
  watch: [subscriptionMessage.symbols]
});
const { data: noticeData } = await useAsyncData(
  `notice-list-5-${locale.value}`,
  async () => {
    const res = await getNoticeList({ pageSize: 5, pageNum: 1 });
    return res?.rows || [];
  },
  {
    server: false,
    lazy: true
  }
);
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
    targetMessage.closes = element.closes;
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
              loading="eager"
              decoding="async"
              width="1624"
              height="892"
              sizes="sm:100vw md:50vw lg:42vw"
              src="https://jyweb.hdbtkj.com/web/macro/home-1-right.webp"
            />
          </div>
        </div>
      </div>
      <div
        ref="counterSection"
        class="home-1-list w1200"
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
      <div class="home-1-tips w1200">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="eager"
          decoding="async"
          width="76"
          height="52"
          sizes="sm:100vw md:5vw lg:2vw"
          src="https://jyweb.hdbtkj.com/web/macro/home-1-tips.webp"
        />
        <Swiper
          direction="vertical"
          :modules="[Autoplay]"
          :autoplay="{
            delay: 3000,
          }"
          :slides-per-view="1"
        >
          <SwiperSlide
            v-for="value in noticeData"
            :key="value.id"
          >
            <NuxtLink
              :to="$localePath(`/about/notice/${value.id}`)"
              class="notice-main-text"
            >
              {{ value.title }}
            </NuxtLink>
            <span class="notice-desc">{{ dayjs(value.updateTs).format('MM-DD') }}</span>
          </SwiperSlide>
        </Swiper>
      </div>
      <div class="home-1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="eager"
          decoding="async"
          fetchpriority="high"
          width="2362"
          height="1254"
          sizes="sm:100vw md:50vw lg:62vw"
          src="https://jyweb.hdbtkj.com/web/macro/home-1-bg1.webp"
        />
      </div>
      <div class="home-1-bg1">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="eager"
          decoding="async"
          fetchpriority="low"
          width="454"
          height="798"
          sizes="sm:100vw md:25vw lg:12vw"
          src="https://jyweb.hdbtkj.com/web/macro/home-1-bg2.webp"
        />
      </div>
    </section>
    <section class="hom-2">
      <ClientOnly>
        <div class="hom-2-container w1200">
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
                  {{ t('home.section2.marketHotList') }}
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    width="52"
                    height="52"
                    sizes="sm:2vw md:2vw lg:2vw"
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
                  <!-- 传入数据 -->
                  {{ t('home.section2.table.market') }}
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
                      width="106"
                      height="106"
                      sizes="sm:3vw md:3vw lg:3vw"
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
                  <MiniChart
                    :closes="item.closes"
                    :width="139"
                    :height="44"
                    :color="item.percentage.includes('+') ? '#F12E30' : '#02AE39'"
                  />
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
              :page-sizes="[6, 9, 12, 24, 48]"
              :total="total || 0"
              background
              layout="sizes, prev, pager, next"
            />
          </div>
        </div>
      </ClientOnly>
    </section>
    <section class="home-3">
      <div class="home-3-container w1200">
        <h2 class="h2 text-center">
          {{ t('home.section3.title') }}
        </h2>
        <div class="home-3-list">
          <div class="home-3-item">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              width="124"
              height="124"
              sizes="sm:4vw md:4vw lg:4vw"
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
              width="124"
              height="124"
              sizes="sm:4vw md:4vw lg:4vw"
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
              width="124"
              height="124"
              sizes="sm:4vw md:4vw lg:4vw"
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
      <div class="home-4-container w1200">
        <h2 class="h2 text-center">
          {{ t('home.section4.title') }}
        </h2>
        <h3 class="h3 m-64 text-center">
          {{ t('home.section4.subtitle') }}
        </h3>
        <div class="home-4-list">
          <div class="home-4-item">
            <div class="home-4-item-title">
              {{ t('home.section4.beginner.title') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
              />{{ t('home.section4.beginner.virtualBalance') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
              />{{ t('home.section4.beginner.marketData') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon1.webp"
              />{{ t('home.section4.beginner.noFinancialRisk') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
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
                width="426"
                height="340"
                sizes="sm:12vw md:12vw lg:12vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-img1.webp"
              />
            </div>
          </div>
          <div class="home-4-item">
            <div class="home-4-item-title">
              {{ t('home.section4.trader.title') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
              />{{ t('home.section4.trader.indicators') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
              />{{ t('home.section4.trader.bonus') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
              />{{ t('home.section4.trader.rebate') }}
            </div>
            <div class="home-4-item-li">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="52"
                height="52"
                sizes="sm:2vw md:2vw lg:2vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-icon2.webp"
              />{{ t('home.section4.trader.protection') }}
            </div>
            <button
              class="home-4-item-btn"
              @click="openRegister"
            >
              {{ t('home.section4.trader.action') }}
            </button>
            <div class="home-4-item-img">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="694"
                height="404"
                sizes="sm:19vw md:19vw lg:19vw"
                src="https://jyweb.hdbtkj.com/web/macro/home-4-img2.webp"
              />
            </div>
          </div>
        </div>
        <div class="home-4-bottom">
          <div class="home-4-bottom-setups">
            <div class="home-4-bottom-setup">
              {{ t('home.section4.steps.title') }}
            </div>
            <button
              class="home-4-bottom-setup1"
              @click="openRegister"
            >
              {{ t('home.section4.steps.openAccount') }}
            </button>
          </div>
          <div class="home-4-steps">
            <div class="home-4-step">
              <div class="home-4-step-num">
                1
              </div>
              <div class="home-4-step-title">
                {{ t('home.section4.steps.register.title') }}
              </div>
              <div class="home-4-step-desc">
                {{ t('home.section4.steps.register.line1') }}<br>{{ t('home.section4.steps.register.line2') }}
              </div>
            </div>
            <div class="home-4-step">
              <div class="home-4-step-num">
                2
              </div>
              <div class="home-4-step-title">
                {{ t('home.section4.steps.deposit.title') }}
              </div>
              <div class="home-4-step-desc">
                {{ t('home.section4.steps.deposit.line1') }}<br>{{ t('home.section4.steps.deposit.line2') }}
              </div>
            </div>
            <div class="home-4-step">
              <div class="home-4-step-num">
                3
              </div>
              <div class="home-4-step-title">
                {{ t('home.section4.steps.trade.title') }}
              </div>
              <div class="home-4-step-desc">
                {{ t('home.section4.steps.trade.line1') }}<br>{{ t('home.section4.steps.trade.line2') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="home-5">
      <div class="home-5-container w1200">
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
                  width="80"
                  height="80"
                  sizes="sm:3vw md:3vw lg:3vw"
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
                  width="60"
                  height="60"
                  sizes="sm:2vw md:2vw lg:2vw"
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
                  width="50"
                  height="50"
                  sizes="sm:2vw md:2vw lg:2vw"
                  src="https://jyweb.hdbtkj.com/web/macro/home-5-icon-star.webp"
                />
                <NuxtImg
                  :alt="t('alt.macro')"
                  loading="lazy"
                  decoding="async"
                  width="50"
                  height="50"
                  sizes="sm:2vw md:2vw lg:2vw"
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
            :modules="[Autoplay]"
            :slides-per-view="4"
            :speed="4000"
            :loop="true"
            :autoplay="{
              delay: 0,
              disableOnInteraction: false,
            }"
            space-between="0.6%"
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
                    width="466"
                    height="220"
                    sizes="sm:13vw md:13vw lg:13vw"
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
            width="2400"
            height="714"
            src="https://jyweb.hdbtkj.com/web/macro/home-5-bg.webp"
          />
        </div>
      </div>
    </section>
    <section class="home-6">
      <div class="home-6-container w1200">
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
                  width="80"
                  height="80"
                  sizes="sm:3vw md:3vw lg:3vw"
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
                  width="80"
                  height="80"
                  sizes="sm:3vw md:3vw lg:3vw"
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
                  width="80"
                  height="80"
                  sizes="sm:3vw md:3vw lg:3vw"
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
                <span>{{ t('home.section6.fsa.license') }}</span>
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
                  width="80"
                  height="80"
                  sizes="sm:3vw md:3vw lg:3vw"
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
          width="3840"
          height="972"
          src="https://jyweb.hdbtkj.com/web/macro/home-7-bg.webp"
        />
      </div>
      <div class="home-7-container">
        <div class="home-7-content w1200">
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
    min-height: 100vh;
    padding-top: 150rem;
    position: relative;
    z-index: 1;
    .home-1-container {
      display: flex;
      padding-inline: 245rem 146rem;
      .home-1-left {
        width: 736rem;
        flex-shrink: 0;
        .home-1-title {
          font-size: 60rem;
          line-height: 1.4;
          color: #fff;
          font-weight: 600;
        }
        .home-1-desc {
          margin-top: 50rem;
          font-size: 28rem;
          line-height: 39rem;
          font-weight: 500;
          opacity: 0.7;
        }
        .home-1-btn {
          margin-top: 50rem;
          padding: 16rem 75rem;
          background: #00245e;
          border-radius: 8rem;
          font-weight: 600;
          &:hover {
            background: #006cf6;
          }
        }
      }
      .home-1-right {
        flex: 1;
      }
    }
    .home-1-list {
      margin-top: 80rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36rem;
      .home-1-item {
        background: #0a1c35;
        border-radius: 16rem;
        padding-block: 46rem;
        text-align: center;
        .home-1-item-title {
          font-size: 26rem;
          color: #fff;
          font-weight: 400;
          line-height: 36rem;
          margin-bottom: 8rem;
          opacity: 0.7;
        }
        .home-1-item-num {
          font-weight: 800;
          font-family: var(--font-heavy);
          font-size: 40rem;
          line-height: 50rem;
        }
      }
    }
    .home-1-tips {
      margin-top: 80rem;
      display: flex;
      align-items: center;

      .swiper {
        width: 100%;
        height: 26rem;
        .swiper-slide {
          display: flex;
          justify-content: space-between;
          font-size: 16rem;
          line-height: 22rem;
          font-family: PingFang SC-Regular;
        }
        .notice-main-text {
          white-space: nowrap;
          max-width: 800rem;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
      img {
        width: 38rem;
        flex-shrink: 0;
      }
    }
    .home-1-bg {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 1181rem;
      z-index: -1;
    }
    .home-1-bg1 {
      position: absolute;
      right: 0;
      top: 444rem;
      width: 227rem;
      z-index: -1;
    }
  }
  .hom-2 {
    padding: 50rem 0;
    min-height: 100vh;
    background: #f8f8f8;
    .home-2-content {
      padding: 40rem;
      margin-top: 50rem;
      border-radius: 20rem;
      box-shadow: 0px 0px 39rem 0px rgba(201, 201, 201, 0.1);
      background-color: #fff;
      .home-2-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .home-2-top-left {
          display: flex;
          gap: 30rem;
          .home-2-top-left-li {
            &:first-child {
              font-weight: 600;
              font-size: 26rem;
              line-height: 36rem;
            }
            font-size: 20rem;
            color: rgba(51, 51, 51, 0.7);
            font-weight: 400;
            font-family: PingFang SC-Regular;
            line-height: 1.4rem;
            display: flex;
            align-items: center;
            gap: 8rem;
            img {
              width: 26rem;
              height: 26rem;
              gap: 8rem;
            }
            &:hover {
              cursor: pointer;
              color: #00245e;
            }
            &.active {
              color: #00245e;
            }
          }
        }
        .home-2-top-right {
          display: flex;
          gap: 24rem;
          align-items: center;
          input {
            width: 270rem;
            height: 44rem;
            line-height: 44rem;
            background: #f6f6f7;
            font-size: 16rem;
            color: #333;
            padding-inline: 16rem;
            border-radius: 8rem;
            &::placeholder {
              color: #666;
            }
            &:focus {
              outline: none;
            }
          }
          .home-2-top-right-btn {
            width: 96rem;
            height: 44rem;
            text-align: center;
            line-height: 44rem;
            background: #00245e;
            border-radius: 8rem;
            color: #fff;
            font-size: 16rem;
            font-weight: 500;
            &:hover {
              background-color: #006cf6;
              color: #fff;
            }
          }
        }
      }
      .home-2-table {
        margin-top: 50rem;

        .home-2-th {
          display: flex;
          padding: 0rem 40rem 4rem;
          .home-2-td {
            flex: 1;
            font-size: 24rem;
            line-height: 34rem;
            color: #666;
            opacity: 0.7;
            font-family: PingFang SC-Regular;
            text-align: center;
          }
        }
        .home-2-tr {
          display: flex;
          padding: 20rem 40rem;
          box-shadow: 0 1rem 0 0 rgba(236, 236, 236, 0.5);
          &:hover {
            background-color: rgba(246, 246, 247, 1);
          }
          .home-2-td {
            color: rgba(51, 51, 51, 0.7);
            font-weight: 500;
            font-size: 18rem;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            .home-2-product {
              flex: 1;
              display: flex;
              text-align: left;
              gap: 16rem;
              img {
                width: 53rem;
                height: 53rem;
                flex-shrink: 0;
              }
              .home-2-product-text {
                margin-top: 3rem;
                opacity: 0.7;
                .home-2-product-name {
                  color: #333;
                  font-size: 18rem;
                  line-height: 25rem;
                  font-weight: 500;
                }
                .home-2-product-currency {
                  color: #333;
                  font-size: 16rem;
                  line-height: 22rem;
                  font-weight: 400;
                  font-family: PingFang SC-Regular;
                }
              }
            }
          }
        }
      }
    }
  }
  .home-3 {
    padding-block: 50rem;
    .home-3-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 36rem;
      .home-3-item {
        background: #ffffff;
        box-shadow: 0px 0px 37rem 0px rgba(201, 201, 201, 0.25);
        border-radius: 16rem;
        padding: 40rem 10rem;
        text-align: center;
        &:hover {
          img {
            filter: none;
          }
        }
        img {
          width: 62rem;
          margin-inline: auto;
          filter: brightness(0.35) saturate(0.9);
        }
        .home-3-item-title {
          margin-top: 20rem;
          font-weight: 600;
          font-size: 20rem;
          color: #040e2c;
          line-height: 28rem;
        }
        .home-3-item-desc {
          line-height: 22rem;
          margin-top: 8rem;
          font-size: 16rem;
          color: #4f566b;
          font-family: PingFang SC-Regular;
        }
      }
    }
  }
  .home-4 {
    min-height: 100vh;
    padding-block: 125rem 80rem;
    background: #f8f8f8;
    .home-4-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 36rem;
      .home-4-item {
        position: relative;
        border-radius: 16rem;
        padding: 40rem 42rem;
        box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.1);
        background: #fff;
        overflow: hidden;
        .home-4-item-title {
          padding-left: 18rem;
          font-weight: 600;
          font-size: 40rem;
          color: #040e2c;
          margin-bottom: 20rem;
        }
        .home-4-item-li {
          padding-left: 18rem;
          margin-bottom: 30rem;
          display: flex;
          align-items: center;
          gap: 12rem;
          font-size: 16rem;
          color: rgba(4, 14, 44, 0.7);
          font-weight: 500;
          img {
            width: 26rem;
            flex-shrink: 0;
          }
        }
        .home-4-item-btn {
          margin-top: 10rem;
          width: 100%;
          border-radius: 8rem;
          text-align: center;
          padding-block: 14rem;
          border: 1px solid #00245e;
          font-weight: 500;
          font-size: 20rem;
          color: #00245e;
        }
        .home-4-item-img {
          position: absolute;
          width: 213rem;
          top: 40rem;
          right: 30rem;
        }
        &:hover {
          .home-4-item-btn {
            background-color: #00245e;
            color: #fff;
          }
        }
        &:last-child {
          background: linear-gradient(134deg, #0c121f 0%, #142447 100%);
          .home-4-item-title {
            color: #fff;
          }
          .home-4-item-li {
            color: rgba(255, 255, 255, 0.7);
          }
          .home-4-item-btn {
            margin-left: 18rem;
            width: 170rem;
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
            width: 347rem;
            top: unset;
            bottom: 0;
            right: 0;
          }
        }
      }
    }
    .home-4-bottom {
      margin-top: 50rem;
      .home-4-bottom-setups {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .home-4-bottom-setup {
          padding: 11rem 25rem;
          border-radius: 61rem;
          font-size: 20rem;
          color: #00245e;
          font-weight: 500;
          outline: 1rem solid #00245e;
        }
        .home-4-bottom-setup1 {
          padding: 11rem 25rem;
          border-radius: 61rem;
          font-size: 20rem;
          color: #fff;
          font-weight: 500;
          background: linear-gradient(180deg, #164b9f 0%, #00245e 100%);
          cursor: pointer;
          &::after {
            content: '';
            display: inline-block;
            margin-left: 10rem;
            transform: translateY(2rem);
            width: 20rem;
            height: 20rem;
            background: url(https://jyweb.hdbtkj.com/web/macro/right-arrow.webp) no-repeat;
            background-size: cover;
          }
        }
      }
      .home-4-steps {
        margin-top: 20rem;
        display: flex;
        position: relative;
        z-index: 1;
        &::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 2rem;
          background-color: #999;
          z-index: -1;
          left: 0;
          top: 28rem;
        }
        .home-4-step {
          width: 480rem;
          flex-shrink: 0;
          &:last-child {
            flex: 1;
            width: auto;
          }
          .home-4-step-num {
            text-align: center;
            width: 56rem;
            height: 56rem;
            border-radius: 50%;
            line-height: 56rem;
            font-size: 28rem;
            color: #00245e;
            font-weight: 500;
            outline: 1px solid #00245e;
            background: #f8f8f8;
          }
          .home-4-step-title {
            margin-top: 20rem;
            font-weight: 500;
            font-size: 20rem;
            color: #040e2c;
          }
          .home-4-step-desc {
            margin-top: 8rem;
            color: #4f566b;
            font-size: 16rem;
          }
          &:first-child {
            position: relative;
            &::after {
              position: absolute;
              content: '';
              width: 75%;
              height: 2rem;
              left: 56rem;
              top: 28rem;
              background-color: #00245e;
            }
            .home-4-step-num {
              background: linear-gradient(180deg, #164b9f 0%, #00245e 100%);
              color: #fff;
            }
          }
        }
      }
    }
  }
  .home-5 {
    padding-block: 125rem;
    background: #000e22;
    .home-5-container {
      position: relative;
      z-index: 1;
      .home-5-top {
        display: flex;
        gap: 34rem;
        .home-5-top-left {
          width: 620rem;
          flex-shrink: 0;
          .home-5-top-left-title {
            font-weight: 600;
            font-size: 60rem;
            color: #fff;
          }
          .h3 {
            margin-top: 12rem;
            color: #ffffff;
          }
        }
        .home-5-top-right {
          flex: 1;
          display: grid;
          gap: 20rem;
          grid-template-columns: repeat(2, 1fr);
          .home-5-top-right-item {
            padding: 22rem;
            border-radius: 16rem;
            background: rgba(255, 255, 255, 0.04);
            backdrop-filter: blur(10rem);
            .home-5-top-right-img {
              width: 40rem;
            }
            .home-5-top-right-title {
              margin-top: 16rem;
              font-family: var(--font-bold);
              font-size: 36rem;
              line-height: 44rem;
            }
            .home-5-top-right-desc {
              margin-top: 8rem;
              font-size: 20rem;
              font-weight: 500;
            }
            &:last-child {
              padding-block: 31rem 10rem;
              .home-5-top-right-img {
                width: auto;
                display: flex;
                align-items: center;
                gap: 8rem;
                font-size: 20rem;
                line-height: 34rem;
                img {
                  width: 30rem;
                  flex-shrink: 0;
                }
              }
              .home-5-top-right-ul {
                margin-top: 26rem;
                display: flex;
                gap: 8rem;
                img {
                  width: 25rem;
                  flex-shrink: 0;
                }
              }
              .home-5-top-right-desc {
                margin-top: 16rem;
                font-size: 20rem;
                font-weight: 500;
              }
            }
          }
        }
      }
      .h2 {
        margin-top: 150rem;
        color: #fff;
      }
      .home-5-swiper {
        margin-top: 50rem;
        :deep(.swiper) {
          .swiper-wrapper {
            transition-timing-function: linear !important;
          }
        }

        .home-5-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          .home-5-item-img {
            width: 233rem;
          }
          .home-5-item-title {
            margin-top: 33rem;
            font-weight: 500;
            font-size: 16rem;
            color: #fff;
            line-height: 22rem;
          }
          .home-5-item-desc {
            font-weight: 500;
            font-size: 16rem;
            opacity: 0.7;
            line-height: 22rem;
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
    padding: 125rem 0;
    .home-6-list {
      margin-top: 50rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 50rem 36rem;
      .home-6-item {
        border-radius: 20rem;
        box-shadow: 0px 0px 38px 0px rgba(201, 201, 201, 0.1);
        overflow: hidden;
        padding: 40rem;
        background: #f3f6fb;
        overflow: hidden;
        .home-6-item-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .home-6-item-country {
            display: flex;
            align-items: center;
            gap: 12rem;
            img {
              width: 40rem;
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
                font-size: 16rem;
                font-family: PingFang SC-Regular;
                line-height: 22rem;
              }
            }
          }
          .home-6-item-type {
            display: flex;
            background-color: #fff;
            border-radius: 74rem;
            overflow: hidden;

            span {
              min-width: 88rem;
              text-align: center;
              padding-block: 6rem;
              color: #040e2c;
              font-size: 16rem;
              line-height: 22rem;
              font-weight: 400;
              &:last-child {
                background: #bbc4d3;
                color: #fff;
              }
            }
          }
        }
        .home-6-item-title {
          margin-top: 30rem;
          font-size: 60rem;
          font-family: var(--font-bold);
          color: #040e2c;
          font-weight: bold;
        }
        .home-6-item-desc {
          margin-top: 24rem;
          font-weight: 500;
          font-size: 20rem;
          color: rgba(4, 14, 44, 0.7);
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
    min-height: 486rem;
    .home-7-container {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      padding-top: 95rem;
      text-align: center;
      .home-7-title {
        font-weight: 600;
        font-size: 60rem;
        color: #ffffff;
      }
      .home-7-subtitle {
        font-size: 26rem;
        line-height: 36rem;
        margin-top: 40rem;
        white-space: pre-line;
      }
      .home-7-btns {
        margin-top: 50rem;
        display: flex;
        justify-content: center;
        gap: 50rem;
        .home-7-btn {
          min-width: 170rem;
          padding: 14rem;
          background: #006cf6;
          border-radius: 51rem;
          font-size: 20rem;
          font-weight: 500;
          color: #fff;
          &:hover {
            color: #4b4e5c;
            background: #f3f6fb;
          }
          &:last-child {
            color: #4b4e5c;
            background: #f3f6fb;
            &:hover {
              color: #fff;
              background: #006cf6;
            }
          }
        }
      }
    }
  }
}
:not(:lang(zh-CN)):not(:lang(zh-TW)) {
  .home {
    .home-1 {
      .home-1-tips {
        span {
          white-space: nowrap;
        }
      }
    }
    .home-4 {
      .home-4-list {
        .home-4-item {
          &:first-child {
            .home-4-item-title {
              width: 300rem;
            }
          }
        }
      }
    }
  }
}
</style>

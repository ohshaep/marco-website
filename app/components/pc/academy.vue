<script lang="ts" setup>
import dayjs from 'dayjs';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { getInvestmentClassify, getMacroList } from '@/api/web';

const { t, locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const swiperInstance = ref(null);
const currentIndex = ref(0);
function onSwiper(swiper) {
  swiperInstance.value = swiper;
}
function onSlideChange(swiper) {
  currentIndex.value = swiper.activeIndex; // 每次切换时更新
}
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
function moreLink(value) {
  let link = '3';
  if (value.code === 'VIDEO') {
    link = localePath('/academy/video');
  }
  else {
    if (value.items.length) {
      const element = classifyData.value.find(item => (item.code === value.code));
      link = localePath(`/academy/${value.code}/${element.investmentClass[0].code}`);
    }
  }
  return link;
}
const { data: dataList } = await useAsyncData(
  `macro-${locale.value}`,
  async () => {
    const res = await getMacroList();
    const data = res?.data?.sections;
    if (data) {
      data.forEach((element) => {
        element.items.forEach((item) => {
          if (element.code === 'VIDEO') {
            item.link = localePath(`/academy/videotext/${item.id}`);
          }
          else {
            item.link = localePath(`/academy/${element.code}/${item.type}/${item.id}`);
          }
        });
      });
    }
    return res?.data || { carousel: [], sections: [] };
  }
);
</script>

<template>
  <main class="academy">
    <section class="s1">
      <div class="s1-content">
        <div class="w1200">
          <h1 class="banner-title">
            {{ t('academy.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('academy.desc') }}
          </p>
        </div>
      </div>
      <div class="s1-bg">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="eager"
          decoding="async"
          width="3840"
          height="932"
          src="https://jyweb.hdbtkj.com/web/macro/academy-1-bg.webp"
        />
      </div>
    </section>
    <section class="s2">
      <div class="s2-container w1200">
        <Swiper
          class="s2-swiper"
          :modules="[Autoplay]"
          :slides-per-view="1"
          :space-between="30"
          :autoplay="{ delay: 5000 }"
          @swiper="onSwiper"
          @slide-change-transition-end="onSlideChange"
        >
          <SwiperSlide
            v-for="(item, index) in dataList.carousel"
            :key="index"
          >
            <div class="s2-item">
              <NuxtImg
                :alt="t('alt.macro')"
                loading="lazy"
                decoding="async"
                width="1200"
                height="678"
                :src="item.coverUrl"
              />
              <div class="s2-right">
                <div class="s2-tag">
                  {{ t('academy.hotTitle') }}
                </div>
                <h3 class="s2-title clip-1">
                  {{ item.title }}
                </h3>
                <p class="s2-desc clip-2">
                  {{ item.summary }}
                </p>
                <div class="s2-bottom">
                  <div class="s2-date">
                    {{ dayjs(item.publishTs).format('YYYY-MM-DD HH:mm') }}
                  </div>
                  <NuxtLink
                    class="s2-link"
                    :to="classLink(item)"
                  >
                    {{ t('academy.read') }}<SvgIcon
                      name="right-arrow"
                      size="16rem"
                    />
                  </NuxtLink>
                </div>
                <div class="pagination-list">
                  <div
                    v-for="(_, n) in dataList.carousel"
                    :key="n"
                    class="pagination-item"
                    :class="{ active: currentIndex === n }"
                    @click="swiperInstance.slideTo(n)"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
    <section class="s3">
      <div class="s3-container w1200">
        <div class="s3-tags">
          <a
            v-for="(value, index) in dataList.sections"
            :key="value.code"
            class="s3-tag"
            :href="`#${value.code}`"
            :class="{ active: route.hash ? `#${value.code}` === route.hash : index === 0 }"
          >
            {{ value.name }}
          </a>
        </div>
        <div class="s3-content">
          <div
            v-for="value in dataList.sections"
            :id="value.code"
            :key="value.code"
            class="s3-ul"
          >
            <div class="s3-ul-top">
              <h3 class="s3-ul-title">
                {{ value.name }}
              </h3>
              <NuxtLink :to="moreLink(value)">
                {{ t('academy.look') }}<SvgIcon
                  name="right-arrow"
                  size="16rem"
                />
              </NuxtLink>
            </div>
            <div class="s3-list">
              <NuxtLink
                v-for="item in value.items"
                :key="item.id"
                class="s3-item"
                :to="item.link"
              >
                <template v-if="item.type === 'VIDEO'">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    :src="item.coverUrl"
                  />
                  <h4 class="s3-item-title clip-2">
                    {{ item.title }}
                  </h4>
                  <div class="s3-item-date">
                    {{ dayjs(item.publishTs).format('YYYY-MM-DD HH:mm') }}
                  </div>
                </template>
                <template v-else>
                  <NuxtImg
                    :alt="t('alt.macro')"
                    :src="item.coverUrl"
                  />
                  <h4 class="s3-item-title clip-1">
                    {{ item.title }}
                  </h4>
                  <p class="s3-item-desc clip-2">
                    {{ item.summary }}
                  </p>
                  <div class="s3-item-date">
                    {{ dayjs(item.publishTs).format('YYYY-MM-DD HH:mm') }}
                  </div>
                </template>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.academy {
  padding-top: 64rem;
  padding-bottom: 100rem;
  background: #f8f8f8;
  .s1 {
    position: relative;
    .s1-content {
      position: absolute;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      .s1-desc {
        width: 552rem;
        margin-top: 16rem;
        font-size: 24rem;
        color: #4f566b;
      }
    }
  }
  .s2 {
    margin-top: 50rem;
    .s2-container {
      position: relative;
      overflow: hidden;
      .s2-item {
        display: flex;
        border-radius: 20rem;
        gap: 30rem;
        background: #fff;
        overflow: hidden;
        img {
          width: 600rem;
          height: 340rem;
          flex-shrink: 0;
        }
        .s2-right {
          flex: 1;
          padding-block: 30rem;
          padding-right: 50rem;
          display: flex;
          flex-direction: column;
          .s2-tag {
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
            gap: 2rem;
            &::before {
              content: '';
              display: inline-block;
              width: 20rem;
              height: 20rem;
              background: url(https://jyweb.hdbtkj.com/web/macro/blue-star.webp);
              background-size: 100% 100%;
            }
          }
          .s2-title {
            margin-top: 24rem;
            font-size: 26rem;
            font-weight: 600;
            color: #040e2c;
          }
          .s2-desc {
            margin-top: 16rem;
            color: #4f566b;
            font-size: 16rem;
          }
          .s2-bottom {
            margin-top: auto;
            margin-bottom: 50rem;
            display: flex;
            justify-content: space-between;
            .s2-date {
              font-size: 16rem;
              color: #4f566b;
            }
            a {
              font-size: 16rem;
              color: #006cf6;
              display: flex;
              align-items: center;
              gap: 4rem;
              .iconfont {
                transform: translateY(1rem);
              }
            }
          }
        }
      }
      .pagination-list {
        position: absolute;
        bottom: 30rem;
        width: fit-content;
        left: 630rem;
        display: flex;
        gap: 10rem;
        .pagination-item {
          background-color: #4f566b;
          width: 8rem;
          height: 8rem;
          border-radius: 4rem;
          opacity: 0.7;
          cursor: pointer;
          &.active {
            width: 28rem;
            background-color: #00245e;
            opacity: 1;
          }
        }
      }
    }
  }
  .s3 {
    margin-top: 50rem;
    .s3-tags {
      display: flex;
      gap: 30rem;
      .s3-tag {
        padding: 8rem 24rem;
        background: #fff;
        box-shadow: 0px 0px 7px 0px rgba(201, 201, 201, 0.2);
        border-radius: 100rem;
        font-size: 20rem;
        color: #040e2c;
        &:hover {
          background: #00245e;
          color: #fff;
          box-shadow: none;
        }
        &.active {
          background: #00245e;
          color: #fff;
          box-shadow: none;
        }
      }
    }
    .s3-content {
      .s3-ul {
        margin-top: 50rem;
        .s3-ul-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .s3-ul-title {
            font-size: 32rem;
            color: #040e2c;
            font-weight: 600;

            display: flex;
            align-items: center;
            gap: 8rem;

            &::before {
              content: '';
              width: 4rem;
              height: 30rem;
              transform: translateY(3rem);
              border-radius: 2rem;
              background: #00245e;
            }
          }
          a {
            font-size: 16rem;
            color: #00245e;
            display: flex;
            align-items: center;
            gap: 4rem;
            .iconfont {
              transform: translateY(1rem);
            }
          }
        }
        .s3-list {
          margin-top: 32rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 36rem;
          .s3-item {
            box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.15);
            background-color: #fff;
            border-radius: 20rem;
            display: flex;
            flex-direction: column;
            img {
              border-radius: 20rem 20rem 0 0;
              height: 220rem;
            }
            .s3-item-title {
              padding: 16rem 24rem 0;
              font-size: 20rem;
              color: #040e2c;
              font-weight: 500;
              margin-bottom: 12rem;
            }
            .s3-item-desc {
              padding-inline: 24rem;
              height: 44rem;
              font-size: 16rem;
              line-height: 22rem;
              color: #4f566b;
              margin-bottom: 12rem;
            }
            .s3-item-date {
              padding-inline: 24rem;
              padding-bottom: 16rem;
              margin-top: auto;
              color: #999;
            }
          }
        }
      }
    }
  }
}
</style>

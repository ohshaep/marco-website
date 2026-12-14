<script lang="ts" setup>
import dayjs from 'dayjs';
import { getBroadcastApi, getBroadcastType, getVideoApi } from '@/api/web';

const { t, locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const typeId = computed(() => {
  const value = route.params.typeId;
  return Number(value) || 0;
});
const total = ref(20);
const page = ref(Number(route.query.page) || 1);
const pageSize = ref(Number(route.query.pageSize) || 6);
const { data: videoList } = await useAsyncData(
  `video-${locale.value}`,
  async () => {
    const res = await getBroadcastType();
    const rows = res.data || [];
    return rows;
  },
  {
    watch: [locale]
  }
);
if (!videoList.value.some(item => (item.id === typeId.value)) && typeId.value !== 0) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true
  });
}

const { data: dataList } = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    if (typeId.value === 0) {
      const res: any = await getVideoApi(3);
      const rows = res.data || [];
      return rows;
    }
    else {
      const params = {
        pageSize: pageSize.value,
        pageNum: page.value,
        typeId: typeId.value
      };
      const res: any = await getBroadcastApi(params);
      const newData = videoList.value.filter(item => (item.id === typeId.value));
      if (newData.length) {
        total.value = res?.total || 6;
        newData[0].videos = res?.rows || [];
        return newData;
      }
      else {
        return [];
      }
    }
  },
  {
    watch: [locale, typeId, page, pageSize]
  }
);

const box = ref();
const { initDrag } = useDragScroll();
onMounted(() => {
  initDrag(box.value);
});
</script>

<template>
  <main class="video">
    <section class="s1">
      <div class="s1-container w1200">
        <div class="s1-banner">
          <h1 class="banner-title">
            {{ t('videoPage.title') }}
          </h1>
          <p class="s1-desc">
            {{ t('videoPage.desc') }}
          </p>
        </div>
        <div
          ref="box"
          class="s1-tags"
        >
          <NuxtLink
            :to="localePath(`/academy/video`)"
            :class="{ active: typeId === 0 }"
          >
            {{ t('videoPage.all') }}
          </NuxtLink>
          <NuxtLink
            v-for="value in videoList"
            :key="value.id"
            :to="localePath(`/academy/video/${value.id}`)"
            :class="{ active: typeId === value.id }"
          >
            {{ value.typeDescription }}
          </NuxtLink>
        </div>
        <div class="s1-list">
          <div
            v-for="(item, index) in dataList"
            :key="index"
            class="s1-item"
          >
            <div class="s1-item-head">
              <div class="s1-item-text">
                <h3 class="s1-item-title">
                  {{ item.typeDescription }}
                </h3>
                <p class="s1-item-desc">
                  {{ t('videoPage.description') }}
                </p>
              </div>
              <NuxtLink
                v-if="typeId === 0"
                :to="localePath(`/academy/video/${item.typeId}`)"
              >
                {{ t('videoPage.viewMore') }}<SvgIcon
                  name="right-arrow"
                  size="16rem"
                />
              </NuxtLink>
            </div>
            <div class="s1-item-ul">
              <NuxtLink
                v-for="child in item.videos"
                :key="child.id"
                :to="localePath(`/academy/videotext/${child.id}`)"
                class="s1-item-li"
              >
                <div class="s1-item-video">
                  <NuxtImg
                    :alt="t('alt.macro')"
                    loading="lazy"
                    decoding="async"
                    :src="child.coverObjectKey"
                  />
                </div>
                <h4 class="s1-item-li-title clip-2">
                  {{ child.intro }}
                </h4>
                <p class="s1-item-li-date">
                  {{ dayjs(child.publishTs).format('YYYY-MM-DD HH:mm') }}
                </p>
              </NuxtLink>
            </div>
          </div>
        </div>
        <ClientOnly>
          <seo-pagination
            v-if="typeId !== 0"
            v-model:current-page="page"
            v-model:page-size="pageSize"
            :page-sizes="[6, 9, 12, 24, 48]"
            :total="total || 0"
            background
            layout="sizes, prev, pager, next"
          />
        </ClientOnly>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.video {
  background-color: #f8f8f8;
  padding-bottom: 100rem;
  .s1 {
    background: url('https://jyweb.hdbtkj.com/web/macro/video-1-bg.webp') no-repeat;
    background-size: 100% auto;
    text-align: center;
    .s1-banner {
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
      margin-top: 50rem;
      display: flex;
      gap: 30rem;
      overflow: auto;
      &::-webkit-scrollbar {
        display: none;
      }
      a {
        user-select: none;
        white-space: nowrap;
        padding: 8rem 24rem;
        background: #fff;
        box-shadow: 0px 0px 7px 0px rgba(201, 201, 201, 0.2);
        border-radius: 100rem;
        font-size: 20rem;
        color: #040e2c;
        &.active {
          background: #00245e;
          color: #fff;
          box-shadow: none;
        }
      }
    }

    .s1-list {
      margin-top: 50rem;
      display: flex;
      flex-direction: column;
      gap: 50rem;
      text-align: left;
      .s1-item {
        .s1-item-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          .s1-item-title {
            font-size: 32rem;
            line-height: 45rem;
            color: #040e2c;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8rem;
            &::before {
              content: '';
              display: inline-block;
              width: 4rem;
              height: 30rem;
              background-color: #00245e;
              border-radius: 2rem;
            }
          }
          .s1-item-desc {
            margin-top: 6rem;
            color: #4f566b;
            font-family: PingFang SC-Regular;
          }
          a {
            display: flex;
            align-items: center;
            gap: 4rem;
            color: #00245e;
            font-size: 16rem;
          }
        }
        .s1-item-ul {
          margin-top: 32rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 36rem;
          .s1-item-li {
            display: flex;
            flex-direction: column;
            .s1-item-video {
              height: 250rem;
              width: 100%;
              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 20rem;
              }
            }
            .s1-item-li-title {
              font-size: 20rem;
              font-weight: 500;
              color: #040e2c;
              margin-block: 12rem;
            }
            .s1-item-li-date {
              color: #4f566b;
              font-size: 12rem;
              margin-top: auto;
            }
          }
        }
      }
    }
  }
}
</style>

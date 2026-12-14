<script setup lang="ts">
import { getBroadcastType, getInvestmentClassify } from '@/api/web';
import { useRoutes } from '@/router-config';
import i18nConfig from '../../../../i18n/i18n.config';

defineOptions({
  name: 'FramePcHead'
});

const localePath = useLocalePath();
const { t, locale, setLocale } = useI18n();
const { routesList } = useRoutes();
const { generateQRCode } = useQRCode();
const { openRegister } = useRegister();
const isLanguage = ref(false);
const languageDrownRef = ref<HTMLElement | null>(null);
const activeNav = ref<string | null>(null);
const qrCode = reactive({
  ios: '',
  android: ''
});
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
// /**
//  * 完整的路由
//  */
const fullRouteList = computed<RouteItem[]>(() => {
  return routesList.value.map((item: RouteItem) => {
    if (item.name === 'academy') {
      const tempItem = JSON.parse(JSON.stringify(item));
      const tempArray = classifyData.value.map((ax) => {
        const children = ax.investmentClass.map((value) => {
          return {
            path: `/academy/${ax.code}/${value.code}`,
            name: value.code,
            meta: { title: value.name }
          };
        });
        return {
          path: `/academy/${ax.code}`,
          name: ax.code,
          meta: { title: ax.name },
          children
        };
      });
      tempItem.children[2].children = videoList.value.map((a) => {
        return {
          name: `video${a.typeDescription}`,
          path: `/academy/video/${a.id}`,
          meta: { title: a.typeDescription }
        };
      });
      tempItem.children.splice(1, 1, ...tempArray);
      return tempItem;
    }
    return item;
  });
});
/**
 * 点击页面其他位置关闭语言菜单
 */
function handleDocumentClick(event: MouseEvent) {
  const target = event.target as Node | null;

  if (!isLanguage.value || !target) {
    return;
  }

  if (languageDrownRef.value?.contains(target)) {
    return;
  }

  isLanguage.value = false;
}
function openNavigation(path: string) {
  activeNav.value = path;
}
function closeNavigation() {
  activeNav.value = null;
}
function toggleLanguage() {
  isLanguage.value = !isLanguage.value;
  closeNavigation();
}
const route = useRoute();
watch(() => route.fullPath, closeNavigation);
onMounted(() => {
  closeNavigation();
  document.addEventListener(
    'click',
    handleDocumentClick
  );
  generateQRCode(useRuntimeConfig().public.NUXT_PUBLIC_ANDROID_URL).then((value) => {
    qrCode.android = value;
  });
  generateQRCode(useRuntimeConfig().public.NUXT_PUBLIC_IOS_URL).then((value) => {
    qrCode.ios = value;
  });
});
onUnmounted(() => {
  document.removeEventListener(
    'click',
    handleDocumentClick
  );
});
const lanTitle = computed(() => {
  const item = i18nConfig.locales.find(item => (item.code === locale.value));
  return item.name || '简体中文';
});
</script>

<template>
  <header class="w-full">
    <div class="header-container">
      <h1 class="logo">
        <a href="/">
          <NuxtImg
            :alt="t('alt.macro')"
            loading="eager"
            decoding="async"
            width="256"
            height="48"
            src="https://jyweb.hdbtkj.com/web/macro/logo.webp"
          />
        </a>
      </h1>
      <div class="nav-list">
        <div
          v-for="value in fullRouteList"
          :key="value.meta.title"
          class="nav-item"
          :class="{ 'is-open': activeNav === value.path }"
          @mouseenter="openNavigation(value.path)"
          @mouseleave="closeNavigation"
        >
          <NuxtLink
            :to="localePath(value.path)"
            class="nav-item-title"
            @click="closeNavigation"
          >
            {{ value.meta.title }}
            <SvgIcon
              v-if="value.children.length"
              name="header-arrow"
              size="6rem 4rem"
            />
          </NuxtLink>
          <div
            v-if="value.children.length"
            class="nav-item-list"
          >
            <div
              v-for="item in value.children"
              :key="item.meta.title"
              class="nav-item-ul"
            >
              <div class="nav-item-title">
                {{ item.meta.title }}
              </div>
              <NuxtLink
                v-for="children in item.children"
                :key="children.meta.title"
                :to="localePath(children.path)"
                class="nav-item-li"
                @click="closeNavigation"
              >
                {{ children.meta.title }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
      <div class="header-right">
        <div
          class="header-right-btn"
          @click="openRegister"
        >
          {{ t('navbar.register') }}
        </div>
        <div class="language">
          <div
            class="language-content"
            @click.stop="toggleLanguage"
          >
            <SvgIcon
              name="language"
              size="30rem"
              :style="{ color: isLanguage ? '#006cf6' : '#fff' }"
            />
            {{ lanTitle }}
            <SvgIcon
              name="header-arrow"
              size="6rem 4rem"
            />
          </div>
          <div
            v-show="isLanguage"
            ref="languageDrownRef"
            class="language-drown"
          >
            <div
              v-for="item in i18nConfig.locales"
              :key="item.code"
              class="language-drown-item"
              :class="{ active: locale === item.code }"
              @click="(setLocale(item.code), (isLanguage = false))"
            >
              <span>{{ item.name }}</span>
              <SvgIcon
                name="tick"
                size="24rem"
                style="color: #00245E;"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
header {
  position: fixed;
  top: 0rem;
  z-index: 99;
  color: #fff;
  background: #09162e;
  transition:
    height,
    border-radius 0.3s ease-in-out;

  .header-container {
    padding-inline: 94rem 60rem;
    display: flex;
    gap: 70rem;
    align-items: center;
    height: 64rem;
    .logo {
      width: 128rem;
    }
    .nav-list {
      display: flex;
      align-items: center;
      gap: 36rem;
      align-self: stretch;
      .nav-item {
        position: relative;
        align-self: stretch;
        display: flex;
        align-items: center;
        cursor: pointer;
        &.is-open {
          .nav-item-list {
            display: flex;
          }
        }
        .nav-item-title {
          font-size: 14rem;
          line-height: 20rem;
          font-weight: 500;
          &:hover {
            color: #006cf6;
          }
        }
        .nav-item-list {
          display: none;
          gap: 50rem;
          position: absolute;
          top: 90%;
          left: 0;
          border-radius: 16rem;
          padding: 18rem 30rem;
          padding-right: 100rem;
          background: rgba(9, 22, 46, 0.7);
          &::before {
            content: '';
            position: absolute;
            inset: 0; /* 贴满整个盒子 */
            border-radius: 16rem; /* 必须和父级一致 */
            padding: 1rem; /* 边框厚度 */
            background: linear-gradient(134deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.6));
            /* 使用 mask 挖空内部，只留边框 */
            -webkit-mask:
              linear-gradient(#fff 0 0) content-box,
              linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none; /* 防止挡住盒子的点击事件 */
          }

          .nav-item-ul {
            display: flex;
            flex-direction: column;
            gap: 16rem;
            white-space: nowrap;
            .nav-item-title {
              color: #fff;
              font-weight: 500;
              position: relative;
              font-size: 16rem;
              &::before {
                content: '';
                position: absolute;
                width: 3rem;
                height: 14rem;
                left: -9rem;
                top: 3.5rem;
                background-color: #006cf6;
                border-radius: 2rem;
              }
            }
            .nav-item-li {
              display: block;
              font-size: 14rem;
              line-height: 20rem;
              color: #fff;
              font-weight: 400;
              cursor: pointer;
              &:hover {
                -webkit-text-stroke: 0.4rem currentColor;
              }
            }
          }
        }
      }
    }
    .header-right {
      align-self: stretch;
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 32rem;

      .header-right-down {
        height: 100%;
        position: relative;
        display: flex;
        align-items: center;
        &:hover {
          .iconfont {
            color: #006cf6 !important;
          }
          .header-qrCode {
            display: flex;
          }
        }
        .header-qrCode {
          display: none;
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          gap: 19rem;
          padding: 18rem;
          border-radius: 8rem;
          background: rgba(9, 22, 46, 0.7);
          &::before {
            content: '';
            position: absolute;
            inset: 0; /* 贴满整个盒子 */
            border-radius: 8rem; /* 必须和父级一致 */
            padding: 1rem; /* 边框厚度 */
            background: linear-gradient(134deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.6));
            /* 使用 mask 挖空内部，只留边框 */
            -webkit-mask:
              linear-gradient(#fff 0 0) content-box,
              linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none; /* 防止挡住盒子的点击事件 */
          }
          .qrCode-item {
            width: 50rem;
            flex-shrink: 0;
            div {
              margin-top: 6rem;
              color: #fff;
              font-size: 12rem;
              text-align: center;
            }
          }
        }
      }
      .header-right-btn {
        background: #00245e;
        border-radius: 8rem;
        padding: 7rem 32rem;
        font-size: 16rem;
        font-weight: 500;
        cursor: pointer;
        &:hover {
          background: #006cf6;
        }
      }
    }
  }
  .language {
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    .language-content {
      display: flex;
      align-items: center;
      gap: 4rem;
      cursor: pointer;
      font-size: 14rem;
      font-weight: 500;
      &:hover {
        .iconfont {
          &:first-child {
            color: #006cf6 !important;
          }
        }
      }
    }

    .language-drown {
      position: absolute;
      width: 204rem;
      top: 100%;
      right: 0;
      padding: 24rem 0;
      border-radius: 16rem;
      background: #fff;
      background: rgba(9, 22, 46, 0.7);
      &::before {
        content: '';
        position: absolute;
        inset: 0; /* 贴满整个盒子 */
        border-radius: 16rem; /* 必须和父级一致 */
        padding: 1rem; /* 边框厚度 */
        background: linear-gradient(134deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.6));
        /* 使用 mask 挖空内部，只留边框 */
        -webkit-mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none; /* 防止挡住盒子的点击事件 */
      }
      .language-drown-item {
        display: flex;
        gap: 16rem;
        align-items: center;
        justify-content: space-between;
        padding: 15rem 24rem;
        span {
          flex-shrink: 0;
          color: #fff;
          font-size: 16rem;
          font-weight: 400;
          line-height: 22rem;
        }
        .iconfont {
          display: none;
        }
        &:hover {
          background: #fff;
          cursor: pointer;
          span {
            color: #00245e;
          }
        }
        &.active {
          background: #fff;
          span {
            color: #00245e;
          }
          .iconfont {
            display: initial;
          }
        }
      }
    }
  }
}
</style>

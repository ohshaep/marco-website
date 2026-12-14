<script setup lang="ts">
import { getBroadcastType, getTradeClassify } from '@/api/web';
import { useRoutes } from '@/router-config';
import i18nConfig from '../../../../i18n/i18n.config';

defineOptions({
  name: 'FrameMobileHead'
});

const { routesList } = useRoutes();

const localePath = useLocalePath();
const { t, locale, setLocale } = useI18n();
const route = useRoute();

const isShow = ref(false);
const isLanguage = ref(false);

// 重要：不要默认打开第 1 个 collapse
const activeName = ref('');

const { data: classifyData } = await useAsyncData(
  `academy-${locale.value}-aa`,
  async () => {
    const res = await getTradeClassify();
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
 * ========================================
 * 没有子菜单
 * ========================================
 */
function toNavLink(item: RouteItem) {
  if (item.children && item.children.length > 0) {
    return;
  }

  if (!item.path) {
    return;
  }

  navigateTo(localePath(item.path));

  isShow.value = false;
  activeName.value = '';
}

/**
 * ========================================
 * 子菜单跳转
 * ========================================
 */
function toLink(item: RouteItem) {
  if (!item.path) {
    return '';
  }
  if (item.meta?.isExternal) {
    return item.path;
  }
  else {
    return localePath(item.path);
  }
}

/**
 * ========================================
 * 判断有没有三级菜单
 * ========================================
 */
function hasChildren(item: RouteItem) {
  if (!item.children || item.children.length === 0) {
    return false;
  }

  return item.children.some(
    child => child.children && child.children.length > 0
  );
}

const { openRegister } = useRegister();

/**
 * ========================================
 * 路由变化
 * ========================================
 */
watch(
  () => route.path,
  () => {
    isShow.value = false;
    activeName.value = '';
  }
);

async function changeLanguage(lang: 'cn' | 'zh' | 'en') {
  if (locale.value === lang) {
    isLanguage.value = false;
    return;
  }

  isLanguage.value = false;
  isShow.value = false;
  activeName.value = '';
  await setLocale(lang);
}

const qrCode = ref({
  android: '',
  ios: ''
});
const { generateQRCode } = useQRCode();
const config = useRuntimeConfig();
onMounted(async () => {
  qrCode.value.android = await generateQRCode(config.public.NUXT_PUBLIC_ANDROID_URL);
  qrCode.value.ios = await generateQRCode(config.public.NUXT_PUBLIC_IOS_URL);
});
</script>

<template>
  <header class="w-full">
    <div class="header-container">
      <a
        class="header-logo"
        href="/"
      >
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-logo.webp"
        />
      </a>

      <div class="header-pendant">
        <SvgIcon
          name="user"
          size="20rem"
          @click="openRegister"
        />
        <SvgIcon
          v-if="!isShow"
          name="list"
          size="20rem"
          @click="isShow = true, isLanguage = false"
        />
        <SvgIcon
          v-else
          name="h5-list"
          size="20rem"
          @click="isShow = false"
        />

        <SvgIcon
          name="language"
          size="20rem"
          :style="{
            color: isLanguage ? '#006cf6' : '#fff',
          }"
          @click="isShow = false, isLanguage = !isLanguage"
        />
      </div>
    </div>

    <Transition name="slide-down">
      <div
        v-if="isShow"
        class="menus"
      >
        <el-collapse v-model="activeName">
          <el-collapse-item
            v-for="(item, index) in fullRouteList"
            :key="item.name || item.path || index"
            :title="item.meta.title"
            :name="String(index)"
            :class="{
              'no-children': !hasChildren(item),
            }"
            @click="toNavLink(item)"
          >
            <div
              v-for="(children, n) in item.children"
              :key="children.name || children.path || n"
              class="footer-nav-item"
            >
              <h3 class="footer-nav-item-title">
                {{ children.meta.title }}
              </h3>

              <nuxt-link
                v-for="(third, i) in children.children"
                :key="third.name || third.path || i"
                class="footer-nav-item-text"
                :to="toLink(third)"
              >
                {{ third.meta.title }}
              </nuxt-link>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </Transition>

    <Transition name="slide-down">
      <div
        v-show="isLanguage"
        class="language-drown"
      >
        <div
          v-for="item in i18nConfig.locales"
          :key="item.code"
          class="language-drown-item"
          :class="{ active: locale === item.code }"
          @click="changeLanguage(item.code)"
        >
          <span class="text-[16rem]">
            {{ item.name }}
          </span>
          <SvgIcon
            name="tick"
            size="20rem"
          />
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped lang="scss" src="../../../assets/css/mobile/head.scss" />

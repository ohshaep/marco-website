<script setup lang="ts">
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import zhTw from 'element-plus/es/locale/lang/zh-tw';
import elementEn from '../i18n/element/en';
import languageList from '../i18n/i18n.config';

const { isMobile } = useDevice();
const route = useRoute();
const { locale, t } = useI18n();
const localePath = useLocalePath();

// 这里实现动态的主题色和Title以及Favicon
// ✅ 使用 computed 动态计算 title
const pageTitle = computed(() => 'macro官网');
const config = useRuntimeConfig();
const locales = languageList.locales.filter(item => typeof item !== 'string');
const langList = locales.reduce<Record<string, string>>((result, item) => {
  result[item.code] = item.language || 'zh-CN';
  return result;
}, {});
const htmlLang = computed(() => {
  return langList[locale.value] || 'zh-CN';
});
const hreflangLinks = computed(() => {
  return locales.map(item => ({
    rel: 'alternate' as const,
    hreflang: item.language || item.code,
    href: `${config.public.NUXT_PUBLIC_SITE_URL}${localePath(route.path, item.code)}`
  }));
});
useHead(() => ({
  title: pageTitle.value,
  htmlAttrs: {
    lang: htmlLang.value
  },
  meta: [
    {
      property: 'og:image',
      content: '/favicon.png'
    },
    {
      property: 'og:type',
      content: 'website'
    }
  ],

  link: [
    {
      rel: 'icon' as const,
      type: 'image/x-icon',
      href: '/favicon.png'
    },
    {
      rel: 'canonical' as const,
      href: `${config.public.NUXT_PUBLIC_SITE_URL}${route.fullPath}`
    },
    ...hreflangLinks.value,
    ...(isMobile
      ? [{ rel: 'stylesheet' as const, href: '/css/mobile/main.css' }]
      : [{ rel: 'stylesheet' as const, href: '/css/pc/main.css' }])
  ]
}));

const elementLocale = computed(() => {
  if (locale.value === 'zh-CN') {
    return zhCn;
  }
  else if (locale.value === 'zh-TW') {
    return zhTw;
  }
  else {
    return elementEn;
  }
});
const { isLoading } = useLoadingIndicator({
  throttle: 100,
  duration: 2000
});
</script>

<template>
  <Transition name="loading">
    <LoadingOverlay
      v-if="isLoading"
      class="page-loading"
    />
  </Transition>
  <ElConfigProvider
    :locale="elementLocale"
    :message="{ offset: 100 }"
  >
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </ElConfigProvider>
</template>

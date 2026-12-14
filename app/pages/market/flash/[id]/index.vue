<script setup lang="ts">
import { getMarkerViewpoint } from '@/api/web';

const { isMobile } = useDevice();
const { t } = useI18n();

const navList = reactive([
  {
    title: `${t('router.home')}/`,
    path: '/'
  },
  {
    title: `${t('router.flash-a')}/`,
    path: '/market/flash'
  },
  {
    title: t('breadcrumbs.mainText'),
    path: '#'
  }
]);
interface Keywords {
  title: string;
  description: string;
  keywords: string;
}
// 接收子组件传递的关键词
const keywords = ref({
  title: 'marco',
  description: '',
  keywords: ''
});

useSeoMeta({
  title: () => keywords.value.title,
  description: () => keywords.value.description,
  keywords: () => keywords.value.keywords
});

// 处理子组件传递来的数据
function handleKeywords(data: Keywords) {
  keywords.value = data;
}
</script>

<template>
  <LazyMobileDetail
    v-if="isMobile"
    :nav-list="navList"
    :show-switch="true"
    :api="getMarkerViewpoint"
    @update:keywords="handleKeywords"
  />
  <LazyPcDetail
    v-else
    :nav-list="navList"
    :show-switch="true"
    :api="getMarkerViewpoint"
    @update:keywords="handleKeywords"
  />
</template>

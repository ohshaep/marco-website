<script setup lang="ts">
import { getInvestmentClassify, getNewsDetails } from '@/api/web';

const { isMobile } = useDevice();
const { t, locale } = useI18n();
const route = useRoute();
const code = route.params.code;
const category = route.params.category;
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
const name = ref('');
classifyData.value.forEach((element) => {
  if (element.code === code) {
    name.value = element.name;
  }
});
const navList = reactive([
  {
    title: `${t('router.home')}/`,
    path: '/'
  },
  {
    title: `${name.value}/`,
    path: `/academy/${code}/${category}`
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
    :api="getNewsDetails"
    @update:keywords="handleKeywords"
  />
  <LazyPcDetail
    v-else
    :nav-list="navList"
    :show-switch="true"
    :api="getNewsDetails"
    @update:keywords="handleKeywords"
  />
</template>

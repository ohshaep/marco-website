<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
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
  <LazyMobileVideoText
    v-if="isMobile"
    @update:keywords="handleKeywords"
  />
  <LazyPcVideoText
    v-else
    @update:keywords="handleKeywords"
  />
</template>

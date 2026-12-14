<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileAnalyze v-if="isMobile" />
  <LazyPcAnalyze v-else />
</template>

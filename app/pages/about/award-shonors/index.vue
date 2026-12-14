<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileAwardShonors v-if="isMobile" />
  <LazyPcAwardShonors v-else />
</template>

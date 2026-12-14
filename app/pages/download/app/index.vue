<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileApp v-if="isMobile" />
  <LazyPcApp v-else />
</template>

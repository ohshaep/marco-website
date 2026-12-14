<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileContact v-if="isMobile" />
  <LazyPcContact v-else />
</template>

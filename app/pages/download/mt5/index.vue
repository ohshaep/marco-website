<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileMt5 v-if="isMobile" />
  <LazyPcMt5 v-else />
</template>

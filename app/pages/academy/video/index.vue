<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileVideo v-if="isMobile" />
  <LazyPcVideo v-else />
</template>

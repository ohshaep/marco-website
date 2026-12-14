<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileHome v-if="isMobile" />
  <LazyPcHome v-else />
</template>

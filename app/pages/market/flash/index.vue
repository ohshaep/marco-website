<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileFlash v-if="isMobile" />
  <LazyPcFlash v-else />
</template>

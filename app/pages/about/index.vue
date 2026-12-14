<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileAbout v-if="isMobile" />
  <LazyPcAbout v-else />
</template>

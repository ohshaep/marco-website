<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileHelp v-if="isMobile" />
  <LazyPcHelp v-else />
</template>

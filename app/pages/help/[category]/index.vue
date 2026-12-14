<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileHelpAccount v-if="isMobile" />
  <LazyPcHelpAccount v-else />
</template>

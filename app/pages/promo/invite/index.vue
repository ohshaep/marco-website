<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileInvite v-if="isMobile" />
  <LazyPcInvite v-else />
</template>

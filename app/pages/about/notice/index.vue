<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileNotice v-if="isMobile" />
  <LazyPcNotice v-else />
</template>

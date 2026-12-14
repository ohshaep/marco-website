<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileAntiFraud v-if="isMobile" />
  <LazyPcAntiFraud v-else />
</template>

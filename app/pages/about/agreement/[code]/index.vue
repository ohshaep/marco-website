<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileAgreement v-if="isMobile" />
  <LazyPcAgreement v-else />
</template>

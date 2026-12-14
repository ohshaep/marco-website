<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileAcademy v-if="isMobile" />
  <LazyPcAcademy v-else />
</template>

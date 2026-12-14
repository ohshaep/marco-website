<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileCalendar v-if="isMobile" />
  <LazyPcCalendar v-else />
</template>

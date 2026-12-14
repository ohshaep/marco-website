<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <LazyMobileClassroom v-if="isMobile" />
  <LazyPcClassroom v-else />
</template>

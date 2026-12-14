<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <div>
    <LazyMobileNews v-if="isMobile" />
    <LazyPcNews v-else />
  </div>
</template>

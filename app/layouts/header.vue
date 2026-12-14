<script lang="ts" setup>
const { isMobile } = useDevice();
</script>

<template>
  <div
    v-if="isMobile"
    class="mobile-layout"
  >
    <FrameMobileHead />
    <main class="h5-container">
      <slot />
    </main>
  </div>
  <div
    v-else
    class="default-layout"
  >
    <FramePcHead />
    <main class="pc-container">
      <slot />
    </main>
  </div>
</template>

<style></style>

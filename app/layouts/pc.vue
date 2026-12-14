<script setup lang="ts"></script>

<template>
  <div class="default-layout">
    <FramePcHead />
    <main class="pc-container">
      <slot />
    </main>
    <FramePcCustomerService />
    <FramePcFoot />
  </div>
</template>

<style scoped></style>

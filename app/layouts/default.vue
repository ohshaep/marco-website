<script lang="ts" setup>
const { isMobile } = useDevice();
const { visible } = useRegister();

const registerRef = ref();

function handleRegister(data: RegisterPayload) {
  // 注册成功后展示成功弹窗
  registerRef.value?.showSuccess();
}
</script>

<template>
  <template v-if="isMobile">
    <FrameMobileHead />
    <slot />
    <LazyFrameMobileFoot />
  </template>

  <template v-else>
    <FramePcHead />
    <slot />
    <LazyFramePcCustomerService />
    <LazyFramePcFoot />
  </template>
  <Register
    ref="registerRef"
    v-model="visible"
    @submit="handleRegister"
  />
  <Cookie />
</template>

<style></style>

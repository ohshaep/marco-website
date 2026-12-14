<script setup>
const { isMobile } = useDevice();
const { t } = useI18n();
</script>

<template>
  <div
    v-if="isMobile"
    class="h5-loading"
  >
    <div class="loading-bg">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="eager"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/h5-loading-bg.webp"
      />
    </div>
    <div class="loading-img">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="eager"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/logo.webp"
      />
    </div>
    <div class="loading-process">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="eager"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/process.gif"
      />
    </div>
    <div class="loading-desc">
      LOADING
    </div>
  </div>
  <div
    v-else
    class="loading"
  >
    <div class="loading-bg">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="eager"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/loading-bg.webp"
      />
    </div>
    <div class="loading-img">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="eager"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/logo.webp"
      />
    </div>
    <div class="loading-process">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="eager"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/process.gif"
      />
    </div>
    <div class="loading-desc">
      LOADING
    </div>
  </div>
</template>

<style scoped lang="scss">
.loading {
  position: fixed;
  z-index: 89;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background: #000f28;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 100rem;
  padding-top: 380rem;
  .loading-bg {
    position: absolute;
    width: 826rem;
    top: 90rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: -2;
  }
  .loading-img {
    width: 384rem;
  }
  .loading-process {
    width: 638rem;
    position: absolute;
    transform: translateY(-33%);
    z-index: -1;
  }
  .loading-desc {
    font-size: 20rem;
    font-weight: 500;
    color: #597295;
    letter-spacing: 7rem;
  }
}
.h5-loading {
  position: fixed;
  z-index: 89;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background: #000f28;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 100rem;
  padding-top: 280rem;
  .loading-bg {
    position: absolute;
    width: 375rem;
    top: 148rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: -2;
  }
  .loading-img {
    width: 224rem;
  }
  .loading-process {
    width: 375rem;
    position: absolute;
    transform: translateY(-33%);
    z-index: -1;
  }
  .loading-desc {
    font-size: 14rem;
    font-weight: 500;
    color: #597295;
    letter-spacing: 5rem;
  }
}
</style>

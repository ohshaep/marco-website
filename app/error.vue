<script setup lang="ts">
definePageMeta({
  layout: 'header'
});
const { t } = useI18n();
const localePath = useLocalePath();
const { toService } = useToLink();
const event = useRequestEvent();
// 在浏览器中，event 是 undefined，调用会被安全忽略
if (event) {
  setResponseStatus(event, 404, 'Page Not Found');
}
function toPrevious() {
  window.history.back();
}
</script>

<template>
  <div class="error">
    <div class="error-img">
      <NuxtImg
        :alt="t('alt.macro')"
        loading="lazy"
        decoding="async"
        src="https://jyweb.hdbtkj.com/web/macro/error.webp"
      />
    </div>
    <div class="error-text">
      <h4 class="error-title">
        404
      </h4>
      <p class="error-desc">
        抱歉，您访问的页面地址有误，或 者该页面不存在。
      </p>
      <NuxtLink
        :to="localePath('/')"
        class="error-btn"
      >
        重新访问
      </NuxtLink>
    </div>
    <div
      class="error-server"
      @click="toService"
    >
      联系我们
    </div>
  </div>
</template>

<style scoped lang="scss">
.error {
  position: relative;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: calc(100vw / 1920 * 67);
  background: #fff;
  .error-img {
    width: calc(100vw / 1920 * 278);
  }
  .error-text {
    width: calc(100vw / 1920 * 420);
    .error-title {
      font-size: calc(100vw / 1920 * 66);
      font-weight: 500;
      line-height: 1;
      color: #00245e;
    }
    .error-desc {
      margin-top: calc(100vw / 1920 * 20);
      color: #4f566b;
      font-size: calc(100vw / 1920 * 28);
      font-weight: 400;
    }
    .error-btn {
      width: fit-content;
      display: block;
      margin-top: calc(100vw / 1920 * 22);
      padding: calc(100vw / 1920 * 10) calc(100vw / 1920 * 25);
      border-radius: calc(100vw / 1920 * 8);
      background: #00245e;
      font-size: calc(100vw / 1920 * 16);
    }
  }
  .error-server {
    position: absolute;
    bottom: calc(100vw / 1920 * 40);
    left: 50%;
    transform: translateX(-50%);
    color: #4f566b;
    font-size: calc(100vw / 1920 * 24);
    font-family: PingFang SC-Regular;
    cursor: pointer;
    &:hover {
      text-decoration: underline;
      text-underline-offset: calc(100vw / 1920 * 4);
    }
  }
  @media (max-width: 768px) {
    gap: 32px;
    padding-top: 110px;
    flex-direction: column;
    align-items: center;
    .error-img {
      width: 156px;
    }
    .error-text {
      width: 256px;
      padding-inline: 16px;
      text-align: center;
      .error-title {
        font-size: 50px;
        line-height: 1;
      }
      .error-desc {
        margin-top: 22px;
        font-size: 16px;
      }
      .error-btn {
        margin-top: 22px;
        font-size: 14px;
        padding: 10px 32px;
        margin-inline: auto;
      }
    }
    .error-server {
      font-size: 16px;
      bottom: 70px;
    }
  }
}
</style>

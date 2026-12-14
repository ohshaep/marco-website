<script lang="ts" setup>
const config = useRuntimeConfig();
const { toService } = useToLink();
const qrCode = ref({
  android: '',
  ios: ''
});
const { generateQRCode } = useQRCode();
onMounted(async () => {
  qrCode.value.android = await generateQRCode(config.public.NUXT_PUBLIC_ANDROID_URL);
  qrCode.value.ios = await generateQRCode(config.public.NUXT_PUBLIC_IOS_URL);
});
// 点击返回顶部
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
// useHead({
//   script: [
//     {
//       src: 'https://plugin-code.salesmartly.com/js/project_820114_850170_1788329012.js',
//       id: 'ss_chat',
//       defer: true,
//       // 可选：在脚本加载完成后的回调
//       onload: () => {
//         window.__ssc.setting = { hideIcon: true };
//       }
//     }
//   ]
// });
onMounted(() => {
  // window.__ssc.setting = { hideIcon: true };
  // setTimeout(() => {
  //   window.__ssc.setting = { hideIcon: true };
  // }, 10000);
});
function showService() {
  window.ssq.push('chatOpen');
}
</script>

<template>
  <div class="service">
    <div class="service-list">
      <!-- <div
        class="service-item"
        @click="showService"
      >
        <SvgIcon
          name="service"
          size="48rem"
        />
        <div
          class="service-item-tips"
        >
          如有任何问题，欢迎随时联系我
        </div>
      </div> -->
      <!-- <div class="service-item">
        <SvgIcon
          name="apple"
          size="48rem"
        />
        <div class="service-item-tips">
          <NuxtImg :alt="t('alt.macro')" loading="lazy" decoding="async" :src="qrCode.ios" />
        </div>
      </div>
      <div class="service-item">
        <SvgIcon
          name="android"
          size="48rem"
        />
        <div class="service-item-tips">
          <NuxtImg :alt="t('alt.macro')" loading="lazy" decoding="async" :src="qrCode.android" />
        </div>
      </div> -->
      <div
        class="service-item"
        @click="scrollToTop"
      >
        <SvgIcon
          name="upload"
          size="48rem"
        />
        <!-- <div class="service-item-tips" /> -->
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.service {
  position: fixed;
  right: 40rem;
  bottom: 10%;
  z-index: 88;
  cursor: pointer;
  .service-list {
    .service-item {
      position: relative;
      margin-bottom: 20rem;
      color: #00245e;
      &:hover {
        color: #006cf6;
        .service-item-tips {
          display: unset;
        }
      }
      .service-item-tips {
        display: none;
        position: absolute;
        padding: 13rem 16rem;
        top: 50%;
        right: 58rem;
        background-color: #fff;
        font-size: 14rem;
        color: #5e534d;
        border-radius: 8rem;
        white-space: nowrap;
        transform: translateY(-50%);

        img {
          width: 60rem;
          max-width: unset;
        }
        &::after {
          content: '';
          position: absolute;
          left: 100%;
          top: 50%;
          transform: translateY(-50%);
          border-top: 6rem solid transparent;
          border-bottom: 6rem solid transparent;
          border-left: 6rem solid #fff;
        }
      }
    }
  }
}
</style>

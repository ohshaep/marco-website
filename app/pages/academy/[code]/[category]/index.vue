<script setup lang="ts">
const { isMobile } = useDevice();
const { t } = useI18n();
const route = useRoute();
const code = route.params.code;
const bannerData = reactive({
  title: t('academy.bannerTitle'),
  desc: t('academy.bannerDesc'),
  backImg: 'https://jyweb.hdbtkj.com/web/macro/guide-bg-1.webp'
});
if (isMobile) {
  if (code === 'TS') {
    bannerData.title = t('academy.bannerTitle1');
    bannerData.desc = t('academy.bannerDesc1');
    bannerData.backImg = 'https://jyweb.hdbtkj.com/web/macro/h5-guide-bg-2.webp';
  }
  else if (code === 'UG') {
    bannerData.title = t('academy.bannerTitle2');
    bannerData.desc = t('academy.bannerDesc2');
    bannerData.backImg = 'https://jyweb.hdbtkj.com/web/macro/h5-guide-bg-3.webp';
  }
  else {
    bannerData.title = t('academy.bannerTitle');
    bannerData.desc = t('academy.bannerDesc');
    bannerData.backImg = 'https://jyweb.hdbtkj.com/web/macro/h5-guide-bg-1.webp';
  }
}
else {
  if (code === 'TS') {
    bannerData.title = t('academy.bannerTitle1');
    bannerData.desc = t('academy.bannerDesc1');
    bannerData.backImg = 'https://jyweb.hdbtkj.com/web/macro/guide-bg-2.webp';
  }
  else if (code === 'UG') {
    bannerData.title = t('academy.bannerTitle2');
    bannerData.desc = t('academy.bannerDesc2');
    bannerData.backImg = 'https://jyweb.hdbtkj.com/web/macro/guide-bg-3.webp';
  }
}
</script>

<template>
  <LazyMobileGuide
    v-if="isMobile"
    :banner-data="bannerData"
  />
  <LazyPcGuide
    v-else
    :banner-data="bannerData"
  />
</template>

import { defineStore } from 'pinia';
import { getLandingPage } from '~/api/web';

type LandingPage = string;
export const useMyUseLandingPageStore = defineStore('landingPage', () => {
  const landingPage = ref<LandingPage[]>();
  async function openPage(type: number) {
    if (!landingPage.value) {
      const res: any = await getLandingPage();
      if (!res.data)
        return;
      landingPage.value = [
        res.data.CHALLENGE_ACTIVITY, // 模拟挑战活动
        res.data.SIM_COMPETITION, // 闯关
        res.data.SCRATCH_CARD // 卡片
      ];
    }
    if (!landingPage.value[type]) {
      ElMessage.warning('Null');
      return;
    }
    window.open(landingPage.value[type], '_blank');
  }
  return {
    openPage
  };
});

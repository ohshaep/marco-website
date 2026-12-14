import type SwiperClass from 'swiper';

import '@element-plus/nuxt';
// types/nuxt.d.ts
declare module 'nuxt/schema' {
  interface NuxtConfig {
    device?: {
      refreshOnResize?: boolean;
      defaultUserAgent?: string;
    };
  }
}

declare module '#app' {
  interface NuxtApp {
    $device: {
      isMobile: boolean;
      isMobileOrTablet: boolean;
      isTablet: boolean;
      isDesktop: boolean;
      isIos: boolean;
      isAndroid: boolean;
      isDesktopOrTablet: boolean;
      isSafari: boolean;
      isFirefox: boolean;
      isEdge: boolean;
      isChrome: boolean;
      isSamsung: boolean;
      isCrawler: boolean;
    };
  }
}

declare module '@nuxt/schema' {
  interface NuxtConfig {
    // 这里的类型可以根据实际情况调整，或者直接用 any
    elementPlus?: any;
  }
}

declare module 'nuxt/schema' {
  interface NuxtConfig {
    elementPlus?: {
      icon?: string;
      importStyle?: 'css' | 'scss';
      installMethods?: string[];
      defaultLocale?: string;
    };
  }
}

declare global {
  // 定义Swiper事件处理函数的类型
  type SwiperProgressHandler = (swiper: SwiperClass, progress: number) => void;
  type SwiperTransitionHandler = (swiper: SwiperClass, transition: number) => void;
  type SwiperInitHandler = (swiper: SwiperClass) => void;

  // 扩展Vue组件的emits类型，使其包含Swiper事件
  interface ComponentCustomProperties {
    onProgress?: SwiperProgressHandler;
    onSetTransition?: SwiperTransitionHandler;
    onSwiper?: SwiperInitHandler;
  }
}

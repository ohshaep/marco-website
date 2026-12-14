import type { NuxtI18nOptions } from '@nuxtjs/i18n';

const i18nConfig: NuxtI18nOptions = {
  langDir: 'locales/',
  detectBrowserLanguage: false,
  defaultLocale: 'zh-CN',
  strategy: 'prefix_except_default',
  locales: [
    {
      code: 'zh-CN',
      language: 'zh-CN',
      name: '简体中文',
      file: 'zh-CN.json'
    },
    {
      code: 'zh-TW',
      language: 'zh-TW',
      name: '繁體中文',
      file: 'zh-TW.json'
    },
    {
      code: 'en-US',
      language: 'en-US',
      name: 'English',
      file: 'en-US.json'
    },
    {
      code: 'vi-VN',
      language: 'vi-VN',
      name: 'Việt Nam',
      file: 'vi-VN.json'
    }
  ]
};

export default i18nConfig;

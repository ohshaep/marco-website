import i18nConfig from './i18n/i18n.config';

export default defineNuxtConfig({
  compatibilityDate: '2026-11-11',
  devtools: {
    enabled: true,
    timeline: {
      enabled: true
    }
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  runtimeConfig: {
    // 仅将项目实际使用的公开配置暴露给客户端。
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api',
      NUXT_PUBLIC_SITE_URL: process.env.NUXT_PUBLIC_SITE_URL || '',
      NUXT_PUBLIC_USER_BASE_URL: process.env.NUXT_PUBLIC_USER_BASE_URL || '',
      NUXT_PUBLIC_BASE_SERVICE: process.env.NUXT_PUBLIC_BASE_SERVICE || '',
      NUXT_PUBLIC_ANDROID_URL: process.env.NUXT_PUBLIC_ANDROID_URL || '',
      NUXT_PUBLIC_IOS_URL: process.env.NUXT_PUBLIC_IOS_URL || '',
      NUXT_PUBLIC_LOGIN_BASE_URL: process.env.NUXT_PUBLIC_LOGIN_BASE_URL || '',
      NUXT_PUBLIC_MARKET_API: process.env.NUXT_PUBLIC_MARKET_API || '',
      aliyunCaptchaRegion: process.env.NUXT_PUBLIC_ALIYUN_CAPTCHA_REGION || 'cn',
      aliyunCaptchaPrefix: process.env.NUXT_PUBLIC_ALIYUN_CAPTCHA_PREFIX || '',
      aliyunCaptchaSceneId: process.env.NUXT_PUBLIC_ALIYUN_CAPTCHA_SCENE_ID || '',
      NUXT_PUBLIC_WWS: process.env.NUXT_PUBLIC_WWS || ''
    }
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/eslint',
    '@nuxt/image',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/robots',
    '@nuxtjs/device',
    '@element-plus/nuxt',
    'nuxt-echarts',
    '@nuxtjs/sitemap',
    '@nuxt/fonts'
  ],
  robots: {
    // 禁止爬虫访问特定路径
    disallow: ['/admin', '/cart', '/checkout'],
    // 允许访问的路径（通常不需要特意写，默认允许）
    allow: ['/'],
    // 默认对所有爬虫生效
    userAgent: '*'
  },
  fonts: {
    providers: {
      google: false,
      googleicons: false
    }
  },
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL,
    name: '旺旺金业'
  },
  sitemap: {
    autoLastmod: true,
    discoverImages: true,
    sources: ['/api/sitemap'],
    defaults: {
      changefreq: 'daily',
      priority: 0.8
    },
    exclude: [] // 不收录到地图站点
  },
  echarts: {
    // 声明你需要使用的图表类型和组件
    charts: ['LineChart'],
    components: ['GridComponent', 'TooltipComponent', 'LegendComponent']
    // 可选：自定义 ECharts 版本
    // version: '5.5.0'
  },
  css: [
    '~/assets/css/theme.css',
    '~/assets/css/tailwind.css',
    '~/assets/css/global.css',
    'swiper/css/bundle'
  ],
  postcss: {
    plugins: {
      'tailwindcss/nesting': false,
      'postcss-nesting': {}
    }
  },
  elementPlus: {
    icon: 'ElIcon',
    importStyle: 'scss',
    installMethods: ['ElMessage'],
    defaultLocale: 'zh-cn'
  },
  // 关闭模块自带的规则使用antfu的规则
  eslint: {
    config: {
      standalone: false
    }
  },
  device: {
    refreshOnResize: false, // ✅ 应该不再报错
    defaultUserAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  },
  image: {
    quality: 80,
    format: ['webp'],
    domains: [process.env.NUXT_PUBLIC_SITE_URL, 'jyweb.hdbtkj.com']
  },
  features: {
    inlineStyles: false
  },
  experimental: {
    defaults: {
      nuxtLink: {
        prefetch: false
      }
    }
  },
  nitro: {
    compressPublicAssets: true,
    devProxy: {
      // 1. 代理普通 HTTP 接口
      '/api-backend': {
        target: 'https://market.macrope.cc',
        changeOrigin: true // 关键：伪装请求头，防止后端拦截
      }
    }
  },
  i18n: i18nConfig,
  devServer: {
    host: '0.0.0.0',
    port: 8866
  },
  vite: {
    build: {
      minify: 'esbuild', // 构建时是否进行代码压缩
      sourcemap: false, // 打包时是否生成 sourcemap 文件
      rollupOptions: {
        output: {
          chunkFileNames: '_nuxt/[name].[hash].js',
          entryFileNames: '_nuxt/[name].[hash].js',
          assetFileNames: '_nuxt/[name].[hash].[ext]'
        }
      },
      cssCodeSplit: true, // 是否开启css代码分割
      chunkSizeWarningLimit: 500, // 构建时超过这个阈值的文件打包会标黄
      reportCompressedSize: true, // 构建时是否生成 gzip 压缩包
      assetsInlineLimit: 1024 // 所有图片都不用打包进js文件中，【当静态资源小于1kb时候，会被转换为base64打入js文件】
    }
  }
});

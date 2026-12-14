import { useI18n } from '#i18n';
import { computed } from 'vue';
// routes.ts 或 router/index.ts
export function useRoutes() {
  const { t } = useI18n();
  const routesList = computed(() => [
    {
      path: '/',
      name: 'home',
      meta: { title: t('router.home') },
      children: [
        // 首页没有子路由
      ]
    },
    {
      path: '/academy',
      name: 'academy',
      meta: { title: t('router.academy') },
      children: [
        {
          path: '/help',
          name: 'help',
          meta: { title: t('router.help') },
          children: [
            {
              path: '/academy',
              name: 'academy',
              meta: { title: t('router.macroSchool') }
            },
            {
              path: '/help',
              name: 'help',
              meta: { title: t('router.help') }
            }
          ]
        },
        {
          path: '/academy/support',
          name: 'academy-support',
          meta: { title: t('router.academy-support') },
          children: [
            // {
            //   path: '/academy',
            //   name: 'academy',
            //   meta: { title: '交易攻略' }
            // },
            // {
            //   path: '/academy/classroom',
            //   name: 'academy-classroom',
            //   meta: { title: '在线课程' }
            // }
          ]
        },
        {
          path: '/academy/video',
          name: 'academy-video',
          meta: { title: t('router.academy-video') }
        }
      ]
    },
    // {
    //   path: '/download',
    //   name: 'download',
    //   meta: { title: t('router.download') },
    //   children: [
    //     {
    //       path: '/download/mt5',
    //       name: '/download/app',
    //       meta: { title: t('router.mt5') }
    //     },
    //     {
    //       path: '/download/app',
    //       name: '/download/app',
    //       meta: { title: t('router.app') }
    //     }
    //   ]
    // },
    {
      path: '/market',
      name: 'market',
      meta: { title: t('router.market-a') },
      children: [
        {
          path: '/market/calendar',
          name: 'market-calendar',
          meta: { title: t('router.market-signal') },
          children: [
            {
              path: '/market',
              name: 'market-analyze',
              meta: { title: t('router.analyze') }
            },
            {
              path: '/market/calendar',
              name: 'market-calendar',
              meta: { title: t('router.calendar') }
            }
            // {
            //   path: '/market/fomc',
            //   name: 'market-fomc',
            //   meta: { title: t('router.fomc') }
            // },
            // {
            //   path: '/market/nfp',
            //   name: 'market-nfp',
            //   meta: { title: t('router.nfp') }
            // }
          ]
        },
        {
          path: '/market/flash',
          name: 'market-flash',
          meta: { title: t('router.flash-a') },
          children: [
            {
              path: '/market/flash',
              name: 'market-flash',
              meta: { title: t('router.flash-a') }
            },
            // {
            //   path: '/market/opinion',
            //   name: 'market-opinion',
            //   meta: { title: t('router.opinion') }
            // },
            {
              path: '/market/news',
              name: 'market-news',
              meta: { title: t('router.new') }
            }
          ]
        }
      ]
    },
    // {
    //   path: '/promo/invite',
    //   name: 'promo',
    //   meta: { title: t('router.promo-a') },
    //   children: [
    //     {
    //       path: '/promo/vip',
    //       name: 'promo-vip',
    //       meta: { title: t('router.promo') },
    //       children: [
    //         {
    //           path: '/promo/vip',
    //           name: 'promo-vip',
    //           meta: { title: t('router.vip') }
    //         },
    //         {
    //           path: '/promo/invite',
    //           name: 'promo-invite',
    //           meta: { title: t('router.invite') }

    //         },
    //         {
    //           path: '/promo/bonus',
    //           name: 'promo-bonus',
    //           meta: { title: t('router.bonus') }
    //         }
    //       ]
    //     }

    //     // {
    //     //   path: '/promo/cashback',
    //     //   name: 'promo-cashback',
    //     //   meta: { title: '回血红包' }

    //     // },
    //     // {
    //     //   path: '/promo/rebate',
    //     //   name: 'promo-rebate',
    //     //   meta: { title: '交易返佣' }
    //     // },
    //   ]
    // },
    {
      path: '/about',
      name: 'about',
      meta: { title: t('router.about') },
      children: [
        {
          path: '/about',
          name: 'about',
          meta: { title: t('router.about') },
          children: [
            {
              path: '/about/award-shonors',
              name: 'about-award-shonors',
              meta: { title: t('router.award-shonors') }
            },
            {
              path: '/about/notice',
              name: 'about-notice',
              meta: { title: t('router.notice-a') }
            },
            {
              path: '/about/agreement/1',
              name: 'about-agreement',
              meta: { title: t('router.agreement') }
            },
            {
              path: '/about/contact',
              name: 'about-contact',
              meta: { title: t('router.contact') }
            },
            {
              path: '/about',
              name: 'about',
              meta: { title: t('router.about') }
            },
            {
              path: '/about/anti-fraud',
              name: 'about-anti-fraud',
              meta: { title: t('router.anti-fraud') }
            }
          ]
        }
      ]
    }
  ]);

  return { routesList };
}

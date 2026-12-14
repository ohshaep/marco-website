<script setup lang="ts">
import { getInvestmentClassify } from '@/api/web';
import { useRoutes } from '@/router-footer';

const { routesList } = useRoutes();
const localePath = useLocalePath();
const { t, locale } = useI18n();
function getLink(item: RouteItem) {
  if (!item.path) {
    return '#';
  }
  else {
    return localePath(item.path);
  }
}
const { data: classifyData } = await useAsyncData(
  `academy-${locale.value}-aa`,
  async () => {
    const res = await getInvestmentClassify();
    return res.data || [{}];
  },
  {
    watch: [locale]
  }
);
/**
 * 完整的路由
 */
const fullRouteList = computed<RouteItem[]>(() => {
  return routesList.value.map((item: RouteItem) => {
    if (item.name === 'academy') {
      const tempItem = JSON.parse(JSON.stringify(item));
      const tempArray = classifyData.value.map((a) => {
        return {
          path: localePath(`/academy/${a.code}/${a.investmentClass[0].code}`),
          name: `academy${a.code}`,
          meta: { title: a.name }
        };
      });
      tempItem.children.splice(1, 0, ...tempArray);
      return tempItem;
    }
    return item;
  });
});
</script>

<template>
  <footer
    class="w-full"
  >
    <div class="w1200">
      <div class="footer-top">
        <div class="left">
          <div class="footer-logo">
            <NuxtImg
              :alt="t('alt.macro')"
              loading="lazy"
              decoding="async"
              width="384"
              height="72"
              src="https://jyweb.hdbtkj.com/web/macro/footer-logo.webp"
            />
          </div>
          <div class="footer-desc-item">
            {{ t('navbar.serverEmail') }}
          </div>
          <div class="footer-desc-item">
            {{ t('navbar.webEmail') }}
          </div>
          <!-- <div
            class="footer-desc-item cursor-pointer"
            @click="toService"
          >
            {{ t('footer.onlineService') }}
          </div> -->
          <div class="flex gap-64 mt-80">
            <a
              href="https://www.douyin.com/user/MS4wLjABAAAABR_A3owltT-bx7vtMrms1Mhy6vmBtqdB3eLZK1_-knOdBXfo-ypAQYETQi5KfNLY?from_tab_name=main"
              target="_blank"
            >
              <SvgIcon
                name="tiktok"
                size="24rem"
              />
            </a>
            <a
              href="https://www.facebook.com/p/%E6%97%BA%E6%97%BA%E9%87%91%E6%A5%AD-61583252661008/"
              target="_blank"
            >
              <SvgIcon
                name="facebook"
                size="24rem"
              />
            </a>
            <a
              href="https://www.instagram.com/wwjy_vip/"
              target="_blank"
            >
              <SvgIcon
                name="phone"
                size="24rem"
              />
            </a>
            <a
              href="https://xhslink.com/m/7oChLKJwUJl"
              target="_blank"
            >
              <SvgIcon
                name="rednote"
                size="24rem"
              />
            </a>
            <a
              href="https://weibo.com/u/8233625455"
              target="_blank"
            >
              <SvgIcon
                name="weibo"
                size="24rem"
              />
            </a>
            <a
              href="https://v.kuaishou.com/f/YeGbcBy42"
              target="_blank"
            >
              <SvgIcon
                name="kwai"
                size="24rem"
              />
            </a>
            <a
              href="https://www.youtube.com/@%E6%97%BA%E6%97%BA%E9%87%91%E6%A5%AD/shorts"
              target="_blank"
            >
              <SvgIcon
                name="youtube"
                size="24rem"
              />
            </a>
          </div>
        </div>
        <div class="right">
          <div class="footer-nav">
            <div class="footer-item">
              <NuxtLink :to="localePath('/')">
                {{ t('router.home') }}
              </NuxtLink>
            </div>
            <div
              v-for="route in fullRouteList"
              :key="route.path"
              class="footer-item"
            >
              <span>
                {{ route.meta.title }}
              </span>
              <NuxtLink
                v-for="item in route.children"
                :key="item.name"
                class="bottom"
                :to="getLink(item)"
                :target="item.meta?.isExternal ? '_blank' : '_self'"
              >
                {{ item.meta.title }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-message">
        <p>
          {{ t('navbar.footer1') }}
          <span @click="navigateTo(localePath(`/about/agreement/3`))">{{ t('navbar.footer2') }}</span>
          {{ t('navbar.footer3') }}
        </p>
        <p>
          {{ t('navbar.footer4') }}
          <br><br>
          {{ t('navbar.footer5') }}
          <br><br>
          {{ t('navbar.footer6') }}
          <br><br>
          {{ t('navbar.footer7') }}
        </p>
        <p>{{ t('navbar.footer8') }}</p>
        <p>
          {{ t('navbar.footer9') }}
        </p>
      </div>
      <div class="hr" />
      <div class="filing">
        <span>{{ t('navbar.copyRight') }}</span>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
footer {
  background: #eaecf0;
  padding: 80rem 0 30rem;
  color: #190901;

  .footer-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 50rem;
    margin-bottom: 36rem;

    .left {
      width: 320rem;
      flex-shrink: 0;
      .footer-logo {
        width: 192rem;
        margin-bottom: 20rem;
      }

      .footer-desc-item {
        color: #190901;
        font-size: 14rem;
        margin-bottom: 12rem;
        font-family: PingFang SC-Regular;
      }
    }

    .right {
      flex: 1;
      .footer-nav {
        display: flex;
        justify-content: flex-end;
        gap: 60rem;

        .footer-item {
          span {
            display: block;
            font-weight: 600;
            font-size: 18rem;
            margin-bottom: 14rem;
            line-height: 1.25;
            font-family: PingFang SC-Regular;
          }
          a {
            display: block;
            color: #040e2c;
            font-size: 14rem;
            margin-bottom: 12rem;
            line-height: 1.25;
            cursor: pointer;
            font-family: PingFang SC-Regular;

            &:hover {
              color: #190901;
            }
            &:first-child {
              font-weight: 600;
              font-size: 18rem;
              margin-bottom: 14rem;
              opacity: 1;
            }
          }
        }
      }
    }
  }
  .hr {
    height: 1rem;
    width: 100%;
    background-color: #dddddd;
    margin-bottom: 30rem;
  }

  .footer-message {
    margin: 30rem 0;
    p {
      color: #040e2c;
      font-size: 12rem;
      margin-bottom: 18rem;
      opacity: 0.7;
      font-family: PingFang SC-Regular;
      span {
        color: #00245e;
        font-weight: 500;
        text-decoration: underline;
        text-decoration-style: dotted;
        text-decoration-thickness: 1rem;
        text-underline-offset: 2rem;
        text-decoration-color: #1a428a;
        cursor: pointer;
      }

      &:nth-last-child(1) {
        margin-bottom: 0;
      }
    }
  }
  .filing {
    font-size: 12rem;
    color: rgba(4, 14, 44, 0.7);
  }
}
</style>

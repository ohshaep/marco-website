<script setup lang="ts">
import { getInvestmentClassify } from '@/api/web';
import { useRoutes } from '@/router-footer';

defineOptions({
  name: 'FrameMobileFooter'
});

const { routesList } = useRoutes();

const localePath = useLocalePath();
const { t, locale } = useI18n();
const route = useRoute();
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
 * Collapse 初始不要展开
 *
 * SSR / Client 必须保持一致
 */
const activeName = ref('');

/**
 * =========================================================
 * 点击导航
 * =========================================================
 */
function toLink(item: RouteItem) {
  if (!item.path) {
    return '#';
  }
  if (item.meta?.isExternal) {
    return (item.path);
  }
  return localePath(item.path);
}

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
/**
 * =========================================================
 * 路由变化关闭 Collapse
 * =========================================================
 *
 * 这个 watch 只负责客户端交互，
 * 不参与 SSR 首屏数据生成。
 */
watch(
  () => route.fullPath,
  () => {
    activeName.value = '';
  }
);
</script>

<template>
  <footer class="w-full">
    <div class="footer-container w375">
      <div class="footer-logo">
        <NuxtImg
          :alt="t('alt.macro')"
          loading="lazy"
          decoding="async"
          src="https://jyweb.hdbtkj.com/web/macro/h5-logo.webp"
        />
      </div>
      <div class="footer-list">
        <div class="footer-item">
          {{ t('navbar.serverEmail') }}
        </div>

        <div class="footer-item">
          {{ t('navbar.webEmail') }}
        </div>
      </div>

      <div class="footer-media">
        <div class="footer-media-list">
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
            href="https://www.youtube.com/@%E6%97%BA%E6%97%BA%E9%87%91%E4%B8%9A/shorts"
            target="_blank"
          >
            <SvgIcon
              name="youtube"
              size="24rem"
            />
          </a>
        </div>
      </div>
      <div class="footer-nav">
        <el-collapse v-model="activeName">
          <el-collapse-item
            v-for="(item, index) in fullRouteList"
            :key="item.path || item.name || index"
            :title="item.meta.title"
            :name="String(index)"
          >
            <template
              v-for="children in item.children"
              :key="children.path || children.name"
            >
              <div
                v-for="value in children.children"
                :key="value.path || value.name"
                class="footer-nav-item"
              >
                <nuxt-link :to="toLink(value)">
                  {{ value.meta.title }}
                </nuxt-link>
              </div>
            </template>
          </el-collapse-item>
        </el-collapse>
      </div>

      <div class="footer-tip">
        <p>
          {{ t('navbar.footer1') }}
          <span>{{ t('navbar.footer2') }}</span>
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

      <div class="footer-filing">
        <div>
          <span>{{ t('navbar.copyRight') }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss" src="../../../assets/css/mobile/footer.scss" />

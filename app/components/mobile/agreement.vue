<script lang="ts" setup>
import dayjs from 'dayjs';
import { getAgreement } from '@/api/web';

const localePath = useLocalePath();
const { locale, t } = useI18n();
const tagList = reactive([
  {
    title: t('agreement.tabs.user'),
    code: 1
  },
  {
    title: t('agreement.tabs.privacy'),
    code: 2
  },
  {
    title: t('agreement.tabs.risk'),
    code: 3
  },
  {
    title: t('agreement.tabs.product'),
    code: 4
  }
]);

const route = useRoute();
const code: any = computed(() => Number(route.params.code) || '');
const { data: textData, error } = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    const res = await getAgreement(code);
    return res.data;
  },
  {
    watch: [locale]
  }
);
if (!textData.value || error.value) {
  // 数据不存在，抛出 404
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true // 建议加上，确保在静态生成时也能正确显示错误页
  });
}
</script>

<template>
  <main class="agreement">
    <section class="s1">
      <div class="s1-container">
        <h1 class="banner-title">
          {{ t('agreement.title') }}
        </h1>
        <p class="s1-desc">
          {{ t('agreement.description') }}
        </p>
        <div class="s1-tags">
          <NuxtLink
            v-for="value in tagList"
            :key="value.code"
            class="s1-tag"
            :class="{ active: value.code === code }"
            :to="localePath(`/about/agreement/${value.code}`)"
          >
            {{ value.title }}
          </NuxtLink>
        </div>
        <div class=" w375">
          <h3 class="s1-title">
            <!-- 用户协议 -->
            {{ textData.title }}
          </h3>
          <p class="s1-date">
            {{ t('agreement.updatedAt') }}{{ dayjs(textData.updateTs).format('YYYY-MM-DD HH:mm') }}
            | {{ t('agreement.effectiveAt') }}{{ dayjs(textData.createTs).format('YYYY-MM-DD HH:mm') }}
          </p>
          <div
            class="s1-content"
            v-html="textData.value"
          />
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.agreement {
  background: #f8f8f8;
  .s1 {
    padding-block: 32rem;
    .banner-title {
      text-align: center;
      font-size: 24rem;
      line-height: 34rem;
      color: #040e2c;
    }
    .s1-desc {
      margin-top: 6rem;
      color: #4f566b;
      font-size: 14rem;
      text-align: center;
    }
    .s1-tags {
      margin-top: 24rem;
      display: flex;
      padding-inline: 16rem;
      gap: 12rem;
      overflow: auto;
      &::-webkit-scrollbar {
        display: none;
      }
      .s1-tag {
        white-space: nowrap;
        padding: 5rem 24rem;
        background: #f3f6fb;
        border-radius: 100rem;
        color: #040e2c;
        font-size: 16rem;
        font-family: PingFang SC-Regular;
        &.active {
          background: #00245e;
          color: #fff;
          font-weight: 500;
        }
      }
    }
    .s1-title {
      margin-top: 24rem;
      color: #040e2c;
      font-size: 16rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 16rem;
      &::before {
        content: '';
        display: inline-block;
        width: 3rem;
        height: 18rem;
        border-radius: 11rem;
        background: #00245e;
      }
    }
    .s1-date {
      margin-top: 8rem;
      font-size: 12rem;
      color: #4f566b;
      font-family: PingFang SC-Regular;
    }
    .s1-content {
      margin-top: 24rem;
      color: #040e2c;
      :deep(p) {
        line-height: 1.5;
      }
    }
  }
}
</style>

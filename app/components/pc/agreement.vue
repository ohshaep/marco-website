<script lang="ts" setup>
import dayjs from 'dayjs';
import { getAgreement } from '@/api/web';

const localePath = useLocalePath();
const { locale, t } = useI18n();
const tagList = reactive([
  {
    titleKey: 'agreement.tabs.user',
    code: 1
  },
  {
    titleKey: 'agreement.tabs.privacy',
    code: 2
  },
  {
    titleKey: 'agreement.tabs.risk',
    code: 3
  },
  {
    titleKey: 'agreement.tabs.product',
    code: 4
  }
]);

const route = useRoute();
const code: any = computed(() => Number(route.params.code) || '');
const { data: textData, error } = await useAsyncData(
  `${route.fullPath}`,
  async () => {
    const res = await getAgreement(code.value);
    return res?.data;
  },
  {
    watch: [locale, code]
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
      <div class="s1-container w1200">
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
            {{ t(value.titleKey) }}
          </NuxtLink>
        </div>
        <h3 class="s1-title">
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
    </section>
  </main>
</template>

<style lang="scss" scoped>
.agreement {
  background: #f8f8f8;
  .s1 {
    padding-top: 200rem;
    padding-bottom: 100rem;
    .banner-title {
      text-align: center;
    }
    .s1-desc {
      margin-top: 16rem;
      color: #4f566b;
      font-size: 28rem;
      text-align: center;
    }
    .s1-tags {
      margin-top: 50rem;
      display: flex;
      justify-content: center;
      gap: 30rem;
      .s1-tag {
        padding: 8rem 24rem;
        background: #f3f6fb;
        border-radius: 100rem;
        color: #040e2c;
        font-size: 20rem;
        font-family: PingFang SC-Regular;
        cursor: pointer;
        &:hover {
          background: #00245e;
          color: #fff;
        }
        &.active {
          background: #00245e;
          color: #fff;
        }
      }
    }
    .s1-title {
      margin-top: 50rem;
      color: #040e2c;
      font-size: 32rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 16rem;
      &::before {
        content: '';
        display: inline-block;
        width: 8rem;
        height: 30rem;
        border-radius: 11rem;
        background: #00245e;
        transform: translateY(2rem);
      }
    }
    .s1-date {
      margin-top: 12rem;
      font-size: 16rem;
      color: #4f566b;
      font-family: PingFang SC-Regular;
    }
    .s1-content {
      margin-top: 50rem;
      color: #040e2c;
      :deep(p) {
        line-height: 1.5;
      }
    }
  }
}
</style>

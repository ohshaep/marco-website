<script lang="ts" setup>
import { getFaqType, getProblem } from '@/api/web';

const props = defineProps({
  navList: {
    type: Array,
    required: false,
    default: () => [
      {
        titleKey: 'helpAccount.breadcrumb.academy',
        path: '/help'
      },
      {
        titleKey: 'helpAccount.breadcrumb.account',
        path: '#'
      }
    ]
  }
});
const { locale, t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const category = ref(Number(route.params.category) || 11);
const title = ref(route.query.title);
const queryTitle = ref(route.query.title);

const { data: faqTypeList } = await useAsyncData<any[]>(
  `faq-type-${locale.value}`,
  async () => {
    const res = await getFaqType();
    return res?.data || [];
  },
  {
    watch: [locale],
    default: () => []
  }
);
if (!faqTypeList.value.some(item => (item.id === category.value))) {
  // 数据不存在，抛出 404
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
    fatal: true // 建议加上，确保在静态生成时也能正确显示错误页
  });
}
const { data: faqData } = await useAsyncData(
  `pc-faq-list-${category.value}-${title.value}-${locale.value}`,
  async () => {
    const res: any = await getProblem({
      ...(category.value > 0 ? { typeId: category.value } : {}),
      ...(queryTitle.value ? { title: queryTitle.value } : {})
    });
    const resList = res?.rows || [];
    const rows = resList.map(({ id, title, content }) => ({ id, title, content }));
    return { rows, total: res?.total || 0 };
  },
  {
    default: () => ({ rows: [], total: 0 }),
    watch: [locale, category, queryTitle]
  }
);
function toggleActive(e: Event) {
  // 获取按钮的父元素（也就是 .help-1-item）
  const parent = (e.target as HTMLElement).closest('.account-1-item');
  if (parent) {
    // 切换 active 类
    parent.classList.toggle('active');
  }
}
</script>

<template>
  <main class="account">
    <section class="account-1">
      <div class="account-1-content w1200">
        <div class="account-tags">
          <NuxtLink
            v-for="item in faqTypeList"
            :key="item.id"
            class="account-tag"
            :class="{ active: item.id === category }"
            :to="localePath(`/help/${item.id}`)"
          >
            {{ item.name }}
          </NuxtLink>
        </div>
        <div class="nav-bars">
          <template
            v-for="(item, index) in props.navList"
            :key="item.path"
          >
            <NuxtLink
              v-if="index !== props.navList.length - 1"
              class="nav-bar"
              :to="item.path"
            >
              {{ item.titleKey ? t(item.titleKey) : item.title }}
            </NuxtLink>
            <span v-else>
              {{ item.titleKey ? t(item.titleKey) : item.title }}
            </span>
          </template>
        </div>
        <div class="account-1-top">
          <SvgIcon
            name="help2"
            size="62rem"
          />
          <div class="account-1-top-text">
            <h1 class="account-1-title">
              {{ t('helpAccount.title') }}
            </h1>
            <div class="account-1-desc">
              {{ t('helpAccount.description') }}
            </div>
          </div>
        </div>
        <div class="account-1-search">
          <input
            v-model="title"
            type="text"
            :placeholder="t('helpAccount.searchPlaceholder')"
          >
          <button @click="queryTitle = title">
            {{ t('helpAccount.search') }}
          </button>
        </div>
        <div class="account-1-list-num">
          {{ t('helpAccount.faqCount', { count: faqData.total }) }}
        </div>
        <div class="account-1-list">
          <div
            v-for="item in faqData.rows"
            :key="item.id"
            class="account-1-item"
          >
            <h4 class="account-1-item-title">
              {{ item.title }}
            </h4>
            <div class="account-1-item-desc">
              <p v-html="lazyLoadHtmlImages(item.content?.replace?.(/<[^>]*>/g, ''))" />
            </div>
            <SvgIcon
              class="icon"
              name="right-arrow"
              size="32rem"
              @click="toggleActive($event)"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.account {
  min-height: 100vh;
  background: #f8f8f8;
  padding-block: 150rem 100rem;
  .account-1 {
    .account-1-content {
      position: relative;
      .account-tags {
        position: absolute;
        top: 0;
        right: calc(100% + 50rem);
        width: 178rem;
        display: flex;
        flex-direction: column;
        .account-tag {
          padding: 11rem 26rem;
          border-radius: 8rem;
          font-size: 16rem;
          color: #4f566b;
          cursor: pointer;
          &.active {
            background: #00245e;
            color: #fff;
          }
        }
      }
      .nav-bars {
        display: flex;
        align-items: center;
        gap: 5rem;
        font-size: 16rem;
        font-family: 'PingFang SC-Regular';
        font-weight: 400;
        color: #040e2c;

        .nav-bar {
          &:hover {
            color: #006cf6;
          }
        }
      }
      .account-1-top {
        margin-top: 32rem;
        display: flex;
        align-items: center;
        gap: 23rem;
        color: #00235c;
        .account-1-top-text {
          .account-1-title {
            font-weight: 600;
            font-size: 28rem;
            color: #040e2c;
          }
          .account-1-desc {
            font-family: 'PingFang SC-Regular';
            font-size: 16rem;
            color: #4f566b;
          }
        }
      }
      .account-1-search {
        margin-top: 26rem;
        display: flex;
        gap: 32rem;
        input {
          flex-basis: 453rem;
          border-radius: 8rem;
          background: #fff;
          padding: 0 16rem;
          color: #000;
          font-size: 16rem;
        }
        button {
          padding: 11rem 32rem;
          border-radius: 8rem;
          color: #fff;
          background: #00245e;
          font-size: 16rem;
        }
      }
      .account-1-list-num {
        margin-top: 50rem;
        font-size: 20rem;
        font-family: 'PingFang SC-Regular';
        color: #040e2c;
        span {
          color: #00245e;
        }
      }
      .account-1-list {
        margin-top: 20rem;
        display: flex;
        flex-direction: column;
        gap: 20rem;
        .account-1-item {
          position: relative;
          border-radius: 16rem;
          background: #fff;
          padding: 32rem;
          text-align: left;
          color: #00245e;

          .account-1-item-title {
            font-size: 20rem;
            font-weight: 500;
            color: #040e2c;
          }
          .account-1-item-desc {
            display: none;
            width: 80%;
            font-size: 16rem;
            color: #4f566b;
            margin-top: 16rem;
          }
          .icon {
            cursor: pointer;
            position: absolute;
            right: 32rem;
            top: 50%;
            transform: translateY(-50%);
          }
          &.active {
            .account-1-item-desc {
              display: block;
            }
            .icon {
              transform: translateY(-50%) rotate(90deg);
            }
            outline: 1px solid #00245e;
            .account-1-item-title {
              color: #00245e;
            }
          }
        }
      }
    }
  }
}
</style>

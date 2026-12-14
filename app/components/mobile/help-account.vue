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
onMounted(() => {
  const dom = document.querySelector('.account-tag.active');
  if (dom) {
    dom.scrollIntoView({
      inline: 'center', // 水平居中
      block: 'nearest', // 垂直方向尽量不动
      behavior: 'instant'
    });
  }
});
</script>

<template>
  <main class="account">
    <section class="account-1">
      <div class="account-1-content w375">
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
              {{ t(item.titleKey) }}
            </NuxtLink>
            <span v-else>
              {{ t(item.titleKey) }}
            </span>
          </template>
        </div>
        <div class="account-1-top">
          <SvgIcon
            name="help2"
            size="40rem"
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
              size="14rem"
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
  background: #f8f8f8;
  .account-1 {
    padding-bottom: 32rem;
    .account-1-content {
      padding-top: 16rem;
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
        margin-top: 20rem;
        display: flex;
        align-items: center;
        gap: 12rem;
        color: #00245e;
        .account-1-top-text {
          .account-1-title {
            font-weight: 600;
            font-size: 20rem;
            color: #040e2c;
          }
          .account-1-desc {
            font-family: 'PingFang SC-Regular';
            font-size: 12rem;
            color: #4f566b;
          }
        }
      }
      .account-1-search {
        margin-top: 16rem;
        display: flex;
        gap: 12rem;
        justify-content: space-around;
        input {
          flex: 1;
          border-radius: 6rem;
          background: #fff;
          padding: 0 16rem;
          color: #666;
          font-size: 12rem;
        }
        button {
          padding: 10rem 26rem;
          border-radius: 6rem;
          color: #fff;
          background: #00245e;
          font-size: 12rem;
        }
      }
      .account-tags {
        margin-top: 16rem;
        display: flex;
        gap: 8rem;
        overflow: auto;
        &::-webkit-scrollbar {
          display: none;
        }
        .account-tag {
          white-space: nowrap;
          padding: 5rem 24rem;
          border-radius: 100rem;
          font-size: 16rem;
          color: #040e2c;
          background: #f3f6fb;
          &.active {
            background: #00245e;
            color: #fff;
            font-weight: 500;
          }
        }
      }
      .account-1-list-num {
        margin-top: 24rem;
        font-size: 16rem;
        font-family: 'PingFang SC-Regular';
        color: #040e2c;
        span {
          color: #00245e;
        }
      }
      .account-1-list {
        margin-top: 16rem;
        display: flex;
        flex-direction: column;
        gap: 12rem;
        .account-1-item {
          position: relative;
          border-radius: 8rem;
          background: #fff;
          padding: 12rem;
          text-align: left;
          color: #00245e;

          .account-1-item-title {
            font-size: 14rem;
            font-weight: 500;
            color: #040e2c;
          }
          .account-1-item-desc {
            display: none;
            width: 80%;
            font-size: 12rem;
            color: #4f566b;
            margin-top: 8rem;
          }
          .icon {
            cursor: pointer;
            position: absolute;
            right: 12rem;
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

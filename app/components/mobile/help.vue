<script lang="ts" setup>
import { getFaqType, getProblem } from '@/api/web';

const { locale, t } = useI18n();
const router = useRouter();
const localePath = useLocalePath();
const text = ref();
const searchBoxRef = ref(null);
const isShowSearch = ref(false);
const searchList = ref([]);
const searchTotal = ref(0);
const searchTitle = ref();
const searchText = useDebounce(async () => {
  if (!text.value) {
    isShowSearch.value = false;
    return;
  }
  const data = await getProblem({ title: text.value });
  searchTitle.value = text.value;
  searchList.value = data?.rows || [];
  searchTotal.value = data?.total || 0;
  isShowSearch.value = true;
}, 1000);
function toggleActive(e: Event) {
  // 获取按钮的父元素（也就是 .help-1-item）
  const parent = (e.target as HTMLElement).closest('.help-1-item');
  if (parent) {
    // 切换 active 类
    parent.classList.toggle('active');
  }
}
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
const { data: faqData } = await useAsyncData(
  `help-${locale.value}`,
  async () => {
    const res = await getProblem({ pageSize: 5, pageNum: 1 });
    return res?.rows || [];
  },
  {
    watch: [locale]
  }
);
// 点击外部关闭
function handleClickOutside(e) {
  if (searchBoxRef.value && !searchBoxRef.value.contains(e.target)) {
    isShowSearch.value = false;
  }
}

// 打开时才挂监听，关闭时移除，避免无谓的全局监听
watch(isShowSearch, (val) => {
  if (val) {
    document.addEventListener('click', handleClickOutside, true);
  }
  else {
    document.removeEventListener('click', handleClickOutside, true);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside, true);
});
const items = reactive([
  {
    title: t('helpPage.categories.download'),
    icon: 'help1'
  },
  {
    title: t('helpPage.categories.account'),
    icon: 'help2'
  },
  {
    title: t('helpPage.categories.deposit'),
    icon: 'help3'
  },
  {
    title: t('helpPage.categories.trading'),
    icon: 'help4'
  },
  {
    title: t('helpPage.categories.promo'),
    icon: 'help5'
  },
  {
    title: t('helpPage.categories.other'),
    icon: 'help6'
  }
]);
</script>

<template>
  <main class="help">
    <section class="help-1">
      <div class="help-1-container w375">
        <div class="help-1-banner">
          <h1 class="banner-title">
            {{ t('helpPage.title') }}
          </h1>
          <div class="banner-subtitle">
            {{ t('helpPage.subtitle') }}
          </div>
        </div>
        <div
          ref="searchBoxRef"
          class="help-1-search"
        >
          <input
            v-model="text"
            type="text"
            :placeholder="t('helpPage.searchPlaceholder')"
            @input="searchText"
          >
          <button @click="searchText">
            {{ t('helpPage.search') }}
          </button>
          <div
            v-if="isShowSearch"
            class="search-box"
          >
            <div
              v-if="searchList.length"
              class="search-list-box"
            >
              <div class="search-list">
                <div
                  v-for="value in searchList"
                  :key="value.id"
                  class="search-item"
                  @click="navigateTo(localePath(`/help/${value.typeId}/?title=${searchTitle}`))"
                >
                  {{ value.title }}<span>{{ value.name }}</span>
                </div>
              </div>
            </div>
            <div
              v-else
              class="search-null"
            >
              {{ t('helpPage.noSearch', { empty: searchTitle }) }}
            </div>
            <div class="search-tips">
              {{ t('helpPage.total', { total: searchTotal }) }}
            </div>
          </div>
        </div>
        <div class="help-1-tags">
          <NuxtLink
            v-for="(value, index) in faqTypeList"
            :key="value.id"
            :to="localePath(`/help/${value.id}`)"
            class="help-1-tag"
          >
            <SvgIcon
              :name="items[index].icon"
              size="30rem"
            />
            <h4 class="help-1-tag-title">
              {{ value.name }}
            </h4>
          </NuxtLink>
        </div>
        <h2 class="h2">
          {{ t('helpPage.faqTitle') }}
        </h2>
        <div class="help-1-list">
          <div
            v-for="(item, index) in faqData"
            :key="index"
            class="help-1-item"
          >
            <h4 class="help-1-item-title">
              {{ item.title || '&nbsp;' }}
            </h4>
            <div class="help-1-item-desc">
              <p v-html="lazyLoadHtmlImages(item.content?.replace?.(/<[^>]*>/g, ''))" />
            </div>
            <button
              class="help-1-item-btn"
              @click="toggleActive($event)"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.help {
  background-color: #f8f8f8;
  padding-bottom: 32rem;
  .help-1 {
    background: url('https://jyweb.hdbtkj.com/web/macro/h5-help-1-bg.webp') no-repeat;
    background-size: 100% auto;
    text-align: center;
    .help-1-banner {
      padding-top: 58rem;
      height: 175rem;
    }
    .banner-title {
      color: #fff;
      font-size: 24rem;
    }
    .banner-subtitle {
      margin-top: 6rem;
      opacity: 0.7;
      color: #fff;
      font-size: 14rem;
    }
    .help-1-search {
      position: relative;
      display: flex;
      justify-content: space-between;
      gap: 12rem;
      margin-top: 12rem;
      input {
        flex: 1;
        border-radius: 40rem;
        padding: 0 16rem;
        font-size: 12rem;
        border: 1px solid #c9c9c9;
        color: #666;
        &:focus {
          outline: none;
          border: 1px solid #c9c9c9;
        }
      }
      button {
        background: #00245e;
        border-radius: 6rem;
        padding: 10rem 26rem;
        font-size: 12rem;
        line-height: 17rem;
        font-weight: 500;
      }
      .search-box {
        position: absolute;
        box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.5);
        background-color: #fff;
        top: 100%;
        transform: translateY(8rem);
        left: 0;
        width: 100%;
        border-radius: 12rem;
        .search-list-box {
          padding: 0 7rem 0 12rem;

          .search-list {
            padding-block: 12rem 20rem;
            max-height: 256rem;
            overflow: auto;
            padding-right: 7rem;
            &::-webkit-scrollbar-button {
              display: none;
            }
            .search-item {
              cursor: pointer;
              text-align: left;
              padding: 9rem 12rem;
              border-radius: 6rem;
              font-size: 14rem;
              font-weight: 500;
              color: #040e2c;
              display: flex;
              flex-direction: column;
              span {
                margin-top: 2rem;
                color: #4f566b;
                font-size: 12rem;
                line-height: 17rem;
              }
              &:hover {
                background: #f3f6fb;
                color: #00245e;
              }
            }
          }
        }
        .search-null {
          height: 122rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16rem;
          font-weight: 500;
          color: #040e2c;
        }
        .search-tips {
          border-top: 1rem solid rgba(207, 218, 233, 0.6);
          padding: 12rem;
          text-align: right;
          color: #4f566b;
          font-size: 12rem;
          font-family: 'PingFang SC-Regular';
        }
      }
    }
    .help-1-tags {
      margin-top: 20rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16rem;
      .help-1-tag {
        background: #ffffff;
        border-radius: 12rem;
        box-shadow: 0px 0px 18px 0px rgba(201, 201, 201, 0.1);
        padding: 20rem 0;
        color: #00245e;
        .help-1-tag-title {
          margin-top: 12rem;
          font-size: 14rem;
          color: #040e2c;
          font-weight: 500;
        }
      }
    }
    .h2 {
      margin-top: 50rem;
      font-size: 24rem;
      color: #040e2c;
      font-weight: 600;
    }
    .help-1-list {
      margin-top: 32rem;
      display: flex;
      flex-direction: column;
      gap: 12rem;
      .help-1-item {
        position: relative;
        border-radius: 8rem;
        box-shadow: 0px 0px 10px 0px rgba(201, 201, 201, 0.15);
        background: #fff;
        padding: 12rem;
        text-align: left;
        .help-1-item-title {
          font-size: 14rem;
          font-weight: 500;
          color: #040e2c;
        }
        .help-1-item-desc {
          display: none;
          font-size: 12rem;
          color: #4f566b;
          margin-top: 12rem;
        }
        .help-1-item-btn {
          position: absolute;
          right: 12rem;
          top: 15rem;
          width: 14rem;
          height: 14rem;
          background: url('https://jyweb.hdbtkj.com/web/macro/faq-show.webp') no-repeat;
          background-size: 100% 100%;
          cursor: pointer;
        }
        &.active {
          box-shadow: 0px 0px 30px 0px rgba(201, 201, 201, 0.1);
          outline: 1rem solid #00245e;
          .help-1-item-btn {
            background: url('https://jyweb.hdbtkj.com/web/macro/faq-hide.webp') no-repeat;
            background-size: 100% 100%;
          }
          .help-1-item-desc {
            display: block;
          }
        }
      }
    }
  }
}
</style>

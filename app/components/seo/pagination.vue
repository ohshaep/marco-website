<script setup lang="ts">
/* eslint-disable vue/custom-event-name-casing */
import type { LocationQueryRaw } from 'vue-router';

type LayoutItem = 'prev' | 'pager' | 'next' | 'jumper' | 'total' | 'sizes' | '->';

interface Props {
  currentPage?: number;
  pageSize?: number;
  total?: number;
  pageSizes?: number[];
  pagerCount?: number;
  layout?: string;
  background?: boolean;
  disabled?: boolean;
  hideOnSinglePage?: boolean;

  /** 是否将页码同步到 URL */
  syncRoute?: boolean;

  /** URL 中的页码参数 */
  pageParam?: string;

  /** URL 中的每页条数参数 */
  pageSizeParam?: string;
}

const props = withDefaults(defineProps<Props>(), {
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: () => [10, 20, 30, 50, 100],
  pagerCount: 5,
  layout: 'prev, pager, next',
  background: false,
  disabled: false,
  hideOnSinglePage: false,
  syncRoute: true,
  pageParam: 'page',
  pageSizeParam: 'pageSize'
});

const emit = defineEmits<{
  'update:currentPage': [value: number];
  'update:pageSize': [value: number];
  'current-change': [value: number];
  'size-change': [value: number];
  'prev-click': [value: number];
  'next-click': [value: number];
}>();

const route = useRoute();
const router = useRouter();
const { t } = useI18n();

// 总页数
const pageCount = computed(() => {
  return Math.max(1, Math.ceil(
    Math.max(0, props.total) / Math.max(1, props.pageSize)
  ));
});

// 当前页
const currentPage = computed(() => {
  return Math.min(
    pageCount.value,
    Math.max(1, Math.floor(props.currentPage))
  );
});

// 当前每页数量
const currentPageSize = computed(() => {
  return Math.max(1, Math.floor(props.pageSize));
});

// 是否隐藏
const hidden = computed(() => {
  return props.hideOnSinglePage && pageCount.value <= 1;
});

// 解析 layout
const layoutItems = computed(() => {
  return props.layout
    .split(',')
    .map(item => item.trim() as LayoutItem)
    .filter(Boolean);
});

// 生成页码
const pagerList = computed(() => {
  const total = pageCount.value;
  const current = currentPage.value;
  const count = Math.max(5, props.pagerCount);

  if (total <= count) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const half = Math.floor(count / 2);

  let start = current - half;
  let end = current + half;

  if (start < 1) {
    start = 1;
    end = count;
  }

  if (end > total) {
    end = total;
    start = total - count + 1;
  }

  const result: (number | 'prev-more' | 'next-more')[] = [];

  if (start > 1) {
    result.push(1);

    if (start > 2) {
      result.push('prev-more');
    }
  }

  for (let i = start; i <= end; i++) {
    result.push(i);
  }

  if (end < total) {
    if (end < total - 1) {
      result.push('next-more');
    }

    result.push(total);
  }

  return result;
});

// URL 查询参数
function getPageLocation(page: number, size = currentPageSize.value) {
  const query: LocationQueryRaw = {
    ...route.query,
    [props.pageParam]: page > 1 ? String(page) : undefined
  };

  if (size !== 10) {
    query[props.pageSizeParam] = String(size);
  }
  else {
    query[props.pageSizeParam] = undefined;
  }

  return {
    path: route.path,
    query,
    hash: route.hash
  };
}

// 更新页码
function changePage(page: number, event?: MouseEvent) {
  if (
    props.disabled
    || page < 1
    || page > pageCount.value
    || page === currentPage.value
  ) {
    event?.preventDefault();
    return;
  }

  emit('update:currentPage', page);
  emit('current-change', page);
}

// 每页条数改变
function changePageSize(event: Event) {
  const size = Number((event.target as HTMLSelectElement).value);

  if (!size || size === currentPageSize.value)
    return;

  const page = Math.min(
    Math.floor(((currentPage.value - 1) * currentPageSize.value) / size) + 1,
    Math.max(1, Math.ceil(props.total / size))
  );

  emit('update:pageSize', size);
  emit('size-change', size);

  if (page !== currentPage.value) {
    emit('update:currentPage', page);
    emit('current-change', page);
  }
}

// 跳转输入框
const jumpPage = ref<number | undefined>(currentPage.value);

watch(currentPage, (value) => {
  jumpPage.value = value;
});

function handleJump() {
  const page = Number(jumpPage.value);

  if (!Number.isInteger(page) || page < 1 || page > pageCount.value) {
    jumpPage.value = currentPage.value;
    return;
  }

  changePage(page);
}

// 同步 URL 参数到组件
watch(
  () => route.query[props.pageParam],
  (value) => {
    if (!props.syncRoute)
      return;

    const page = Number(value) || 1;

    if (page !== props.currentPage) {
      emit('update:currentPage', Math.min(
        pageCount.value,
        Math.max(1, page)
      ));
    }
  },
  { immediate: true }
);

// 当前页变化时，更新 URL
watch(
  () => [props.currentPage, props.pageSize],
  ([page, size]) => {
    if (!props.syncRoute)
      return;

    const target = getPageLocation(Number(page), Number(size));

    if (
      String(route.query[props.pageParam] || '') !== String(target.query[props.pageParam] || '')
      || String(route.query[props.pageSizeParam] || '') !== String(target.query[props.pageSizeParam] || '')
    ) {
      void router.replace(target);
    }
  }
);
</script>

<template>
  <nav
    v-if="!hidden"
    class="app-pagination"
    :class="{ 'is-disabled': disabled, 'is-background': background }"
    :aria-label="t('component.pagination.navigation')"
  >
    <template
      v-for="(item, index) in layoutItems"
      :key="`${item}-${index}`"
    >
      <!-- 右侧对齐 -->
      <span
        v-if="item === '->'"
        class="pagination-spacer"
      />

      <!-- 总条数 -->
      <span
        v-else-if="item === 'total'"
        class="pagination-total"
      >
        {{ t('component.pagination.total', { total }) }}
      </span>

      <!-- 每页条数 -->
      <span
        v-else-if="item === 'sizes'"
        class="pagination-sizes"
      >
        <select
          :value="currentPageSize"
          :disabled="disabled"
          @change="changePageSize"
        >
          <option
            v-for="size in pageSizes"
            :key="size"
            :value="size"
          >
            {{ t('component.pagination.perPage', { size }) }}
          </option>
        </select>
      </span>

      <!-- 跳转 -->
      <span
        v-else-if="item === 'jumper'"
        class="pagination-jumper"
      >
        {{ t('component.pagination.goTo') }}
        <input
          v-model.number="jumpPage"
          type="number"
          min="1"
          :max="pageCount"
          :disabled="disabled"
          @keyup.enter="handleJump"
          @change="handleJump"
        >
        {{ t('component.pagination.page') }}
      </span>

      <!-- 上一页 -->
      <NuxtLink
        v-else-if="item === 'prev'"
        :to="getPageLocation(currentPage - 1)"
        class="pagination-button prev"
        :aria-disabled="disabled || currentPage === 1 ? 'true' : undefined"
        :aria-label="t('component.pagination.previous')"
      >
        ‹
      </NuxtLink>

      <!-- 下一页 -->
      <NuxtLink
        v-else-if="item === 'next'"
        :to="getPageLocation(currentPage + 1)"
        class="pagination-button next"
        :aria-disabled="disabled || currentPage === pageCount ? 'true' : undefined"
        :aria-label="t('component.pagination.next')"
      >
        ›
      </NuxtLink>

      <!-- 页码 -->
      <template v-else-if="item === 'pager'">
        <template
          v-for="(page, pageIndex) in pagerList"
          :key="`${page}-${pageIndex}`"
        >
          <span
            v-if="typeof page === 'string'"
            class="pagination-more"
          >
            ...
          </span>
          <span
            v-else-if="page === currentPage"
            class="pagination-button is-active"
            aria-current="page"
          >
            {{ page }}
          </span>

          <NuxtLink
            v-else
            :to="getPageLocation(page)"
            class="pagination-button"
            :aria-label="t('component.pagination.pageNumber', { page })"
          >
            {{ page }}
          </NuxtLink>
        </template>
      </template>
    </template>
  </nav>
</template>

<style scoped lang="scss">
.app-pagination {
  margin-top: 50rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8rem;
  color: #333;
  font-size: 14rem;
  @media (max-width: 750px) {
    font-size: 12rem;
    margin-top: 32rem;
  }

  &.is-disabled {
    opacity: 0.5;
  }

  &.is-background {
    .pagination-button {
      background: #f4f4f5;
      border: none;

      &.is-active {
        color: #fff;
        background: #00245e;
      }
    }
  }
}

.pagination-spacer {
  flex: 1;
}

.pagination-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30rem;
  height: 30rem;
  outline: 1rem solid #6b6170;
  border-radius: 4rem;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: 0.2s;
  @media (max-width: 750px) {
    min-width: 20rem;
    height: 20rem;
  }
  &.prev,
  &.next {
    font-size: 30rem;
    line-height: 0.7;
    font-weight: 200;
    align-items: flex-start;
    @media (max-width: 750px) {
      font-size: 20rem;
    }
  }

  &:hover:not(.is-active) {
    color: #00245e;
  }

  &.is-active {
    color: #00245e;
    cursor: default;
  }

  &[aria-disabled='true'] {
    color: #c0c4cc;
    cursor: not-allowed;
    pointer-events: none;
  }
}

.pagination-more {
  padding: 0 4rem;
}

.pagination-total {
  white-space: nowrap;
}

.pagination-sizes select,
.pagination-jumper input {
  height: 30rem;
  @media (max-width: 750px) {
    height: 20rem;
  }
  padding: 0 10rem;
  border: 1rem solid #6b6170;
  border-radius: 4rem;
  color: inherit;
  background: transparent;
  /* 1. 清除浏览器默认样式 */
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  position: relative;
  &:focus-visible {
    outline: 1rem solid #040e2c;
  }
}

.pagination-jumper {
  display: flex;
  align-items: center;
  gap: 6rem;

  input {
    @media (max-width: 750px) {
      width: 36rem;
    }

    text-align: center;
  }
}
</style>

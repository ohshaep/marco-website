<script lang="ts" setup>
const props = defineProps(['navList']);
const localePath = useLocalePath();
const { isMobile } = useDevice();

const isLast = (index: number | string) => index === props.navList.length - 1;

function linkProps(item) {
  return { to: localePath(item.path) };
}
</script>

<template>
  <nav
    class="breadcrumb"
    :class="{ pc: !isMobile, mobile: isMobile }"
    aria-label="面包屑导航"
  >
    <ol class="breadcrumb-list">
      <li
        v-for="(item, index) in props.navList"
        :key="item.path || index"
        class="breadcrumb-item"
        :class="{ active: isLast(index) }"
      >
        <nuxt-link
          v-if="!isLast(index) && item.path"
          v-bind="linkProps(item)"
        >
          {{ item.name }}
        </nuxt-link>
        <span v-else>
          {{ item.name }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped lang="scss">
.breadcrumb {
  height: 0;
  position: relative;
  z-index: 2;
  ol {
    list-style: none;
    margin: 0;
  }
  &.pc {
    transform: translateY(120rem);
    width: 1200rem;
    margin-inline: auto;
    font-size: 16rem;
  }
  &.mobile {
    transform: translateY(10rem);
    .breadcrumb-list {
      padding-inline: 16rem;
      width: 100%;
      font-size: 14rem;
    }
  }
  .breadcrumb-list {
    position: absolute;
    display: flex;
    justify-content: flex-start;
    .breadcrumb-item {
      line-height: 1.4;
      color: rgba($color: #fff, $alpha: 0.7);
      a {
        &:hover {
          color: #f0b90b;
          cursor: pointer;
        }
      }

      &:nth-child(n + 2) {
        &::before {
          content: '/';
          margin-inline: 4rem;
          font-size: inherit;
          color: rgba($color: #fff, $alpha: 0.7);
        }
      }
      &:last-child {
        color: #fff;
      }
    }
  }
}
</style>

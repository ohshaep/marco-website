<script setup lang="ts">
import { onMounted, ref } from 'vue';

// 控制 Banner 的显示
const isVisible = ref(false);
const { t } = useI18n();
// 组件挂载后，检查本地存储中是否已经同意过
onMounted(() => {
  const consent = localStorage.getItem('cookie_consent');
  if (consent !== 'true') {
    // 如果没同意过，则显示
    isVisible.value = true;
  }
});

// 点击“接受”
function acceptCookies() {
  // 1. 存储同意状态
  localStorage.setItem('cookie_consent', 'true');
  // 2. 隐藏 Banner
  isVisible.value = false;
  // 3. 此时可以触发统计脚本（如百度统计、Google Analytics 等）
  // loadAnalyticsScripts()
}

// 模拟跳转到 Cookie 政策页面
function goToCookiePolicy() {
  // 如果你有单页面路由：
  // navigateTo('/cookie-policy')
  // 如果是外部链接或新开标签页：
  window.open('/cookie-policy', '_blank');
}
</script>

<template>
  <Transition name="slide-up">
    <div
      v-if="isVisible"
      class="cookie-banner"
    >
      <div class="cookie-container">
        <p class="cookie-text">
          {{ t('navbar.cookie') }}
          <NuxtLink
            href="javascript:void(0)"
            class="cookie-link"
            :to="$localePath('/about/agreement/2')"
          >
            {{ t('navbar.cookie1') }}
          </nuxtlink>
        </p>
        <div class="cookie-actions">
          <!-- 如果有“Cookie设定”弹窗需求，可以加一个次要按钮 -->
          <button
            class="btn-primary"
            @click="acceptCookies"
          >
            接受
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* 如果你项目用了 Tailwind，这部分可以用纯 Tailwind 类名替代 */
.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(14, 24, 44, 0.9); /* 截图中的深蓝色背景 */
  color: #ffffff;
  z-index: 88; /* 确保在最上层 */
  padding: 19rem;
  box-sizing: border-box;
  font-size: 16rem;
  line-height: 1.4;
}

.cookie-container {
  max-width: 1200rem;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 50rem;
}

.cookie-text {
  margin: 0;
  flex: 1;
  color: #d1d5db; /* 稍微灰一点的颜色，提升可读性 */
}

.cookie-link {
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 2rem;
  font-weight: 500;
}

.cookie-link:hover {
  color: #006cf6;
}

.btn-primary {
  transition: none;
  min-width: 96rem;
  font-weight: 500;
  padding: 11rem;
  background: #00245e; /* 截图右侧的深蓝色按钮 */
  color: #ffffff;
  border-radius: 8rem;
  cursor: pointer;
  &:hover {
    background: #006cf6;
    color: #fff;
    opacity: 1;
  }
}

.btn-secondary {
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #4b5563;
}

.btn-primary:hover,
.btn-secondary:hover {
  opacity: 0.8;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .cookie-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 16rem;
  }

  .cookie-actions {
    width: 100%;
    justify-content: flex-end;
  }
}

/* 进场/退场动画 */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>

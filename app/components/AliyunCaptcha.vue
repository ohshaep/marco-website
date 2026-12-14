<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue';

interface AliyunCaptchaInstance {
  show: () => void;
  hide?: () => void;
  destroyCaptcha?: () => void;
}

interface AliyunCaptchaOptions {
  SceneId: string;
  mode: 'popup';
  element: string;
  button: string;
  success: (captchaVerifyParam: string) => void;
  fail: (result: unknown) => void;
  getInstance: (instance: AliyunCaptchaInstance) => void;
  slideStyle?: {
    width: number;
    height: number;
  };
}

declare global {
  interface Window {
    AliyunCaptchaConfig?: {
      region: string;
      prefix: string;
    };
    initAliyunCaptcha?: (options: AliyunCaptchaOptions) => void;
  }
}

const props = withDefaults(
  defineProps<{
    region: string;
    prefix: string;
    sceneId: string;
  }>(),
  {
    region: 'sgp'
  }
);
const emit = defineEmits<{
  success: [captchaVerifyParam: string];
  fail: [result: unknown];
  error: [error: Error];
}>();

const id = useId();
const captchaElementId = `aliyun-captcha-${id}`;
const captchaButtonId = `aliyun-captcha-button-${id}`;

const loading = ref(true);
const captchaInstance = ref<AliyunCaptchaInstance | null>(null);
let initPromise: Promise<boolean> | null = null;
let destroyed = false;

// 页面内复用 SDK 加载过程
let captchaScriptPromise: Promise<void> | null = null;

function loadCaptchaScript(): Promise<void> {
  if (window.initAliyunCaptcha) {
    return Promise.resolve();
  }

  if (captchaScriptPromise) {
    return captchaScriptPromise;
  }

  captchaScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');

    script.src
      = 'https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js';
    script.type = 'text/javascript';
    script.async = true;

    script.onload = () => {
      if (window.initAliyunCaptcha) {
        resolve();
      }
      else {
        reject(new Error('阿里云验证码 SDK 初始化函数不存在'));
      }
    };

    script.onerror = () => {
      reject(new Error('阿里云验证码 SDK 加载失败'));
    };

    document.head.appendChild(script);
  }).catch((error: unknown) => {
    captchaScriptPromise = null;
    throw error;
  });

  return captchaScriptPromise;
}

// 初始化阿里云验证码
function initCaptcha(): Promise<boolean> {
  if (initPromise) {
    return initPromise;
  }

  loading.value = true;

  initPromise = (async () => {
    try {
      window.AliyunCaptchaConfig = {
        region: props.region,
        prefix: props.prefix
      };

      await loadCaptchaScript();

      if (destroyed || !window.initAliyunCaptcha) {
        return false;
      }

      window.initAliyunCaptcha({
        SceneId: props.sceneId,
        mode: 'popup',
        element: `#${captchaElementId}`,
        button: `#${captchaButtonId}`,

        success: (captchaVerifyParam) => {
          console.log(captchaVerifyParam);
          emit('success', captchaVerifyParam);
        },

        fail: (result) => {
          emit('fail', result);
        },

        getInstance: (instance) => {
          captchaInstance.value = instance;
          loading.value = false;
        },

        slideStyle: {
          width: 360,
          height: 40
        }
      });

      // 等待 getInstance 回调
      return await new Promise<boolean>((resolve) => {
        const check = () => {
          if (destroyed) {
            resolve(false);
            return;
          }

          if (captchaInstance.value) {
            resolve(true);
            return;
          }

          setTimeout(check, 50);
        };

        check();
      });
    }
    catch (error) {
      loading.value = false;

      emit(
        'error',
        error instanceof Error ? error : new Error('验证码初始化失败')
      );

      return false;
    }
  })();

  return initPromise;
}

// 主动显示验证码
async function show(): Promise<boolean> {
  if (loading.value || !captchaInstance.value) {
    const ready = await initCaptcha();

    if (!ready || destroyed) {
      return false;
    }
  }

  captchaInstance.value?.show();

  return true;
}
// 重置验证码：销毁旧实例，重新初始化
async function reset(): Promise<boolean> {
  if (destroyed) {
    return false;
  }

  captchaInstance.value?.destroyCaptcha?.();
  captchaInstance.value = null;

  initPromise = null;

  return initCaptcha();
}

defineExpose({
  show,
  reset
});

onMounted(() => {
  initCaptcha();
});

onBeforeUnmount(() => {
  destroyed = true;

  captchaInstance.value?.destroyCaptcha?.();
  captchaInstance.value = null;
});
</script>

<template>
  <div class="aliyun-captcha">
    <!-- 阿里云验证码渲染容器 -->
    <div :id="captchaElementId" />

    <!-- SDK 要求提供的触发元素，由父组件通过 show() 控制弹窗 -->
    <button
      :id="captchaButtonId"
      type="button"
      tabindex="-1"
      aria-hidden="true"
      class="aliyun-captcha__trigger"
    />
  </div>
</template>

<style scoped>
.aliyun-captcha__trigger {
  position: fixed;
  left: -9999rem;
  width: 1rem;
  height: 1rem;
  opacity: 0;
  pointer-events: none;
}
</style>

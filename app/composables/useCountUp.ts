import type { Ref } from 'vue';
import { onMounted, onUnmounted, ref } from 'vue';

interface CountUpOptions {
  duration?: number;
  threshold?: number;
  once?: boolean;
}

export function useCountUp(
  elementRef: Ref<HTMLElement | null>,
  targets: number[],
  { duration = 2000, threshold = 0.3, once = true }: CountUpOptions = {}
) {
  // ✅ 服务端和客户端都初始显示最终值
  const counts = ref(targets.map(v => v));

  let hasStarted = false;
  let observer: IntersectionObserver | null = null;
  let animationId: number | null = null;

  const start = () => {
    // ✅ 开始动画前，先将数值重置为0
    counts.value = targets.map(() => 0);

    const startTime = performance.now();

    const update = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      counts.value = targets.map(target => Math.floor(target * progress));

      if (progress < 1) {
        animationId = requestAnimationFrame(update);
      }
    };

    animationId = requestAnimationFrame(update);
  };

  const resetAndStart = () => {
    if (once && hasStarted)
      return;

    hasStarted = true;
    start();

    if (once && observer) {
      observer.disconnect();
      observer = null;
    }
  };

  onMounted(() => {
    if (!elementRef.value) {
      // 如果没有传入ref，直接开始动画
      if (!once || !hasStarted) {
        resetAndStart();
      }
      return;
    }

    // ✅ 创建 IntersectionObserver，当元素进入视口时触发
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting)
          return;
        resetAndStart();
      },
      { threshold }
    );

    observer.observe(elementRef.value);
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  });

  return {
    counts
  };
}

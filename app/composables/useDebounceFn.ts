// composables/useDebounce.ts
import { onScopeDispose } from 'vue';

export function useDebounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300,
  options: { immediate?: boolean } = {}
) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let isFirstCall = true;

  const debouncedFn = (...args: Parameters<T>) => {
    if (timer)
      clearTimeout(timer);

    // 立即执行逻辑（比如防止频繁点击按钮）
    if (options.immediate && isFirstCall) {
      isFirstCall = false;
      return fn(...args);
    }

    timer = setTimeout(() => {
      fn(...args);
      timer = null;
      isFirstCall = true; // 重置立即执行状态
    }, delay);
  };

  // 核心：在组件/作用域销毁时自动清除定时器
  onScopeDispose(() => {
    if (timer)
      clearTimeout(timer);
  });

  return debouncedFn;
}

import type { Route } from 'vue-router';

export default defineNuxtRouteMiddleware((to, from) => {
  // 定义 prevRoute 的类型为 Route | null
  const prevRoute = useState<Route | null>('prevRoute', () => null);

  // 只有当 from 存在时才赋值
  if (from) {
    prevRoute.value = {
      path: from.path,
      fullPath: from.fullPath,
      name: from.name,
      params: from.params,
      query: from.query
    };
  }
});

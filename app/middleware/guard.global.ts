export default defineNuxtRouteMiddleware(async (to, from) => {
  // 如果路径不是根路径 '/'，并且以 '/' 结尾，则进行重定向
  if (to.path !== '/' && to.path.endsWith('/')) {
    const { path, query, hash } = to;
    // 移除所有末尾的斜杠，如果结果为空则回退到 '/'
    const nextPath = path.replace(/\/+$/, '') || '/';
    const nextRoute = { path: nextPath, query, hash };

    // 使用 301 永久重定向，这对 SEO 最友好
    return navigateTo(nextRoute, { redirectCode: 301 });
  }
});

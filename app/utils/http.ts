// utils/http.ts (建议将文件移动到 utils 目录下)
import { useCookie, useRuntimeConfig } from '#app';
import { ElMessage } from 'element-plus';

// 创建全局的 HTTP 实例
const httpInstance = {
  request: async <T = any>(url: string, options: any = {}): Promise<T> => {
    try {
      const config = useRuntimeConfig();
      const token = useCookie('token');

      // 尝试获取当前语言，如果不在 Vue 上下文中则使用默认值
      let language = 'zh';
      try {
        const nuxtApp = useNuxtApp();

        const locale = nuxtApp.$i18n.locale.value;

        language = locale;
      }
      catch (e: any) {
        // 如果 useI18n 不可用，使用默认值
        console.warn('useI18n is not available in this context, using default language');
      }
      const res = await $fetch<T>(url, {
        baseURL: config.public.apiBase,
        credentials: 'include',
        headers: {
          Language: language,
          Authorization: token.value ? `Bearer ${token.value}` : ''
        },
        ...options
      });

      return res as T;
    }
    catch (error: any) {
      // 统一错误处理
      handleError(error);
      throw error;
    }
  },

  get: <T>(url: string, params?: any) => httpInstance.request<T>(url, { method: 'GET', params }),

  post: <T>(url: string, body?: any) => httpInstance.request<T>(url, { method: 'POST', body }),

  put: <T>(url: string, body?: any) => httpInstance.request<T>(url, { method: 'PUT', body }),

  delete: <T>(url: string, params?: any) =>
    httpInstance.request<T>(url, { method: 'DELETE', params })
};

// 错误统一处理
function handleError(error: any) {
  const status = error?.status;
  const errorMessage = error?.data?.message || '请求超时';

  if (status === 401) {
    // token失效
    const token = useCookie('token');
    token.value = null;
    ElMessage.warning('登录已过期，请重新登录');
    navigateTo('/login');
  }
  else if (status === 500) {
    ElMessage.error('服务器错误');
  }
  else {
    ElMessage.error(errorMessage);
  }
}

// 导出 HTTP 实例
export default httpInstance;

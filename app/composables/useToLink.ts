export function useToLink() {
  const config = useRuntimeConfig().public;
  function toUser() {
    window.open(config.NUXT_PUBLIC_USER_BASE_URL, '_blank');
  }
  function toService() {
    window.open(config.NUXT_PUBLIC_BASE_SERVICE, '_blank');
  }
  return { toUser, toService };
}

import { getRequestHeader, getRequestIP, type H3Event } from "h3";

/**
 * Traefik appends the real client after any prior X-Forwarded-For values, so
 * the last entry is the one set by the proxy. Falls back to the socket address.
 */
function getClientIp(event: H3Event): string | undefined {
  const header = getRequestHeader(event, "x-forwarded-for");
  if (header) {
    const parts = header
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const nearest = parts[parts.length - 1];
    if (nearest) return nearest;
  }
  return getRequestIP(event) || undefined;
}

export default defineNuxtPlugin(() => {
  const authStore = useAuthStore();
  const patronStore = usePatronStore();
  const nuxtApp = useNuxtApp();
  const runtimeConfig = useRuntimeConfig();

  // const devLoggedIn = useCookie("xmrchat-dev-logged-in");

  nuxtApp.$axios.interceptors.request.use((config) => {
    // different base url when on production and server side
    if (import.meta.server) {
      if (process.env.NODE_ENV === "production") {
        config.baseURL = runtimeConfig.public.apiServerSideBaseUrl;
      }

      // Forward the browser IP for throttling.
      // Nest trust proxy reads this as req.ip.
      const event = useRequestEvent(nuxtApp);
      const clientIp = event ? getClientIp(event) : undefined;
      if (clientIp) {
        config.headers["X-Forwarded-For"] = clientIp;
      }
    }

    config.headers.Authorization = `Bearer ${authStore.state.token}`;
    if (patronStore.token) config.headers["X-Patron-Token"] = patronStore.token;
    config.headers["Accept-Language"] = nuxtApp.$i18n.locale.value;

    return config;
  });

  nuxtApp.$axios.interceptors.response.use(
    (res) => {
      // API responds with error object when there is error but does not fail the request
      const data = res.data;
      if (!data || data.error) {
        return Promise.reject({
          message: data.error,
        });
      }
      return res;
    },
    (error) => {
      if (error?.response?.status === 403 && authStore.isLoggedIn)
        authStore.logout();
      return Promise.reject(error);
    },
  );
});

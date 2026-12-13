import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import type { components } from "@/types/generated";

type TokenRefreshRequest = components["schemas"]["TokenRefreshRequest"];
type TokenRefreshResponse = components["schemas"]["TokenRefreshResponse"];

const TOKEN_KEY = "amrach.token";
const REFRESH_KEY = "amrach.refresh";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
  set: (token: string, remember: boolean) => {
    tokenStore.clear();
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  },
  getRefresh: () =>
    localStorage.getItem(REFRESH_KEY) ?? sessionStorage.getItem(REFRESH_KEY),
  setRefresh: (refresh: string, remember: boolean) => {
    (remember ? localStorage : sessionStorage).setItem(REFRESH_KEY, refresh);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  },
};

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- Refresh coordination ---
let isRefreshing = false;
let pendingQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

function flushQueue(error: unknown, token: string | null) {
  for (const p of pendingQueue) {
    if (error) p.reject(error);
    else if (token) p.resolve(token);
  }
  pendingQueue = [];
}

function isAuthEndpoint(url: string | undefined): boolean {
  if (!url) return false;
  return (
    url.includes("/Auth/login") ||
    url.includes("/Auth/logout") ||
    url.includes("/Auth/refresh-token") ||
    url.includes("/Auth/register") ||
    url.includes("/Auth/forgot-password") ||
    url.includes("/Auth/reset-password")
  );
}

apiClient.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;
    const status = error.response?.status;

    if (
      status !== 401 ||
      !original ||
      isAuthEndpoint(original.url) ||
      original._retry
    ) {
      if (status === 401 && original && !isAuthEndpoint(original.url)) {
        window.dispatchEvent(new Event("auth:verify"));
      }
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingQueue.push({
          resolve: (token) => {
            original.headers.Authorization = `Bearer ${token}`;
            resolve(apiClient(original));
          },
          reject,
        });
      });
    }

    original._retry = true;
    isRefreshing = true;

    try {
      const refresh = tokenStore.getRefresh();
      if (!refresh) throw error;

      const body: TokenRefreshRequest = { refreshToken: refresh };
      const { data } = await axios.post<TokenRefreshResponse>(
        `${import.meta.env.VITE_API_BASE_URL}/api/Auth/refresh-token`,
        body
      );

      if (!data.token) throw new Error("Refresh response missing token");

      const remember = !!localStorage.getItem(TOKEN_KEY);
      tokenStore.set(data.token, remember);
      if (data.refreshToken) tokenStore.setRefresh(data.refreshToken, remember);

      flushQueue(null, data.token);

      original.headers.Authorization = `Bearer ${data.token}`;
      return apiClient(original);
    } catch (refreshErr) {
      flushQueue(refreshErr, null);
      tokenStore.clear();
      window.dispatchEvent(new Event("auth:logout"));
      return Promise.reject(refreshErr);
    } finally {
      isRefreshing = false;
    }
  }
);

export function extractApiError(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as
      | {
          message?: string;
          title?: string;
          detail?: string;
          errors?: Record<string, string[]>;
        }
      | undefined;
    if (data?.errors) {
      const firstError = Object.values(data.errors)[0]?.[0];
      if (firstError) return firstError;
    }
    return (
      data?.detail ||
      data?.message ||
      data?.title ||
      err.message ||
      "Request failed"
    );
  }
  return err instanceof Error ? err.message : "Unknown error";
}
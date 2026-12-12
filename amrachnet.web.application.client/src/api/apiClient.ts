import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const TOKEN_KEY = "amrach.token";
const REFRESH_KEY = "amrach.refresh";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
  set: (token: string, remember: boolean) => {
    tokenStore.clear();
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  },
  getRefresh: () => localStorage.getItem(REFRESH_KEY) ?? sessionStorage.getItem(REFRESH_KEY),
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

apiClient.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      const url = error.config?.url ?? "";
      // Don't verify for auth endpoints — their 401s are legitimate
      if (!url.includes("/Auth/login") && !url.includes("/Auth/logout")) {
        // Ask AuthContext to verify via /me before clearing session
        window.dispatchEvent(new Event("auth:verify"));
      }
    }
    return Promise.reject(error);
  }
);

export function extractApiError(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as {
      message?: string;
      title?: string;
      detail?: string;
      errors?: Record<string, string[]>;
    } | undefined;
    // .NET ProblemDetails: prefer detail, then validation errors, then message/title
    if (data?.errors) {
      const firstError = Object.values(data.errors)[0]?.[0];
      if (firstError) return firstError;
    }
    return data?.detail || data?.message || data?.title || err.message || "Request failed";
  }
  return err instanceof Error ? err.message : "Unknown error";
}
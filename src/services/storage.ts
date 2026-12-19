import { DEFAULT_API_BASE_URL } from "../config/env";

const KEYS = {
  baseUrl: "api_base_url",
  token: "auth_token",
} as const;

export const storage = {
  getBaseUrl(): string {
    const saved = localStorage.getItem(KEYS.baseUrl)?.trim();
    return (saved || DEFAULT_API_BASE_URL).replace(/\/+$/, "");
  },

  setBaseUrl(url: string): void {
    localStorage.setItem(KEYS.baseUrl, url.trim().replace(/\/+$/, ""));
  },

  getToken(): string | null {
    return localStorage.getItem(KEYS.token);
  },

  setToken(token: string): void {
    localStorage.setItem(KEYS.token, token);
  },

  clearToken(): void {
    localStorage.removeItem(KEYS.token);
  },
};
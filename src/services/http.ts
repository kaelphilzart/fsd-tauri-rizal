import type { ApiError } from "../types";
import { storage } from "./storage";

type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  onUnauthorized = handler;
}

interface RequestOptions extends Omit<RequestInit, "headers"> {
  auth?: boolean;
  baseUrlOverride?: string;
  headers?: Record<string, string>;
}

export async function httpRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { auth = true, baseUrlOverride, headers = {}, ...rest } = options;
  const baseUrl = (baseUrlOverride ?? storage.getBaseUrl()).replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  const mergedHeaders: Record<string, string> = {
    Accept: "application/json",
    ...(rest.body ? { "Content-Type": "application/json" } : {}),
    ...headers,
  };

  if (auth) {
    const token = storage.getToken();
    if (token) {
      mergedHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    ...rest,
    headers: mergedHeaders,
  });

  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) {
      storage.clearToken();
      onUnauthorized?.();
    }

    const err = new Error(
      (data as { message?: string } | null)?.message || `HTTP ${response.status}`,
    ) as ApiError;
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data as T;
}
const rawDefaultUrl = import.meta.env.API_SERVICE_MONITORING ?? "http://127.0.0.1:8000";

export const DEFAULT_API_BASE_URL = rawDefaultUrl.replace(/\/+$/, "");
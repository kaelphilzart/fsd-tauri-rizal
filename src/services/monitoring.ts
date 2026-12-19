import type { MetricsResponse, PingResponse } from "../types";
import { httpRequest } from "./http";

export const monitoringService = {
  ping(baseUrlOverride?: string): Promise<PingResponse> {
    return httpRequest<PingResponse>("/api/ping", {
      auth: false,
      baseUrlOverride,
    });
  },

  getMetrics(signal?: AbortSignal): Promise<MetricsResponse> {
    return httpRequest<MetricsResponse>("/api/metrics", { signal });
  },
};
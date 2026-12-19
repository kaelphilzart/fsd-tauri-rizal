export interface MetricRow {
  id: number;
  node_id: string;
  collected_at: string;
  cpu_usage_pct: number;
  ram_total_bytes: number;
  ram_used_bytes: number;
  ram_used_pct: number;
  disk_path: string;
  disk_total_bytes: number;
  disk_used_bytes: number;
  disk_used_pct: number;
}

export interface MetricFilters {
  node_id?: string | null;
  disk_path?: string | null;
  limit?: number;
}

export interface DiskSummary {
  totalGB: number;
  usedGB: number;
  freeGB: number;
  usedPct: number;
  freePct: number;
}

export interface PingResponse {
  ok?: boolean;
  status?: string;
  message?: string;
}

export interface MetricsResponse {
  data: MetricRow[];
  latest?: MetricRow | null;
}

export interface ApiError extends Error {
  status: number;
  data?: unknown;
}
import { computed, onUnmounted, ref } from "vue";
import type { ApiError, DiskSummary, MetricFilters, MetricRow } from "../types";
import { monitoringService } from "../services/monitoring";

const BYTES_PER_GB = 1024 ** 3;

interface MetricsResponsePayload {
  metrics?: MetricRow[];
  data?: MetricRow[];
  latest?: MetricRow | null;
}

export function formatGB(bytes: number): string {
  const value = Number(bytes);
  if (!Number.isFinite(value)) return "0.00 GB";
  return `${(value / BYTES_PER_GB).toFixed(2)} GB`;
}

export function formatFullWib(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export function formatChartTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function toDiskSummary(row: MetricRow | null): DiskSummary | null {
  if (!row) return null;

  const totalBytes = Math.max(Number(row.disk_total_bytes) || 0, 0);
  const usedBytes = Math.min(Math.max(Number(row.disk_used_bytes) || 0, 0), totalBytes);
  const totalGB = Number((totalBytes / BYTES_PER_GB).toFixed(2));
  const usedGB = Number((usedBytes / BYTES_PER_GB).toFixed(2));
  const freeGB = Number(Math.max(0, totalGB - usedGB).toFixed(2));

  const rawPct = Number(row.disk_used_pct);
  const computedPct = totalBytes > 0 ? (usedBytes / totalBytes) * 100 : 0;
  const usedPct = Number(
    Math.min(Math.max(Number.isFinite(rawPct) ? rawPct : computedPct, 0), 100).toFixed(1),
  );
  const freePct = Number(Math.max(0, 100 - usedPct).toFixed(1));

  return { totalGB, usedGB, freeGB, usedPct, freePct };
}

function applyFilters(rows: MetricRow[], filters: MetricFilters): MetricRow[] {
  let result = [...rows];

  if (filters.node_id) {
    result = result.filter((row) => row.node_id === filters.node_id);
  }

  if (filters.disk_path) {
    result = result.filter((row) => row.disk_path === filters.disk_path);
  }

  if (typeof filters.limit === "number" && filters.limit > 0) {
    result = result.slice(0, filters.limit);
  }

  return result;
}

export function useMetrics(initialFilters: MetricFilters = { limit: 50 }) {
  const rawRows = ref<MetricRow[]>([]);
  const filters = ref<MetricFilters>({ ...initialFilters });
  const refreshing = ref(false);
  const error = ref<string | null>(null);
  const lastUpdatedAt = ref<string | null>(null);

  let timerId: ReturnType<typeof setInterval> | null = null;
  let activeController: AbortController | null = null;

  // Urutan terbaru -> terlama untuk kartu/tabel; chart bisa membalik sendiri bila butuh kronologis
  const rows = computed<MetricRow[]>(() => applyFilters(rawRows.value, filters.value));
  const latest = computed<MetricRow | null>(() => rows.value[0] ?? null);
  const diskSummary = computed<DiskSummary | null>(() => toDiskSummary(latest.value));
  const loading = computed(() => refreshing.value && rawRows.value.length === 0);

  function setFilters(next: MetricFilters): void {
    filters.value = { ...filters.value, ...next };
  }

  async function fetchOnce(): Promise<void> {
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;

    refreshing.value = true;

    try {
      const res = (await monitoringService.getMetrics(
        controller.signal,
      )) as unknown as MetricsResponsePayload;
      if (controller.signal.aborted) return;

      const list = Array.isArray(res.metrics)
        ? res.metrics
        : Array.isArray(res.data)
          ? res.data
          : [];

      const ordered = [...list].sort((a, b) => {
        const timeDiff =
          new Date(b.collected_at).getTime() - new Date(a.collected_at).getTime();
        return timeDiff !== 0 ? timeDiff : b.id - a.id;
      });

      const latestItem = res.latest ?? null;
      rawRows.value = latestItem
        ? [latestItem, ...ordered.filter((item) => item.id !== latestItem.id)]
        : ordered;

      error.value = null;
      lastUpdatedAt.value = new Date().toISOString();
    } catch (err) {
      if (controller.signal.aborted) return;

      const apiErr = err as Partial<ApiError> | null;
      if (apiErr?.status === 401) {
        stopPolling();
        return;
      }

      error.value = apiErr?.message || "Gagal mengambil data metrik";
    } finally {
      if (!controller.signal.aborted) {
        refreshing.value = false;
      }
    }
  }

  function startPolling(intervalMs = 60000): void {
    stopPolling();
    void fetchOnce();
    timerId = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      void fetchOnce();
    }, intervalMs);
  }

  function stopPolling(): void {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    activeController?.abort();
    activeController = null;
    refreshing.value = false;
  }

  onUnmounted(() => {
    stopPolling();
  });

  return {
    rows,
    latest,
    diskSummary,
    filters,
    loading,
    refreshing,
    error,
    lastUpdatedAt,
    setFilters,
    fetchOnce,
    startPolling,
    stopPolling,
  };
}
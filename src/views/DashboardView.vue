<script setup lang="ts">
import { computed, onMounted } from "vue";
import CpuRamHistoryChart from "../components/monitoring/CpuRamHistoryChart.vue";
import DiskUsageCard from "../components/monitoring/DiskUsageCard.vue";
import MetricsHistoryTable from "../components/monitoring/MetricsHistoryTable.vue";
import { formatFullWib, formatGB, useMetrics } from "../composables/useMetrics";

const {
  rows,
  latest,
  diskSummary,
  loading,
  refreshing,
  error,
  lastUpdatedAt,
  fetchOnce,
  startPolling,
} = useMetrics({ limit: 30 });

const cpuUsage = computed(() =>
  Math.min(Math.max(Number(latest.value?.cpu_usage_pct) || 0, 0), 100),
);
const ramUsage = computed(() =>
  Math.min(Math.max(Number(latest.value?.ram_used_pct) || 0, 0), 100),
);

onMounted(() => startPolling());
</script>

<template>
  <section>
    <div class="page-heading">
      <div>
        <p class="eyebrow">System overview</p>
        <h1>Dashboard</h1>
        <p>Monitor kondisi perangkat dan penggunaan resource secara real-time.</p>
      </div>
      <button
        type="button"
        class="refresh-button"
        :class="{ 'is-loading': refreshing }"
        :disabled="refreshing"
        @click="() => void fetchOnce()"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 7v5h-5M4 17v-5h5m-4.1-2A7.5 7.5 0 0 1 18 7l2 5M4 12l2 5a7.5 7.5 0 0 0 13.1-3" />
        </svg>
        Refresh
      </button>
    </div>

    <div v-if="error" class="status-banner" role="alert">
      <span aria-hidden="true">!</span>
      <div>
        <strong>
          {{ latest ? "Gagal memperbarui data terbaru" : "Data monitoring belum tersedia" }}
        </strong>
        {{ error }} Pastikan service API berjalan dan URL-nya benar di Settings.
      </div>
    </div>
    <div v-else-if="!latest && !loading" class="status-banner status-banner--success">
      <span aria-hidden="true">i</span>
      <div>
        <strong>Menunggu data pertama</strong>
        Belum ada metrik yang diterima. Dashboard akan memperbarui data secara otomatis.
      </div>
    </div>

    <div class="metric-grid">
      <article class="metric-card metric-card--cpu">
        <div class="metric-card-top">
          <span class="metric-label">CPU usage</span>
          <span class="metric-symbol metric-symbol--blue">CPU</span>
        </div>
        <div class="metric-value">{{ cpuUsage.toFixed(1) }}%</div>
        <div class="metric-caption">
          <span>{{ latest?.node_id || "Node belum terhubung" }}</span>
          <span>{{ latest ? formatFullWib(latest.collected_at) : "Menunggu data" }}</span>
        </div>
        <div class="metric-track"><span :style="{ width: `${cpuUsage}%` }" /></div>
      </article>

      <article class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Memory usage</span>
          <span class="metric-symbol">RAM</span>
        </div>
        <div class="metric-value">{{ ramUsage.toFixed(1) }}%</div>
        <div class="metric-caption">
          <span>{{ latest ? `${formatGB(latest.ram_used_bytes)} used` : "Menunggu data" }}</span>
          <span>{{ latest ? `${formatGB(latest.ram_total_bytes)} total` : "—" }}</span>
        </div>
        <div class="metric-track"><span :style="{ width: `${ramUsage}%` }" /></div>
      </article>

      <article class="metric-card metric-card--disk">
        <div class="metric-card-top">
          <span class="metric-label">Disk usage</span>
          <span class="metric-symbol metric-symbol--amber">SSD</span>
        </div>
        <div class="metric-value">{{ diskSummary?.usedPct.toFixed(1) || "0.0" }}%</div>
        <div class="metric-caption">
          <span>{{ latest?.disk_path || "Drive belum terhubung" }}</span>
          <span>{{ diskSummary ? `${diskSummary.freeGB.toFixed(1)} GB free` : "Menunggu data" }}</span>
        </div>
        <div class="metric-track"><span :style="{ width: `${diskSummary?.usedPct || 0}%` }" /></div>
      </article>
    </div>

    <div class="dashboard-grid">
      <CpuRamHistoryChart :metrics="rows" />
      <DiskUsageCard v-if="diskSummary" :summary="diskSummary" />
      <article v-else class="panel-card">
        <div class="panel-heading">
          <div>
            <h2>Disk capacity</h2>
            <p>Menunggu data disk dari node.</p>
          </div>
        </div>
        <div class="table-empty">Belum ada data kapasitas disk.</div>
      </article>
    </div>

    <MetricsHistoryTable :rows="rows" />
    <p v-if="lastUpdatedAt" class="field-help" style="text-align: right; margin-top: 10px">
      Data diperbarui {{ formatFullWib(lastUpdatedAt) }} &middot; polling setiap 5 detik
    </p>
  </section>
</template>
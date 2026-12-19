<script setup lang="ts">
import { formatFullWib, formatGB } from '@/composables/useMetrics';
import type { MetricRow } from '@/types';

defineProps<{
    rows: MetricRow[];
}>();
</script>

<template>
    <article class="panel-card">
        <div class="panel-heading">
            <div>
                <h2>Recent readings</h2>
                <p>Riwayat metrik terbaru dari perangkat</p>
            </div>
            <span class="metric-label">{{ rows.length }} records</span>
        </div>
        <div class="overflow-x-auto">
            <table class="metrics-table">
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Node</th>
                        <th>CPU</th>
                        <th>Memory used / total</th>
                        <th>RAM</th>
                        <th>Disk used / total</th>
                        <th>Disk</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in rows" :key="row.id">
                        <td>
                            {{ formatFullWib(row.collected_at) }}
                        </td>
                        <td>
                            {{ row.node_id }}
                        </td>
                        <td>{{ Number(row.cpu_usage_pct).toFixed(1) }}%</td>
                        <td>
                            {{ formatGB(row.ram_used_bytes) }} / {{ formatGB(row.ram_total_bytes) }}
                        </td>
                        <td>{{ Number(row.ram_used_pct).toFixed(1) }}%</td>
                        <td>
                            {{ formatGB(row.disk_used_bytes) }} / {{ formatGB(row.disk_total_bytes) }}
                        </td>
                        <td>{{ Number(row.disk_used_pct).toFixed(1) }}%</td>
                    </tr>
                    <tr v-if="rows.length === 0">
                        <td colspan="7" class="table-empty">
                            Belum ada data metrik. Pastikan agent dan API sudah berjalan.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </article>
</template>
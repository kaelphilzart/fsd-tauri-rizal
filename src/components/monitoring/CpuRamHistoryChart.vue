<script setup lang="ts">
import { computed } from 'vue';
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Filler,
    type ChartOptions,
} from 'chart.js';
import { Line } from 'vue-chartjs';
import { formatChartTime } from '@/composables/useMetrics';
import type { MetricRow } from '@/types';

ChartJS.register(
    Title,
    Tooltip,
    Legend,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Filler,
);

const props = defineProps<{
    metrics: MetricRow[];
}>();

const chartData = computed(() => ({
    labels: props.metrics.map((m) => formatChartTime(m.collected_at)),
    datasets: [
        {
            label: 'CPU (%)',
            data: props.metrics.map((m) => Number(m.cpu_usage_pct)),
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.12)',
            tension: 0.35,
            fill: true,
        },
        {
            label: 'RAM (%)',
            data: props.metrics.map((m) => Number(m.ram_used_pct)),
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            tension: 0.35,
            fill: true,
        },
    ],
}));

const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    scales: {
        y: {
            beginAtZero: true,
            max: 100,
            ticks: { callback: (val) => `${val}%` },
        },
    },
    plugins: {
        legend: { position: 'top' },
        tooltip: {
            callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${Number(ctx.parsed.y ?? 0).toFixed(1)}%`,
            },
        },
    },
};
</script>

<template>
    <article class="panel-card">
        <div class="panel-heading">
            <div>
                <h2>CPU & memory activity</h2>
                <p>Penggunaan resource dari waktu ke waktu</p>
            </div>
            <span class="metric-label">{{ metrics.length }} readings</span>
        </div>
        <div class="chart-area">
            <Line :data="chartData" :options="chartOptions" />
        </div>
    </article>
</template>
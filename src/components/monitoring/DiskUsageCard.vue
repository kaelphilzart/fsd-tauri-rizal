<script setup lang="ts">
import { computed } from 'vue';
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    type ChartOptions,
} from 'chart.js';
import { Doughnut } from 'vue-chartjs';
import type { DiskSummary } from '@/types';

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const props = defineProps<{
    summary: DiskSummary;
}>();

const chartData = computed(() => ({
    labels: ['Terpakai', 'Tersedia'],
    datasets: [
        {
            data: [
                Number(props.summary.usedGB.toFixed(2)),
                Number(props.summary.freeGB.toFixed(2)),
            ],
            backgroundColor: ['#f59e0b', 'rgba(148, 163, 184, 0.25)'],
            borderWidth: 0,
        },
    ],
}));

const chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
        legend: { position: 'bottom' },
        tooltip: {
            callbacks: {
                label: (ctx) => {
                    const gb = Number(ctx.parsed ?? 0).toFixed(2);
                    const total = props.summary.totalGB;
                    const pct = total > 0 ? ((Number(ctx.parsed ?? 0) / total) * 100).toFixed(1) : '0.0';
                    return `${ctx.label}: ${gb} GB (${pct}%)`;
                },
            },
        },
    },
};
</script>

<template>
    <article class="panel-card">
        <div class="panel-heading">
            <div>
                <h2>Disk capacity</h2>
                <p>Total {{ summary.totalGB.toFixed(2) }} GB</p>
            </div>
        </div>

        <div class="chart-area chart-area--disk">
            <Doughnut :data="chartData" :options="chartOptions" />
            <div class="chart-center-label">
                <strong>{{ summary.usedPct.toFixed(1) }}%</strong>
                <span>Used</span>
            </div>
        </div>

        <div class="disk-legend">
            <div>
                <span>Used</span>
                <strong>{{ summary.usedGB.toFixed(2) }} GB ({{ summary.usedPct.toFixed(1) }}%)</strong>
            </div>
            <div>
                <span>Available</span>
                <strong>{{ summary.freeGB.toFixed(2) }} GB ({{ summary.freePct.toFixed(1) }}%)</strong>
            </div>
        </div>
    </article>
</template>
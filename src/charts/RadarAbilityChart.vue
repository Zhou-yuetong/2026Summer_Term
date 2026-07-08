<template>
  <BasePanel>
    <div class="panel-title">能力雷达</div>
    <div ref="chartRef" class="chart-container"></div>
  </BasePanel>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { RadarItem } from '@/types/dashboard';
import BasePanel from '@/components/BasePanel.vue';

const props = defineProps<{ data: RadarItem[] }>();
const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

const renderChart = () => {
  if (!chart) return;
  chart.setOption({
    tooltip: { show: true },
    radar: {
      indicator: props.data.map((item) => ({ name: item.name, max: 100 })),
      axisLine: { lineStyle: { color: 'rgba(79, 211, 255, 0.3)' } },
      splitLine: { lineStyle: { color: 'rgba(79, 211, 255, 0.18)' } },
      splitArea: { areaStyle: { color: ['transparent', 'rgba(26, 68, 130, 0.2)'] } },
      name: { color: '#9fb4ff' }
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: props.data.map((item) => item.value),
            name: '能力评分',
            areaStyle: { color: 'rgba(79, 211, 255, 0.2)' },
            lineStyle: { color: '#4fd3ff' },
            itemStyle: { color: '#4fd3ff' }
          }
        ]
      }
    ]
  });
};

onMounted(() => {
  if (chartRef.value) {
    chart = echarts.init(chartRef.value);
    renderChart();
  }
});

watch(
  () => props.data,
  () => {
    renderChart();
  }
);

onBeforeUnmount(() => {
  chart?.dispose();
});
</script>

<style scoped>
.chart-container {
  width: 100%;
  min-height: 320px;
}
.panel-title {
  color: #b6d5ff;
  font-size: 1.1rem;
  margin-bottom: 16px;
}
</style>

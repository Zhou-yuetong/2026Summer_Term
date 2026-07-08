<template>
  <BasePanel className="line-chart-panel">
    <div class="panel-title">访问趋势</div>
    <div ref="chartRef" class="chart-container"></div>
  </BasePanel>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { TrendPoint } from '@/types/dashboard';
import BasePanel from '@/components/BasePanel.vue';

const props = defineProps<{ data: TrendPoint[] }>();
const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

const renderChart = () => {
  if (!chart || !props.data.length) return;
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(3,19,52,0.9)'
    },
    xAxis: {
      type: 'category',
      data: props.data.map((item) => item.time),
      axisLine: { lineStyle: { color: '#5470c6' } },
      axisLabel: { color: '#9fb4ff' }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#5470c6' } },
      splitLine: { lineStyle: { color: 'rgba(84,112,198,0.18)' } },
      axisLabel: { color: '#9fb4ff' }
    },
    series: [
      {
        data: props.data.map((item) => item.value),
        type: 'line',
        smooth: true,
        lineStyle: { color: '#4fd3ff', width: 3 },
        areaStyle: { color: 'rgba(79,211,255,0.2)' }
      }
    ]
  };
  chart.setOption(option);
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

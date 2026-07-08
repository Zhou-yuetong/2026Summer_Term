<template>
  <BasePanel>
    <div class="panel-title">城市排名</div>
    <div ref="chartRef" class="chart-container"></div>
  </BasePanel>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { RankingItem } from '@/types/dashboard';
import BasePanel from '@/components/BasePanel.vue';

const props = defineProps<{ data: RankingItem[] }>();
const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

const renderChart = () => {
  if (!chart) return;
  chart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(84,112,198,0.18)' } },
      axisLabel: { color: '#9fb4ff' }
    },
    yAxis: {
      type: 'category',
      data: props.data.map((item) => item.city),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#9fb4ff' }
    },
    series: [
      {
        type: 'bar',
        data: props.data.map((item) => item.value),
        itemStyle: { color: '#4dd9ff' },
        barWidth: '40%'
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

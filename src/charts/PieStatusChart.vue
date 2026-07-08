<template>
  <BasePanel>
    <div class="panel-title">分类占比</div>
    <div ref="chartRef" class="chart-container"></div>
  </BasePanel>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { CategoryItem } from '@/types/dashboard';
import BasePanel from '@/components/BasePanel.vue';

const props = defineProps<{ data: CategoryItem[] }>();
const chartRef = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

const renderChart = () => {
  if (!chart) return;
  chart.setOption({
    tooltip: { trigger: 'item' },
    legend: { top: 'bottom', textStyle: { color: '#9fb4ff' } },
    series: [
      {
        type: 'pie',
        radius: ['48%', '70%'],
        center: ['50%', '45%'],
        label: { color: '#ffffff', formatter: '{b}\n{d}%' },
        itemStyle: { borderColor: '#0c1a3a', borderWidth: 2 },
        data: props.data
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

<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
} from 'echarts/components'
import VChart from 'vue-echarts'
import { computed } from 'vue'
import type { TrendPoint } from '../../../mocks/dashboardMock'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, LegendComponent, TitleComponent])

const props = defineProps<{ data: TrendPoint[] }>()

const option = computed(() => ({
  title: { text: '访问趋势', left: 'center', textStyle: { color: '#e8ffe8' } },
  tooltip: { trigger: 'axis' },
  legend: { data: ['访问量'], textStyle: { color: '#8fe7b7' } },
  xAxis: {
    type: 'category',
    data: props.data.map((item) => item.label),
    axisLine: { lineStyle: { color: '#315b45' } },
    axisLabel: { color: '#8fe7b7' },
  },
  yAxis: {
    type: 'value',
    axisLine: { lineStyle: { color: '#315b45' } },
    axisLabel: { color: '#8fe7b7' },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
  },
  series: [
    {
      name: '访问量',
      type: 'line',
      smooth: true,
      data: props.data.map((item) => item.value),
      lineStyle: { color: '#4ade80' },
      areaStyle: { color: 'rgba(74, 222, 128, 0.16)' },
      symbol: 'circle',
      symbolSize: 6,
    },
  ],
}))
</script>

<template>
  <div class="chart-container">
    <VChart :option="option" autoresize class="chart" />
  </div>
</template>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 220px;
  border-radius: 18px;
  background: rgba(6, 18, 37, 0.8);
  border: 1px solid rgba(74, 222, 128, 0.16);
  padding: 12px;
}

.chart {
  width: 100%;
  height: 100%;
}
</style>

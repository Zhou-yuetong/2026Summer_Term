<script setup lang="ts">
import { graphic, use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { TooltipComponent, GridComponent, TitleComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { computed } from 'vue'
import type { RankingItem } from '../../../mocks/dashboardMock'

use([CanvasRenderer, BarChart, TooltipComponent, GridComponent, TitleComponent])

const props = defineProps<{ data: RankingItem[] }>()

const option = computed(() => ({
  title: { text: '城市排名', left: 'center', textStyle: { color: '#e8ffe8' } },
  tooltip: { trigger: 'axis' },
  grid: { left: '8%', right: '4%', bottom: '5%', top: '18%' },
  xAxis: {
    type: 'value',
    axisLine: { lineStyle: { color: '#315b45' } },
    axisLabel: { color: '#8fe7b7' },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
  },
  yAxis: {
    type: 'category',
    data: props.data.map((item) => item.city),
    axisLine: { lineStyle: { color: '#315b45' } },
    axisLabel: { color: '#8fe7b7' },
  },
  series: [
    {
      type: 'bar',
      data: props.data.map((item) => item.value),
      itemStyle: {
        color: new graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#4ade80' },
          { offset: 1, color: '#16a34a' },
        ]),
      },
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

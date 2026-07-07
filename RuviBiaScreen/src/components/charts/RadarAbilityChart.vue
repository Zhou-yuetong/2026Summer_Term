<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { RadarChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent, RadarComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { computed } from 'vue'
import type { RadarItem } from '../../../mocks/dashboardMock'

use([CanvasRenderer, RadarChart, RadarComponent, TooltipComponent, LegendComponent])

const props = defineProps<{ data: RadarItem[] }>()

const option = computed(() => {
  const indicators = props.data.length
    ? props.data.map((item) => ({ name: item.name, max: 100 }))
    : [{ name: '暂无数据', max: 100 }]
  const values = props.data.length ? props.data.map((item) => item.value) : [0]

  return {
    tooltip: { trigger: 'item' },
    radar: {
      indicator: indicators,
      radius: '65%',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
    },
    series: [
      {
        name: '能力得分',
        type: 'radar',
        data: [{ value: values, name: '当前评分' }],
        areaStyle: { color: 'rgba(74, 222, 128, 0.24)' },
        lineStyle: { color: '#4ade80' },
        symbol: 'circle',
        symbolSize: 6,
      },
    ],
  }
})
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

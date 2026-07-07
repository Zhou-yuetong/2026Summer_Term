<script setup lang="ts">
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent, TitleComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { computed } from 'vue'
import type { CategoryItem } from '../../../mocks/dashboardMock'

use([CanvasRenderer, PieChart, TooltipComponent, LegendComponent, TitleComponent])

const props = defineProps<{ data: CategoryItem[] }>()

const option = computed(() => ({
  title: { text: '分类占比', left: 'center', textStyle: { color: '#e8ffe8' } },
  tooltip: { trigger: 'item' },
  legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#8fe7b7' } },
  series: [
    {
      name: '分类占比',
      type: 'pie',
      radius: ['35%', '70%'],
      data: props.data.map((item) => ({
        name: item.name,
        value: item.value,
      })),
      emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } },
      color: ['#4ade80', '#34d399', '#2dd4bf', '#86efac'],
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

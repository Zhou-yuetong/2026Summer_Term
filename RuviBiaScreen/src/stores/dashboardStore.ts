import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { dashboardService } from '../services/dashboardService'
import type { DashboardMockData } from '../../mocks/dashboardMock'

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardMockData | null>(null)
  const loading = ref(false)

  const summaryMetrics = computed(() => data.value?.summaryMetrics)
  const trendData = computed(() => data.value?.trendData ?? [])
  const categoryData = computed(() => data.value?.categoryData ?? [])
  const rankingData = computed(() => data.value?.rankingData ?? [])
  const radarData = computed(() => data.value?.radarData ?? [])
  const activityList = computed(() => data.value?.activityList ?? [])

  const fetchDashboard = async () => {
    loading.value = true
    try {
      data.value = await dashboardService.fetchDashboard()
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    summaryMetrics,
    trendData,
    categoryData,
    rankingData,
    radarData,
    activityList,
    fetchDashboard,
  }
})

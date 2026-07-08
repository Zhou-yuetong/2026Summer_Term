import { defineStore } from 'pinia';
import { fetchDashboardData } from '@/services/dashboardService';
import { logger } from '@/logs/logger';
import { CategoryItem, DashboardData, RadarItem, RankingItem, SummaryMetric, TrendPoint, ActivityItem } from '@/types/dashboard';

interface DashboardState {
  summary: SummaryMetric[];
  trend: TrendPoint[];
  categories: CategoryItem[];
  ranking: RankingItem[];
  radar: RadarItem[];
  activities: ActivityItem[];
  loading: boolean;
}

export const useDashboardStore = defineStore('dashboard', {
  state: (): DashboardState => ({
    summary: [],
    trend: [],
    categories: [],
    ranking: [],
    radar: [],
    activities: [],
    loading: false
  }),
  actions: {
    async loadDashboard() {
      this.loading = true;
      try {
        const data = await fetchDashboardData();
        this.summary = data.summary;
        this.trend = data.trend;
        this.categories = data.categories;
        this.ranking = data.ranking;
        this.radar = data.radar;
        this.activities = data.activities;
      } catch (error) {
        logger.error('Failed to load dashboard data');
      } finally {
        this.loading = false;
      }
    }
  }
});

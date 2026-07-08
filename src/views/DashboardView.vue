<template>
  <div class="dashboard-screen">
    <ScreenHeader />
    <div class="summary-grid grid-gap">
      <BasePanel v-for="metric in summary" :key="metric.title" className="summary-card">
        <MetricCard :title="metric.title" :value="metric.value" :unit="metric.unit" :trend="metric.trend" />
      </BasePanel>
    </div>
    <div class="main-grid grid-gap">
      <div class="left-column grid-gap">
        <MapOverviewChart />
        <div class="sub-grid grid-gap">
          <LineTrendChart :data="trend" />
          <PieStatusChart :data="categories" />
        </div>
      </div>
      <div class="right-column grid-gap">
        <BarRankingChart :data="ranking" />
        <RadarAbilityChart :data="radar" />
      </div>
    </div>
    <BasePanel className="activity-panel">
      <div class="panel-title">实时动态</div>
      <ul class="activity-list">
        <li v-for="item in activities" :key="item.id" :class="item.level.toLowerCase()">
          <span class="activity-time">{{ item.time }}</span>
          <span class="activity-text">{{ item.description }}</span>
          <span class="activity-level">{{ item.level }}</span>
        </li>
      </ul>
    </BasePanel>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useDashboardStore } from '@/stores/dashboardStore';
import BasePanel from '@/components/BasePanel.vue';
import MetricCard from '@/components/MetricCard.vue';
import ScreenHeader from '@/components/ScreenHeader.vue';
import LineTrendChart from '@/charts/LineTrendChart.vue';
import BarRankingChart from '@/charts/BarRankingChart.vue';
import PieStatusChart from '@/charts/PieStatusChart.vue';
import RadarAbilityChart from '@/charts/RadarAbilityChart.vue';
import MapOverviewChart from '@/charts/MapOverviewChart.vue';

const dashboardStore = useDashboardStore();

onMounted(() => {
  dashboardStore.loadDashboard();
});
</script>

<style scoped>
.dashboard-screen {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.main-grid {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
}
.left-column {
  display: grid;
  grid-template-rows: auto 1fr;
}
.sub-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.right-column {
  display: grid;
}
.activity-panel {
  padding: 24px;
}
.panel-title {
  color: #b6d5ff;
  font-size: 1.1rem;
  margin-bottom: 16px;
}
.activity-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}
.activity-list li {
  display: grid;
  grid-template-columns: 120px 1fr auto;
  gap: 16px;
  align-items: center;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(13, 30, 62, 0.82);
}
.activity-time {
  color: #80c6ff;
  font-size: 0.95rem;
}
.activity-text {
  color: #e5eeff;
}
.activity-level {
  color: #c7d7ff;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(42, 91, 142, 0.42);
}
.activity-list li.warning .activity-level {
  background: rgba(255, 203, 107, 0.18);
  color: #ffd366;
}
.activity-list li.critical .activity-level {
  background: rgba(255, 104, 104, 0.18);
  color: #ff8b8b;
}
@media (max-width: 1440px) {
  .summary-grid,
  .sub-grid,
  .main-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useDashboardStore } from '../stores/dashboardStore'
import MetricCard from './MetricCard.vue'
import LineTrendChart from './charts/LineTrendChart.vue'
import PieStatusChart from './charts/PieStatusChart.vue'
import MapOverviewChart from './charts/MapOverviewChart.vue'
import BarRankingChart from './charts/BarRankingChart.vue'
import RadarAbilityChart from './charts/RadarAbilityChart.vue'
import { formatDateTime } from '../utils/format'
import { bindResize } from '../utils/resize'

const store = useDashboardStore()
const currentTime = ref(new Date())

onMounted(() => {
  document.title = '如意数据大屏 RuviBiaScreen'
  bindResize()
  store.fetchDashboard()
  window.setInterval(() => {
    currentTime.value = new Date()
  }, 1000)
})
</script>

<template>
  <div class="page-shell">
    <div class="screen-shell">
      <header class="top-bar">
        <div class="title-group">
          <div class="title">如意数据大屏 RuviBiaScreen</div>
          <div class="subtitle">教学型可视化大屏 · Mock 数据驱动</div>
        </div>
        <div class="clock">{{ formatDateTime(currentTime) }}</div>
      </header>

      <main class="grid-layout">
        <section class="panel metrics-panel">
          <MetricCard title="今日访问量" :value="store.summaryMetrics?.visitors ?? 0" accent="#4ade80" />
          <MetricCard title="实时订单数" :value="store.summaryMetrics?.orders ?? 0" accent="#34d399" />
          <MetricCard title="活跃用户数" :value="store.summaryMetrics?.activeUsers ?? 0" accent="#2dd4bf" />
          <MetricCard title="系统健康度" :value="store.summaryMetrics?.health ?? 0" suffix="%" accent="#86efac" />
        </section>

        <section class="panel overview-panel">
          <MapOverviewChart />
        </section>

        <section class="panel insight-panel">
          <div class="panel-title">趋势与分类</div>
          <div class="compound-grid">
            <div class="mini-panel">
              <LineTrendChart :data="store.trendData" />
            </div>
            <div class="mini-panel">
              <PieStatusChart :data="store.categoryData" />
            </div>
          </div>
        </section>

        <section class="panel detail-panel">
          <div class="panel-title">运营与动态</div>
          <div class="compound-grid">
            <div class="mini-panel">
              <BarRankingChart :data="store.rankingData" />
            </div>
            <div class="mini-panel">
              <RadarAbilityChart :data="store.radarData" />
            </div>
          </div>
          <div class="activity-panel">
            <div class="activity-title">实时动态</div>
            <ul>
              <li v-for="item in store.activityList" :key="item.time + item.content">
                <span class="tag" :class="item.type">{{ item.type }}</span>
                <span class="time">{{ item.time }}</span>
                <span>{{ item.content }}</span>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  min-height: 100vh;
  min-width: 100vw;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at top left, rgba(74, 222, 128, 0.16), transparent 25%),
    linear-gradient(135deg, #06130c 0%, #0b2114 48%, #08140b 100%);
}

.screen-shell {
  width: min(100vw - 24px, calc(100vh - 24px) * 16 / 9);
  height: min(100vh - 24px, calc((100vw - 24px) * 9 / 16));
  min-height: 620px;
  max-height: 100%;
  overflow: auto;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  background: linear-gradient(145deg, rgba(7, 24, 14, 0.96), rgba(9, 28, 18, 0.95));
  border: 1px solid rgba(74, 222, 128, 0.25);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.32);
  backdrop-filter: blur(10px);
  color: #f4fff6;
}

.top-bar {
  flex: 0 0 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  border-bottom: 1px solid rgba(74, 222, 128, 0.2);
  background: rgba(6, 20, 12, 0.88);
}

.title-group {
  display: flex;
  flex-direction: column;
}

.title {
  font-size: clamp(22px, 2vw, 30px);
  font-weight: 700;
  letter-spacing: 1px;
  color: #e8ffe8;
}

.subtitle {
  color: #8fe7b7;
  font-size: 14px;
}

.clock {
  font-size: clamp(16px, 1.2vw, 22px);
  color: #4ade80;
  white-space: nowrap;
}

.grid-layout {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: auto minmax(340px, 1fr) minmax(340px, 1.2fr);
  gap: 14px;
  padding: 14px 16px 16px;
  min-height: 0;
}

.panel {
  border-radius: 18px;
  background: rgba(6, 18, 14, 0.78);
  border: 1px solid rgba(74, 222, 128, 0.16);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.03), 0 12px 28px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.metrics-panel {
  grid-column: 1 / 3;
  grid-row: 1 / 2;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 12px;
  min-height: 130px;
}

.overview-panel {
  grid-column: 1 / 2;
  grid-row: 2 / 3;
  padding: 10px;
  min-height: 340px;
}

.insight-panel {
  grid-column: 2 / 3;
  grid-row: 2 / 3;
  padding: 12px;
  display: flex;
  flex-direction: column;
  min-height: 340px;
}

.detail-panel {
  grid-column: 1 / 2;
  grid-row: 3 / 4;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 340px;
}

.activity-panel {
  grid-column: 2 / 3;
  grid-row: 3 / 4;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  min-height: 340px;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #e8ffe8;
  margin-bottom: 8px;
}

.compound-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  flex: 1;
  min-height: 0;
}

.mini-panel {
  min-height: 0;
}

.activity-title {
  font-size: 16px;
  margin-bottom: 10px;
  color: #e8ffe8;
}

.activity-panel ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.activity-panel li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  color: #bfecc8;
}

.tag {
  display: inline-flex;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}

.tag.info { background: rgba(74, 222, 128, 0.2); color: #86efac; }
.tag.warn { background: rgba(250, 204, 21, 0.2); color: #fde68a; }
.tag.error { background: rgba(248, 113, 113, 0.2); color: #fda4af; }

.time {
  color: #86efac;
  width: 44px;
}

@media (max-width: 1180px) {
  .screen-shell {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    min-height: 560px;
  }

  .grid-layout {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .metrics-panel,
  .overview-panel,
  .insight-panel,
  .detail-panel {
    grid-column: auto;
    grid-row: auto;
  }

  .compound-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 860px) {
  .page-shell {
    padding: 8px;
  }

  .top-bar {
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    height: auto;
    padding: 12px 16px;
  }

  .grid-layout {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .metrics-panel {
    grid-template-columns: 1fr 1fr;
  }

  .compound-grid {
    grid-template-columns: 1fr;
  }
}
</style>

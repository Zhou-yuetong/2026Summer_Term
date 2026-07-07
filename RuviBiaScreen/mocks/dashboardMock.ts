export interface DashboardSummaryMetrics {
  visitors: number
  orders: number
  activeUsers: number
  health: number
}

export interface TrendPoint {
  label: string
  value: number
}

export interface CategoryItem {
  name: string
  value: number
}

export interface RankingItem {
  city: string
  value: number
}

export interface RadarItem {
  name: string
  value: number
}

export interface ActivityItem {
  time: string
  content: string
  type: 'info' | 'warn' | 'error'
}

export interface DashboardMockData {
  summaryMetrics: DashboardSummaryMetrics
  trendData: TrendPoint[]
  categoryData: CategoryItem[]
  rankingData: RankingItem[]
  radarData: RadarItem[]
  activityList: ActivityItem[]
}

export const dashboardMockData: DashboardMockData = {
  summaryMetrics: {
    visitors: 125840,
    orders: 3280,
    activeUsers: 8420,
    health: 98.6,
  },
  trendData: [
    { label: 'Mon', value: 18200 },
    { label: 'Tue', value: 22400 },
    { label: 'Wed', value: 19800 },
    { label: 'Thu', value: 26500 },
    { label: 'Fri', value: 31200 },
    { label: 'Sat', value: 35800 },
    { label: 'Sun', value: 40100 },
  ],
  categoryData: [
    { name: '企业客户', value: 36 },
    { name: '零售用户', value: 28 },
    { name: '政府项目', value: 18 },
    { name: '新渠道', value: 18 },
  ],
  rankingData: [
    { city: '上海', value: 1240 },
    { city: '深圳', value: 1120 },
    { city: '广州', value: 980 },
    { city: '成都', value: 850 },
    { city: '杭州', value: 790 },
  ],
  radarData: [
    { name: '稳定性', value: 92 },
    { name: '响应速度', value: 86 },
    { name: '智能化', value: 89 },
    { name: '安全性', value: 94 },
    { name: '扩展性', value: 88 },
  ],
  activityList: [
    { time: '09:42', content: '新增 120 条实时访问请求', type: 'info' },
    { time: '09:48', content: '订单峰值触发预警机制', type: 'warn' },
    { time: '09:51', content: '网络节点恢复正常', type: 'info' },
    { time: '10:02', content: '异常流量已自动隔离', type: 'error' },
  ],
}

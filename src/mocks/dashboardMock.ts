import { DashboardData } from '@/types/dashboard';

export const dashboardMock: DashboardData = {
  summary: [
    { title: '今日访问量', value: '128.7k', unit: '次', trend: '+12.4%' },
    { title: '实时订单数', value: '3,642', unit: '单', trend: '-3.2%' },
    { title: '活跃用户数', value: '9,183', unit: '人', trend: '+7.8%' },
    { title: '系统健康度', value: '98.6', unit: '%', trend: '+0.8%' }
  ],
  trend: [
    { time: '00:00', value: 4100 },
    { time: '02:00', value: 5300 },
    { time: '04:00', value: 4700 },
    { time: '06:00', value: 6200 },
    { time: '08:00', value: 7500 },
    { time: '10:00', value: 8300 },
    { time: '12:00', value: 9000 },
    { time: '14:00', value: 9800 },
    { time: '16:00', value: 11200 },
    { time: '18:00', value: 12600 },
    { time: '20:00', value: 13800 },
    { time: '22:00', value: 11900 }
  ],
  categories: [
    { name: 'Web', value: 42 },
    { name: 'API', value: 33 },
    { name: '数据库', value: 14 },
    { name: '缓存', value: 11 }
  ],
  ranking: [
    { city: '北京', value: 12800 },
    { city: '上海', value: 11400 },
    { city: '深圳', value: 10200 },
    { city: '杭州', value: 8600 },
    { city: '南京', value: 7300 }
  ],
  radar: [
    { name: '稳定性', value: 88 },
    { name: '性能', value: 92 },
    { name: '安全', value: 79 },
    { name: '可扩展性', value: 85 },
    { name: '可维护性', value: 81 }
  ],
  activities: [
    { id: '1', time: '09:12', description: '发现一条高 IO 告警，需要排查磁盘负载。', level: 'Warning' },
    { id: '2', time: '09:38', description: '实时订单数量持续波动，已进入工单监控。', level: 'Info' },
    { id: '3', time: '10:05', description: '系统健康度达到 98.6%，状态良好。', level: 'Info' },
    { id: '4', time: '10:22', description: 'API 响应时间出现异常峰值，已触发报警。', level: 'Critical' }
  ]
};

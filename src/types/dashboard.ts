export interface SummaryMetric {
  title: string;
  value: string;
  unit?: string;
  trend?: string;
}

export interface TrendPoint {
  time: string;
  value: number;
}

export interface CategoryItem {
  name: string;
  value: number;
}

export interface RankingItem {
  city: string;
  value: number;
}

export interface RadarItem {
  name: string;
  value: number;
}

export interface ActivityItem {
  id: string;
  time: string;
  description: string;
  level: 'Info' | 'Warning' | 'Critical';
}

export interface DashboardData {
  summary: SummaryMetric[];
  trend: TrendPoint[];
  categories: CategoryItem[];
  ranking: RankingItem[];
  radar: RadarItem[];
  activities: ActivityItem[];
}

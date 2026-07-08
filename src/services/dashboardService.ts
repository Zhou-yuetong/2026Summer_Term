import { DashboardData } from '@/types/dashboard';
import { logger } from '@/logs/logger';
import { dashboardMock } from '@/mocks/dashboardMock';
import { http } from '@/services/http';

const dataSource = import.meta.env.VITE_DATA_SOURCE || 'mock';

export async function fetchDashboardData(): Promise<DashboardData> {
  logger.info(`Fetching dashboard data from ${dataSource}`);

  if (dataSource === 'api') {
    try {
      const response = await http.get<DashboardData>('/api/dashboard');
      return response.data;
    } catch (error) {
      logger.error('API fetch failed, falling back to mock');
      return dashboardMock;
    }
  }

  return new Promise((resolve) => {
    setTimeout(() => resolve(dashboardMock), 400);
  });
}

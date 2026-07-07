import { logger } from '../logs/logger'
import { getDashboardData } from './dataSource'

export const dashboardService = {
  async fetchDashboard() {
    try {
      const data = await getDashboardData()
      logger.info('Dashboard data fetched successfully')
      return data
    } catch (error) {
      logger.error('Dashboard data fetch failed', { error })
      throw error
    }
  },
}

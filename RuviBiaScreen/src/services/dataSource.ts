import { dashboardMockData } from '../../mocks/dashboardMock'
import { logger } from '../logs/logger'

export type DataSourceMode = 'mock' | 'api'

export const getDataSourceMode = (): DataSourceMode => {
  return (import.meta.env.VITE_DATA_SOURCE as DataSourceMode | undefined) || 'mock'
}

export const getDashboardData = async () => {
  const mode = getDataSourceMode()
  if (mode === 'mock') {
    logger.info('Using mock data source', { mode })
    return dashboardMockData
  }

  logger.info('Using API data source', { mode })
  return fetch('/api/dashboard').then((response) => response.json())
}

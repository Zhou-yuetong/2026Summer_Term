import { beforeAll, afterAll, describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { dashboardService } from '../../src/services/dashboardService'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterAll(() => server.close())

describe('dashboardService', () => {
  it('returns dashboard data in mock mode', async () => {
    const data = await dashboardService.fetchDashboard()
    expect(data).toHaveProperty('summaryMetrics')
    expect(data.summaryMetrics.visitors).toBeGreaterThan(0)
    expect(data.trendData.length).toBeGreaterThan(0)
    expect(data.activityList.length).toBeGreaterThan(0)
  })
})

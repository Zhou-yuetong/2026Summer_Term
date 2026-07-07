import { http, HttpResponse } from 'msw'
import { dashboardMockData } from './dashboardMock'

export const handlers = [
  http.get('/api/dashboard', () => {
    return HttpResponse.json(dashboardMockData)
  }),
]

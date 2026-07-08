import { rest } from 'msw';
import { dashboardMock } from '@/mocks/dashboardMock';

export const handlers = [
  rest.get('/api/dashboard', (req, res, ctx) => {
    return res(ctx.delay(300), ctx.status(200), ctx.json(dashboardMock));
  })
];

import { setupWorker } from 'msw';
import { handlers } from '@/mocks/handlers';

let worker: ReturnType<typeof setupWorker> | null = null;

export function setupMocks() {
  if (!worker) {
    worker = setupWorker(...handlers);
    worker.start();
  }
}

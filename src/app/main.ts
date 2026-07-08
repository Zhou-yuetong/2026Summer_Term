import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from '@/app/App.vue';
import '@/assets/styles.css';
import { setupMocks } from '@/mocks/browser';

if (import.meta.env.VITE_DATA_SOURCE === 'mock') {
  setupMocks();
}

const app = createApp(App);
app.use(createPinia());
app.mount('#app');

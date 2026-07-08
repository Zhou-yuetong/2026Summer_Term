<template>
  <div class="screen-header">
    <div>
      <div class="screen-title">Day3 Practice</div>
      <div class="screen-subtitle">数据中心运行监控大屏</div>
    </div>
    <div class="screen-meta">{{ currentTime }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const currentTime = ref(new Date().toLocaleString());
let timer: number;

onMounted(() => {
  timer = window.setInterval(() => {
    currentTime.value = new Date().toLocaleString();
  }, 1000);
});

onUnmounted(() => {
  window.clearInterval(timer);
});
</script>

<style scoped>
.screen-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
.screen-title {
  font-size: 2.4rem;
  font-weight: 800;
  color: #c6e7ff;
}
.screen-subtitle {
  margin-top: 6px;
  color: #8fb8ff;
}
.screen-meta {
  color: #8ab7ff;
  font-size: 1rem;
}
</style>

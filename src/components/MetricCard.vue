<template>
  <div class="metric-card">
    <div class="metric-title">{{ title }}</div>
    <div class="metric-value">{{ value }}<span v-if="unit">{{ unit }}</span></div>
    <div class="metric-trend" :data-level="level">{{ trend }}</div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';

const props = defineProps({
  title: String,
  value: String,
  unit: String,
  trend: String,
  level: {
    type: String,
    default: 'normal'
  }
});
</script>

<style scoped>
.metric-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.metric-title {
  color: #9fb4ff;
  font-size: 0.95rem;
}
.metric-value {
  font-size: 2.8rem;
  font-weight: 700;
  color: #ffffff;
}
.metric-value span {
  font-size: 1.2rem;
  margin-left: 6px;
  color: rgba(255, 255, 255, 0.7);
}
.metric-trend {
  font-size: 0.95rem;
  color: #7ae7ff;
}
</style>

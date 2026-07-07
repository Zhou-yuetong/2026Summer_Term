<script setup lang="ts">
import { formatNumber } from '../utils/format'

const props = defineProps<{
  title: string
  value: number | string
  suffix?: string
  accent?: string
}>()
</script>

<template>
  <div class="metric-card" :style="{ '--accent': props.accent || '#4ade80' }">
    <div class="metric-title">{{ props.title }}</div>
    <div class="metric-value">
      {{ typeof props.value === 'number' ? formatNumber(props.value) : props.value }}
      <span v-if="props.suffix">{{ props.suffix }}</span>
    </div>
  </div>
</template>

<style scoped>
.metric-card {
  height: 100%;
  min-height: 110px;
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(8, 28, 16, 0.95), rgba(7, 37, 21, 0.92));
  border: 1px solid rgba(74, 222, 128, 0.2);
  padding: 14px 16px;
  box-shadow: 0 0 24px rgba(74, 222, 128, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  overflow: visible;
}

.metric-title {
  font-size: 14px;
  line-height: 1.2;
  color: rgba(240, 255, 244, 0.72);
}

.metric-value {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 4px;
  font-size: clamp(18px, 1.35vw, 28px);
  line-height: 1.05;
  font-weight: 700;
  color: var(--accent);
  white-space: nowrap;
  overflow: visible;
}
</style>

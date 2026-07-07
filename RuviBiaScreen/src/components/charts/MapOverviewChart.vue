<script setup lang="ts">
const props = defineProps<{ title?: string }>()
</script>

<template>
  <div class="chart-container">
    <div class="chart-title">{{ props.title || '业务联动态势' }}</div>
    <div class="map-surface">
      <div class="pulse pulse-one" />
      <div class="pulse pulse-two" />
      <div class="pulse pulse-three" />
      <div class="node node-one" />
      <div class="node node-two" />
      <div class="node node-three" />
    </div>
  </div>
</template>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  border-radius: 18px;
  background: rgba(6, 18, 37, 0.8);
  border: 1px solid rgba(74, 222, 128, 0.16);
  padding: 12px;
  display: flex;
  flex-direction: column;
}

.chart-title {
  color: #e8ffe8;
  font-size: 17px;
  margin-bottom: 10px;
}

.map-surface {
  flex: 1;
  border-radius: 16px;
  position: relative;
  background: radial-gradient(circle at 50% 50%, rgba(74, 222, 128, 0.16), rgba(6, 18, 14, 0.92));
  overflow: hidden;
}

.pulse {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(74, 222, 128, 0.35);
  animation: pulse 3s infinite;
}

.pulse-one {
  width: 220px;
  height: 220px;
  top: 14%;
  left: 20%;
}

.pulse-two {
  width: 160px;
  height: 160px;
  right: 10%;
  top: 24%;
  animation-delay: 1s;
}

.pulse-three {
  width: 120px;
  height: 120px;
  bottom: 16%;
  left: 34%;
  animation-delay: 1.5s;
}

.node {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #4ade80;
  border-radius: 50%;
  box-shadow: 0 0 12px #4ade80;
}

.node-one { top: 30%; left: 24%; }
.node-two { top: 45%; right: 26%; }
.node-three { bottom: 28%; left: 46%; }

@keyframes pulse {
  0% {
    transform: scale(0.8);
    opacity: 0.4;
  }
  70% {
    transform: scale(1.2);
    opacity: 0.1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}
</style>

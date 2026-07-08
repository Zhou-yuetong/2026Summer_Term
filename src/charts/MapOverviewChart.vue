<template>
  <BasePanel>
    <div class="panel-title">中心态势概览</div>
    <div class="map-placeholder">数据中心全国态势概览</div>
  </BasePanel>
</template>

<script setup lang="ts">
import BasePanel from '@/components/BasePanel.vue';
</script>

<style scoped>
.map-placeholder {
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #aac7ff;
  background: linear-gradient(180deg, rgba(9, 27, 56, 0.9), rgba(4, 12, 33, 0.95));
  border-radius: 12px;
  border: 1px dashed rgba(109, 171, 255, 0.3);
}
.panel-title {
  color: #b6d5ff;
  font-size: 1.1rem;
  margin-bottom: 16px;
}
</style>

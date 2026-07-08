<template>
  <div class="big-screen-layout">
    <slot />
  </div>
</template>

<script setup lang="ts" />

<style scoped>
.big-screen-layout {
  width: 100%;
  min-height: 100vh;
  padding: 24px;
}
</style>

<template>
  <section class="panel panel-padding" :class="className">
    <slot />
  </section>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';

const props = defineProps({
  className: {
    type: String,
    default: ''
  }
});
</script>

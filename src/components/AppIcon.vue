<script setup lang="ts">
defineProps<{ path: string; color?: string }>()
</script>

<template>
  <svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
    <path :d="path" :fill="color ?? 'currentColor'" />
  </svg>
</template>

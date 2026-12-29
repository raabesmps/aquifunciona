<script setup lang="ts">
import { brandFor } from '../icons'
import AppIcon from './AppIcon.vue'

defineProps<{ items: readonly string[]; label: string }>()
</script>

<template>
  <ul class="chips" :aria-label="label">
    <li v-for="item in items" :key="item">
      <AppIcon v-if="brandFor(item)" :path="brandFor(item)!.path" :color="`#${brandFor(item)!.hex}`" />
      {{ item }}
    </li>
  </ul>
</template>

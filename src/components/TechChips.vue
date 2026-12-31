<script setup lang="ts">
import { brandFor } from '../icons'
import AppIcon from './AppIcon.vue'

defineProps<{ items: readonly string[]; label: string; plain?: boolean }>()

/** Sem ícone de marca, a ficha mostra as iniciais no mesmo quadrado. */
const initials = (name: string) => {
  const words = name.replace(/\(.*\)/, '').trim().split(/[\s/.-]+/)
  return (words.length > 1 ? words[0]![0]! + words[1]![0]! : words[0]!.slice(0, 2)).toUpperCase()
}
</script>

<template>
  <ul class="chips" :aria-label="label">
    <li v-for="item in items" :key="item" :class="{ wide: item.length > 17 }">
      <span class="chip">
        <AppIcon v-if="brandFor(item)" :path="brandFor(item)!.path" />
        <span v-else-if="plain" class="dot" aria-hidden="true" />
        <span v-else class="monogram" aria-hidden="true">{{ initials(item) }}</span>
        {{ item }}
      </span>
    </li>
  </ul>
</template>

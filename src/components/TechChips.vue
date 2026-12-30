<script setup lang="ts">
import { brandFor } from '../icons'
import AppIcon from './AppIcon.vue'

defineProps<{ items: readonly string[]; label: string; iconsOnly?: boolean; plain?: boolean }>()

/** Sem ícone de marca, a ficha mostra as iniciais no mesmo quadrado. */
const initials = (name: string) => {
  const words = name.replace(/\(.*\)/, '').trim().split(/[\s/.-]+/)
  return (words.length > 1 ? words[0]![0]! + words[1]![0]! : words[0]!.slice(0, 2)).toUpperCase()
}
</script>

<template>
  <ul class="chips" :class="{ icons: iconsOnly }" :aria-label="label">
    <li v-for="item in items" :key="item" :class="{ wide: item.length > 17 }">
      <!-- botão para o nome aparecer também no toque e no teclado -->
      <component :is="iconsOnly ? 'button' : 'span'" class="chip" :type="iconsOnly ? 'button' : undefined" :aria-label="iconsOnly ? item : undefined">
        <AppIcon v-if="brandFor(item)" :path="brandFor(item)!.path" />
        <span v-else-if="plain" class="dot" aria-hidden="true" />
        <span v-else class="monogram" :data-initials="iconsOnly ? initials(item) : undefined" aria-hidden="true">{{ iconsOnly ? '' : initials(item) }}</span>
        <span v-if="iconsOnly" class="tip" aria-hidden="true">{{ item }}</span>
        <template v-else>{{ item }}</template>
      </component>
    </li>
  </ul>
</template>

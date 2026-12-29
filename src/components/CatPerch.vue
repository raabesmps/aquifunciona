<script setup lang="ts">
import { catLines, type PerchId } from '../content/catLines'
import type { Lang } from '../routes'

defineProps<{ id: PerchId | 'between'; lang: Lang }>()
</script>

<!-- Faixa vazia reservada para o gato e o balão: nada de texto ou botão passa por aqui. -->
<template>
  <div class="perch" :data-perch="id" :data-line="id === 'between' ? undefined : catLines[id]?.[lang]">
    <slot />
  </div>
</template>

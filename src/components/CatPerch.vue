<script setup lang="ts">
import { catLines, type PerchId } from '../content/catLines'
import type { Lang } from '../routes'

/** `x` e `wide`: onde o gato pousa, em % da largura, no celular e no desktop. */
defineProps<{ id: PerchId | 'between'; lang: Lang; x: number; wide: number }>()
</script>

<!--
  Fica colada em cima de uma superfície (topo de cartão, linha divisória). A
  faixa é do gato e do balão: nada de texto ou botão passa por aqui.
-->
<template>
  <div class="perch" :data-perch="id" :data-line="id === 'between' ? undefined : catLines[id][lang]" :style="`--x: ${x}%; --wide: ${wide}%`">
    <span class="spot"><slot /></span>
  </div>
</template>

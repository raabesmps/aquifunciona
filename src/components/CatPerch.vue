<script setup lang="ts">
import { catLines, type PerchId } from '../content/catLines'
import type { Lang } from '../routes'

/** Onde o gato pousa em cada poleiro está em src/style.css, por `data-perch`. */
const props = defineProps<{ id: PerchId | `project-${number}`; lang: Lang }>()
const line = (catLines as Partial<Record<string, { pt: string; en: string }>>)[props.id]
</script>

<!--
  O espaço livre ao lado de um título. A base dele é sempre uma superfície
  desenhada (traço da seção, borda da tela do projeto, botão), onde o gato senta.
-->
<template>
  <div class="perch" :data-perch="id" :data-line="line?.[lang]">
    <span class="spot"><slot /></span>
  </div>
</template>

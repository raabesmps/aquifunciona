<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ text: string }>()

/** Separa os números do texto, que não muda: eles só ganham negrito. */
const parts = computed(() => props.text.split(/(\b\d[\d.,]*\d(?:\s?%|\s?mil\b)?|\b\d(?:\s?%|\s?mil\b)?(?![\w-]))/))
</script>

<template>
  <template v-for="(part, index) in parts" :key="index"><strong v-if="index % 2">{{ part }}</strong><template v-else>{{ part }}</template></template>
</template>

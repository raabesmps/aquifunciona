<script setup lang="ts">
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].home
</script>

<template>
  <h1>{{ t.heading }}</h1>
  <p class="placeholder">{{ t.body }}</p>
  <p><a :href="routeFor('devplay', lang).path">{{ t.devplayLink }}</a></p>
</template>

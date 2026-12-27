<script setup lang="ts">
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].devplay
</script>

<template>
  <h1>{{ t.heading }}</h1>
  <p class="placeholder">{{ t.body }}</p>
  <p><a :href="routeFor('home', lang).path">{{ t.homeLink }}</a></p>
</template>

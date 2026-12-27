<script setup lang="ts">
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].notFound
</script>

<template>
  <h1>{{ t.heading }}</h1>
  <ul>
    <li><a :href="routeFor('home', lang).path">{{ t.homeLink }}</a></li>
    <li><a :href="routeFor('devplay', lang).path">{{ t.devplayLink }}</a></li>
  </ul>
</template>

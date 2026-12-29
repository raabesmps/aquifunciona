<script setup lang="ts">
import CatHopper from '../components/CatHopper.vue'
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].notFound
const sections = dictionaries[props.lang].sections
const home = routeFor('home', props.lang).path
</script>

<template>
  <div class="card lost">
    <h1>{{ t.heading }}</h1>
    <div class="perch" data-perch="lost">
      <span class="spot"><CatHopper /></span>
    </div>
    <ul class="links">
      <li><a class="primary" :href="home">{{ t.homeLink }}</a></li>
      <li><a :href="routeFor('devplay', lang).path">{{ t.devplayLink }}</a></li>
      <li><a :href="`${home}#projects`">{{ sections.projects }}</a></li>
      <li><a :href="`${home}#contact`">{{ sections.contact }}</a></li>
    </ul>
  </div>
</template>

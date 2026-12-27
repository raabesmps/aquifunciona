<script setup lang="ts">
import JobList from '../components/JobList.vue'
import ProjectList from '../components/ProjectList.vue'
import { profile } from '../content/profile'
import { stack } from '../content/stack'
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

// Versão em leitura corrida. O livro e o gato são a issue #6.
const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]
</script>

<template>
  <h1>{{ t.devplay.heading }}</h1>
  <p class="placeholder">{{ t.devplay.body }}</p>

  <section aria-labelledby="stack">
    <h2 id="stack">{{ t.sections.stack }}</h2>
    <template v-for="area in stack" :key="area.id">
      <h3 :id="`stack-${area.id}`">{{ area.title[lang] }}</h3>
      <ul>
        <li v-for="item in area.items" :key="item.pt">{{ item[lang] }}</li>
      </ul>
    </template>
  </section>

  <section aria-labelledby="projects">
    <h2 id="projects">{{ t.sections.projects }}</h2>
    <ProjectList :lang="lang" />
  </section>

  <section aria-labelledby="experience">
    <h2 id="experience">{{ t.sections.experience }}</h2>
    <JobList :lang="lang" />
  </section>

  <p><a :href="profile.github">GitHub</a> · <a :href="profile.linkedin">LinkedIn</a></p>
  <p><a :href="routeFor('home', lang).path">{{ t.devplay.homeLink }}</a></p>
</template>

<script setup lang="ts">
import { projects } from '../content/projects'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
const groups = [
  { id: 'featured', title: '', items: projects.filter((p) => p.story) },
  { id: 'more', title: t.moreProjects, items: projects.filter((p) => !p.story) },
]
</script>

<template>
  <template v-for="group in groups" :key="group.id">
    <p v-if="group.title"><strong>{{ group.title }}</strong></p>
    <article v-for="project in group.items" :key="project.id">
      <h3>{{ project.name[lang] }} <small v-if="project.inProgress">({{ t.inProgress }})</small></h3>
      <p>{{ project.summary[lang] }}</p>
      <p class="tech">{{ t.tech }}: {{ project.tech.join(' · ') }}</p>
      <dl v-if="project.story">
        <dt>{{ t.challenge }}</dt>
        <dd>{{ project.story.challenge[lang] }}</dd>
        <dt>{{ t.solution }}</dt>
        <dd>{{ project.story.solution[lang] }}</dd>
        <dt>{{ project.story.outcome.kind === 'now' ? t.now : t.result }}</dt>
        <dd>{{ project.story.outcome.text[lang] }}</dd>
      </dl>
      <ul class="links">
        <li><a :href="project.url" :aria-label="`${t.live}: ${project.name[lang]}`">{{ t.live }}</a></li>
        <li><a :href="project.repo" :aria-label="`${t.code}: ${project.name[lang]}`">{{ t.code }}</a></li>
        <li v-if="project.devlog">
          <a :href="project.devlog" :aria-label="`${t.devlog}: ${project.name[lang]}`">{{ t.devlog }}</a>
        </li>
      </ul>
    </article>
  </template>
</template>

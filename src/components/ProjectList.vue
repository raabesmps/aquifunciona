<script setup lang="ts">
import { projects } from '../content/projects'
import { dictionaries } from '../i18n'
import { glyphs } from '../glyphs'
import { media } from '../media'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'
import TechChips from './TechChips.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
const groups = [
  { id: 'featured', title: '', items: projects.filter((p) => p.story) },
  { id: 'more', title: t.moreProjects, items: projects.filter((p) => !p.story) },
]
</script>

<template>
  <template v-for="group in groups" :key="group.id">
    <p v-if="group.title" class="group-title">{{ group.title }}</p>
    <div :class="['projects', group.id]">
      <article v-for="project in group.items" :key="project.id" class="card project">
        <figure
          v-if="media[project.id]"
          class="screen"
          :data-webm="media[project.id]!.webm"
          :data-mp4="media[project.id]!.mp4"
        >
          <img
            :src="media[project.id]!.poster"
            :alt="`${t.screenOf}: ${project.name[lang]}`"
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
          >
          <button type="button" hidden :data-play="`${t.playVideo}: ${project.name[lang]}`" :data-pause="`${t.pauseVideo}: ${project.name[lang]}`" :aria-label="`${t.playVideo}: ${project.name[lang]}`">
            <AppIcon :path="glyphs.play" class="when-paused" />
            <AppIcon :path="glyphs.pause" class="when-playing" />
          </button>
        </figure>
        <div class="project-body">
          <h3>{{ project.name[lang] }}</h3>
          <p v-if="project.inProgress" class="status">{{ t.inProgress }}</p>
          <p>{{ project.summary[lang] }}</p>
          <TechChips :items="project.tech" :label="t.tech" />
          <dl v-if="project.story">
            <div>
              <dt>{{ t.challenge }}</dt>
              <dd>{{ project.story.challenge[lang] }}</dd>
            </div>
            <div>
              <dt>{{ t.solution }}</dt>
              <dd>{{ project.story.solution[lang] }}</dd>
            </div>
            <div>
              <dt>{{ project.story.outcome.kind === 'now' ? t.now : t.result }}</dt>
              <dd>{{ project.story.outcome.text[lang] }}</dd>
            </div>
          </dl>
          <ul class="links">
            <li><a class="primary" :href="project.url" :aria-label="`${t.live}: ${project.name[lang]}`"><AppIcon :path="glyphs.external" />{{ t.live }}</a></li>
            <li><a :href="project.repo" :aria-label="`${t.code}: ${project.name[lang]}`"><AppIcon :path="glyphs.github" />{{ t.code }}</a></li>
            <li v-if="project.devlog">
              <a :href="project.devlog" :aria-label="`${t.devlog}: ${project.name[lang]}`"><AppIcon :path="glyphs.book" />{{ t.devlog }}</a>
            </li>
          </ul>
        </div>
      </article>
    </div>
  </template>
</template>

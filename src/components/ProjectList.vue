<script setup lang="ts">
import { projects } from '../content/projects'
import { glyphs } from '../glyphs'
import { dictionaries } from '../i18n'
import { media } from '../media'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'
import CatPerch from './CatPerch.vue'
import TechChips from './TechChips.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
const featured = projects.filter((p) => p.story)
const more = projects.filter((p) => !p.story)
</script>

<template>
  <template v-for="(project, index) in featured" :key="project.id">
    <!-- o gato senta na borda da tela: cartões alternam o lado dela -->
    <article class="card project" :data-screen="index % 2 ? 'left' : 'right'">
      <div class="project-head">
        <header>
          <h3>{{ project.name[lang] }}</h3>
          <p v-if="project.inProgress" class="status">{{ t.inProgress }}</p>
        </header>
        <CatPerch :id="`project-${index}`" :lang="lang" :x="index % 2 ? 6 : 94" :wide="index % 2 ? 22 : 80" />
      </div>
      <figure v-if="media[project.id]" class="screen" :data-webm="media[project.id]!.webm" :data-mp4="media[project.id]!.mp4">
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
      <p class="what">{{ project.summary[lang] }}</p>
      <dl v-if="project.story">
        <div>
          <dt>{{ t.challenge }}</dt>
          <dd>{{ project.story.challenge[lang] }}</dd>
        </div>
        <div>
          <dt>{{ t.solution }}</dt>
          <dd>{{ project.story.solution[lang] }}</dd>
        </div>
        <div class="outcome">
          <dt>{{ project.story.outcome.kind === 'now' ? t.now : t.result }}</dt>
          <dd>{{ project.story.outcome.text[lang] }}</dd>
        </div>
      </dl>
      <div class="project-foot">
        <TechChips :items="project.tech" :label="t.tech" />
        <ul class="links">
          <li><a class="primary" :href="project.url" :aria-label="`${t.live}: ${project.name[lang]}`"><AppIcon :path="glyphs.external" />{{ t.live }}</a></li>
          <li><a :href="project.repo" :aria-label="`${t.code}: ${project.name[lang]}`"><AppIcon :path="glyphs.github" />{{ t.code }}</a></li>
          <li v-if="project.devlog">
            <a :href="project.devlog" :aria-label="`${t.devlog}: ${project.name[lang]}`"><AppIcon :path="glyphs.book" />{{ t.devlog }}</a>
          </li>
        </ul>
      </div>
    </article>
  </template>

  <details class="more">
    <summary>{{ t.moreProjects }} ({{ more.length }})</summary>
    <ul class="more-list">
      <li v-for="project in more" :key="project.id" class="card">
        <h3>{{ project.name[lang] }}</h3>
        <p>{{ project.summary[lang] }}</p>
        <TechChips :items="project.tech" :label="t.tech" />
        <ul class="links">
          <li><a class="primary" :href="project.url" :aria-label="`${t.live}: ${project.name[lang]}`"><AppIcon :path="glyphs.external" />{{ t.live }}</a></li>
          <li><a :href="project.repo" :aria-label="`${t.code}: ${project.name[lang]}`"><AppIcon :path="glyphs.github" />{{ t.code }}</a></li>
        </ul>
      </li>
    </ul>
  </details>
</template>

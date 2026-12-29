<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'
import CatClimber from '../components/CatClimber.vue'
import ContactLinks from '../components/ContactLinks.vue'
import JobList from '../components/JobList.vue'
import NightSea from '../components/NightSea.vue'
import OrangeCat from '../components/OrangeCat.vue'
import ProjectList from '../components/ProjectList.vue'
import SleepingCat from '../components/SleepingCat.vue'
import TechChips from '../components/TechChips.vue'
import { certificates, education } from '../content/education'
import { formatStudy } from '../content/dates'
import { profile } from '../content/profile'
import { stack } from '../content/stack'
import { dictionaries } from '../i18n'
import { brandFor } from '../icons'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]
const satellites = profile.mainStack.flatMap((name) => {
  const brand = brandFor(name)
  return brand ? [{ name, ...brand }] : []
})
</script>

<template>
  <div class="hero">
    <div class="intro">
      <h1>{{ profile.name }}</h1>
      <p class="role">{{ profile.role[lang] }}</p>
      <div class="meta">
        <p class="level">{{ profile.level[lang] }}</p>
        <p class="available">{{ profile.availability[lang] }}</p>
      </div>
      <p class="tagline">{{ profile.tagline[lang] }}</p>
      <TechChips class="main-stack" :items="profile.mainStack" :label="t.labels.mainStack" />
      <ContactLinks :lang="lang" />
    </div>
    <div class="stage">
      <div class="portrait">
        <span class="track" aria-hidden="true" />
        <div class="orbit" aria-hidden="true">
          <span v-for="(item, index) in satellites" :key="item.name" :class="['satellite', `s${index}`]">
            <i><AppIcon :path="item.path" :color="`#${item.hex}`" /></i>
          </span>
        </div>
        <OrangeCat />
      </div>
      <a class="devplay-door" :href="routeFor('devplay', lang).path">{{ t.home.devplayLink }}</a>
    </div>
  </div>

  <section aria-labelledby="projects">
    <h2 id="projects">{{ t.sections.projects }}</h2>
    <ProjectList :lang="lang" />
  </section>

  <section aria-labelledby="experience">
    <h2 id="experience">{{ t.sections.experience }}</h2>
    <JobList :lang="lang" />
  </section>

  <section aria-labelledby="stack">
    <h2 id="stack">{{ t.sections.stack }}</h2>
    <div class="areas">
      <div v-for="area in stack" :key="area.id" class="card">
        <h3>{{ area.title[lang] }}</h3>
        <TechChips :items="area.items.map((item) => item[lang])" :label="area.title[lang]" />
      </div>
    </div>
  </section>

  <section aria-labelledby="education">
    <h2 id="education">{{ t.sections.education }}</h2>
    <ul class="studies">
      <li v-for="item in education" :key="item.id" class="card">
        <strong>{{ item.course[lang] }}</strong>
        <span>{{ item.institution }}</span>
        <span class="period">{{ formatStudy(item.start, item.end, t.labels) }}</span>
      </li>
    </ul>
  </section>

  <section aria-labelledby="certificates">
    <h2 id="certificates">{{ t.sections.certificates }}</h2>
    <div class="shelf">
      <SleepingCat />
      <ul class="books">
        <li v-for="item in certificates" :key="item.id">{{ item.name[lang] }} · {{ item.issuer[lang] }} ({{ item.year }})</li>
      </ul>
    </div>
  </section>

  <section aria-labelledby="languages">
    <h2 id="languages">{{ t.sections.languages }}</h2>
    <ul class="languages">
      <li v-for="item in profile.languages" :key="item.pt" class="card">{{ item[lang] }}</li>
    </ul>
  </section>

  <NightSea :lang="lang" />
  <CatClimber />
</template>

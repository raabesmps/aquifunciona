<script setup lang="ts">
import CatHopper from '../components/CatHopper.vue'
import CatPerch from '../components/CatPerch.vue'
import ContactLinks from '../components/ContactLinks.vue'
import JobList from '../components/JobList.vue'
import ProjectList from '../components/ProjectList.vue'
import TechChips from '../components/TechChips.vue'
import { certificates, education } from '../content/education'
import { formatStudy } from '../content/dates'
import { experience } from '../content/experience'
import { profile } from '../content/profile'
import { stack } from '../content/stack'
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]

/** Três resultados do currículo que cabem numa linha cada: o motivo para chamar. */
const [recent, first] = experience
const proof = [recent!.highlights[0]!, recent!.highlights[3]!, first!.highlights[0]!]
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
    </div>
    <ul class="proof" :aria-label="t.labels.proof">
      <li v-for="item in proof" :key="item.label.pt"><strong>{{ item.value[lang] }}</strong> <span>{{ item.label[lang] }}</span></li>
    </ul>
    <ContactLinks :lang="lang" />
    <div class="welcome">
      <CatPerch id="hero" :lang="lang">
        <CatHopper />
      </CatPerch>
      <a class="devplay-door" :href="routeFor('devplay', lang).path">{{ t.home.devplayLink }}</a>
    </div>
  </div>

  <section aria-labelledby="projects">
    <CatPerch id="projects" :lang="lang" />
    <h2 id="projects">{{ t.sections.projects }}</h2>
    <ProjectList :lang="lang" />
  </section>

  <section aria-labelledby="experience">
    <CatPerch id="experience" :lang="lang" />
    <h2 id="experience">{{ t.sections.experience }}</h2>
    <JobList :lang="lang" />
  </section>

  <section aria-labelledby="stack">
    <CatPerch id="stack" :lang="lang" />
    <h2 id="stack">{{ t.sections.stack }}</h2>
    <div class="areas">
      <div v-for="area in stack" :key="area.id" class="card area">
        <h3>{{ area.title[lang] }}</h3>
        <TechChips :items="area.items.map((item) => item[lang])" :label="area.title[lang]" />
      </div>
    </div>
  </section>

  <section aria-labelledby="education">
    <CatPerch id="education" :lang="lang" />
    <h2 id="education">{{ t.sections.education }}</h2>
    <div class="card background">
      <ul class="entries">
        <li v-for="item in education" :key="item.id">
          <strong>{{ item.course[lang] }}</strong>
          <span>{{ item.institution }} · {{ formatStudy(item.start, item.end, t.labels) }}</span>
        </li>
      </ul>
      <div>
        <h3>{{ t.sections.certificates }}</h3>
        <ul class="entries">
          <li v-for="item in certificates" :key="item.id">
            <strong>{{ item.name[lang] }}</strong>
            <span>{{ item.issuer[lang] }} ({{ item.year }})</span>
          </li>
        </ul>
      </div>
      <div>
        <h3>{{ t.sections.languages }}</h3>
        <ul class="entries">
          <li v-for="item in profile.languages" :key="item.pt">{{ item[lang] }}</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="contact" aria-labelledby="contact">
    <CatPerch id="contact" :lang="lang" />
    <h2 id="contact">{{ t.sections.contact }}</h2>
    <p>{{ profile.contactInvite[lang] }}</p>
    <ContactLinks :lang="lang" />
  </section>
</template>

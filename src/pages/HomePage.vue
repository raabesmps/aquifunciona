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
import { stackGroups } from '../content/stackGroups'
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]

/** Três resultados do currículo que cabem numa linha cada: o motivo para chamar. */
const [recent, first] = experience
const proof = [recent!.highlights[0]!, recent!.highlights[3]!, first!.highlights[0]!]

/** Nome do item no idioma da página; o agrupamento usa o nome em português. */
const itemName = (area: (typeof stack)[number], name: string) => area.items.find((item) => item.pt === name)![props.lang]
</script>

<template>
  <div class="hero">
    <p class="available">{{ profile.availability[lang] }}</p>
    <div class="tile intro">
      <h1>{{ profile.name }}</h1>
      <p class="role">{{ profile.role[lang] }}</p>
      <p class="level">{{ profile.level[lang] }}</p>
      <p class="tagline">{{ profile.tagline[lang] }}</p>
      <TechChips class="main-stack" :items="profile.mainStack" :label="t.labels.mainStack" />
      <ContactLinks class="hero-contacts" :lang="lang" />
    </div>
    <ul class="proof" :aria-label="t.labels.proof">
      <li v-for="item in proof" :key="item.label.pt" class="tile"><strong>{{ item.value[lang] }}</strong> <span>{{ item.label[lang] }}</span></li>
    </ul>
    <div class="tile welcome">
      <div class="floor">
        <!-- o novelo mora aqui: é o que fica no cartão quando o gato sai -->
        <svg class="yarn-home" viewBox="0 0 40 28" aria-hidden="true" focusable="false">
          <path d="M34 24c-6 6-14-3-20 1S4 29 0 25" fill="none" stroke="#9c5fd0" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="24" cy="15" r="11" fill="#7b3fb5" />
          <path d="M15 9q11 1 17 13M13 16q9 0 14 10M20 4q13 4 14 15" fill="none" stroke="#c9a5f5" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <CatPerch id="hero" :lang="lang" :x="66" :wide="64">
          <CatHopper />
        </CatPerch>
      </div>
      <a class="devplay-door" :href="routeFor('devplay', lang).path">{{ t.home.devplayLink }}</a>
    </div>
  </div>

  <section class="sec sec-projects" aria-labelledby="projects">
    <div class="head" data-cat="left">
      <h2 id="projects">{{ t.sections.projects }}</h2>
      <CatPerch id="projects" :lang="lang" :x="8" :wide="34" />
    </div>
    <ProjectList :lang="lang" />
  </section>

  <section class="sec sec-experience" aria-labelledby="experience">
    <div class="head" data-cat="left">
      <h2 id="experience">{{ t.sections.experience }}</h2>
      <CatPerch id="experience" :lang="lang" :x="2" :wide="12" />
    </div>
    <JobList :lang="lang" />
  </section>

  <section class="sec sec-stack" aria-labelledby="stack">
    <div class="head">
      <h2 id="stack">{{ t.sections.stack }}</h2>
      <CatPerch id="stack" :lang="lang" :x="92" :wide="72" />
    </div>
    <div class="card core">
      <h3>{{ t.labels.core }}</h3>
      <TechChips :items="profile.mainStack" :label="t.labels.core" />
    </div>
    <div class="areas">
      <div v-for="area in stack" :key="area.id" class="card area">
        <h3>{{ area.title[lang] }}</h3>
        <template v-for="group in stackGroups[area.id]" :key="group.title.pt">
          <h4>{{ group.title[lang] }}</h4>
          <TechChips :items="group.items.map((name) => itemName(area, name))" :label="group.title[lang]" />
        </template>
      </div>
    </div>
  </section>

  <section class="sec sec-education" aria-labelledby="education">
    <div class="head" data-cat="left">
      <h2 id="education">{{ t.sections.education }}</h2>
      <CatPerch id="education" :lang="lang" :x="10" :wide="20" />
    </div>
    <div class="background">
      <div class="card studies">
        <h3>{{ t.sections.education }}</h3>
        <ul class="entries">
          <li v-for="item in education" :key="item.id">
            <strong>{{ item.course[lang] }}</strong>
            <span>{{ item.institution }} · {{ formatStudy(item.start, item.end, t.labels) }}</span>
          </li>
        </ul>
      </div>
      <div class="card certificates">
        <h3>{{ t.sections.certificates }}</h3>
        <ul class="entries">
          <li v-for="item in certificates" :key="item.id">
            <strong>{{ item.name[lang] }}</strong>
            <span>{{ item.issuer[lang] }} ({{ item.year }})</span>
          </li>
        </ul>
      </div>
      <div class="card languages">
        <h3>{{ t.sections.languages }}</h3>
        <ul class="entries">
          <li v-for="item in profile.languages" :key="item.pt">{{ item[lang] }}</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="sec sec-contact" aria-labelledby="contact">
    <div class="head">
      <h2 id="contact">{{ t.sections.contact }}</h2>
      <CatPerch id="contact" :lang="lang" :x="88" :wide="80" />
    </div>
    <div class="card contact">
      <p>{{ profile.contactInvite[lang] }}</p>
      <ContactLinks :lang="lang" />
    </div>
  </section>
</template>

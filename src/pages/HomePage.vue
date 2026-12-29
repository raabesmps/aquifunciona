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
    <ul class="card proof" :aria-label="t.labels.proof">
      <li v-for="item in proof" :key="item.label.pt"><strong>{{ item.value[lang] }}</strong> <span>{{ item.label[lang] }}</span></li>
    </ul>
    <ContactLinks class="hero-contacts" :lang="lang" />
    <div class="welcome">
      <CatPerch id="hero" :lang="lang" :x="86" :wide="78">
        <CatHopper />
      </CatPerch>
      <a class="devplay-door" :href="routeFor('devplay', lang).path">{{ t.home.devplayLink }}</a>
    </div>
  </div>

  <section aria-labelledby="projects">
    <h2 id="projects">{{ t.sections.projects }}</h2>
    <CatPerch id="projects" :lang="lang" :x="12" :wide="40" />
    <ProjectList :lang="lang" />
  </section>

  <section aria-labelledby="experience">
    <h2 id="experience">{{ t.sections.experience }}</h2>
    <CatPerch id="experience" :lang="lang" :x="85" :wide="90" />
    <JobList :lang="lang" />
  </section>

  <section aria-labelledby="stack">
    <h2 id="stack">{{ t.sections.stack }}</h2>
    <CatPerch id="stack" :lang="lang" :x="20" :wide="55" />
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

  <section aria-labelledby="education">
    <h2 id="education">{{ t.sections.education }}</h2>
    <CatPerch id="education" :lang="lang" :x="80" :wide="92" />
    <div class="card background">
      <div>
        <h3>{{ t.sections.education }}</h3>
        <ul class="entries">
          <li v-for="item in education" :key="item.id">
            <strong>{{ item.course[lang] }}</strong>
            <span>{{ item.institution }} · {{ formatStudy(item.start, item.end, t.labels) }}</span>
          </li>
        </ul>
      </div>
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

  <section aria-labelledby="contact">
    <h2 id="contact">{{ t.sections.contact }}</h2>
    <CatPerch id="contact" :lang="lang" :x="16" :wide="62" />
    <div class="card contact">
      <p>{{ profile.contactInvite[lang] }}</p>
      <ContactLinks :lang="lang" />
    </div>
  </section>
</template>

<script setup lang="ts">
import ContactLinks from '../components/ContactLinks.vue'
import JobList from '../components/JobList.vue'
import ProjectList from '../components/ProjectList.vue'
import { certificates, education } from '../content/education'
import { formatPeriod } from '../content/dates'
import { profile } from '../content/profile'
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]
</script>

<template>
  <h1>{{ profile.name }}</h1>
  <p>{{ profile.role[lang] }} · {{ profile.level[lang] }} · {{ profile.availability[lang] }}</p>
  <p>{{ profile.tagline[lang] }}</p>
  <p>{{ t.labels.mainStack }}: {{ profile.mainStack.join(' · ') }}</p>
  <ContactLinks :lang="lang" />
  <p><a :href="routeFor('devplay', lang).path">{{ t.home.devplayLink }}</a></p>

  <section aria-labelledby="projects">
    <h2 id="projects">{{ t.sections.projects }}</h2>
    <ProjectList :lang="lang" />
  </section>

  <section aria-labelledby="experience">
    <h2 id="experience">{{ t.sections.experience }}</h2>
    <JobList :lang="lang" />
  </section>

  <section aria-labelledby="education">
    <h2 id="education">{{ t.sections.education }}</h2>
    <ul>
      <li v-for="item in education" :key="item.id">
        {{ item.course[lang] }} · {{ item.institution }} · {{ formatPeriod(item.start, item.end) }}
        <span v-if="item.inProgress">({{ t.labels.inProgress }})</span>
      </li>
    </ul>
  </section>

  <section aria-labelledby="certificates">
    <h2 id="certificates">{{ t.sections.certificates }}</h2>
    <ul>
      <li v-for="item in certificates" :key="item.id">{{ item.name[lang] }} · {{ item.issuer[lang] }} ({{ item.year }})</li>
    </ul>
  </section>

  <section aria-labelledby="languages">
    <h2 id="languages">{{ t.sections.languages }}</h2>
    <ul>
      <li v-for="item in profile.languages" :key="item.pt">{{ item[lang] }}</li>
    </ul>
  </section>

  <section aria-labelledby="contact">
    <h2 id="contact">{{ t.sections.contact }}</h2>
    <p>{{ profile.contactInvite[lang] }}</p>
    <ContactLinks :lang="lang" />
  </section>
</template>

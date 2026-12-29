<script setup lang="ts">
import { formatDuration, formatPeriod } from '../content/dates'
import { experience } from '../content/experience'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'
import CatPerch from './CatPerch.vue'
import TechChips from './TechChips.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
</script>

<template>
  <template v-for="(job, index) in experience" :key="job.id">
    <CatPerch v-if="index" id="between" :lang="lang" />
    <article class="card job">
      <h3>{{ job.role[lang] }}</h3>
      <p class="company">{{ job.company }}</p>
      <p class="period">{{ formatPeriod(job.start, job.end) }} ({{ formatDuration(job.start, job.end, lang) }})</p>
      <p v-if="job.focus">{{ job.focus[lang] }}</p>
      <ul class="highlights">
        <li v-for="item in job.highlights" :key="item.label.pt"><strong>{{ item.value[lang] }}</strong> {{ item.label[lang] }}</li>
      </ul>
      <details>
        <summary>{{ t.details }}<span class="sr-only">: {{ job.company }}</span></summary>
        <TechChips :items="job.tech" :label="t.tech" />
        <ul class="bullets">
          <li v-for="detail in job.details" :key="detail.pt">{{ detail[lang] }}</li>
        </ul>
      </details>
    </article>
  </template>
</template>

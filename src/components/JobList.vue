<script setup lang="ts">
import { formatDuration, formatPeriod } from '../content/dates'
import { experience } from '../content/experience'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'
import TechChips from './TechChips.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
</script>

<template>
  <div class="timeline">
    <article v-for="job in experience" :key="job.id" class="job">
      <div class="card">
        <p class="period">{{ formatPeriod(job.start, job.end) }} ({{ formatDuration(job.start, job.end, lang) }})</p>
        <h3>{{ job.role[lang] }}</h3>
        <p class="company">{{ job.company }}</p>
        <p v-if="job.focus">{{ job.focus[lang] }}</p>
        <TechChips :items="job.tech" :label="t.tech" />
      </div>
      <ul class="highlights">
        <li v-for="item in job.highlights" :key="item.label.pt"><strong>{{ item.value[lang] }}</strong> {{ item.label[lang] }}</li>
      </ul>
      <details>
        <summary>{{ t.details }}<span class="sr-only">: {{ job.company }}</span></summary>
        <ul class="detail-cards">
          <li v-for="detail in job.details" :key="detail.pt" class="card">{{ detail[lang] }}</li>
        </ul>
      </details>
    </article>
  </div>
</template>

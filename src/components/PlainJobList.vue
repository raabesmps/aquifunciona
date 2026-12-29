<script setup lang="ts">
import { formatDuration, formatPeriod } from '../content/dates'
import { experience } from '../content/experience'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
</script>

<template>
  <article v-for="job in experience" :key="job.id">
    <h3>{{ job.role[lang] }} · {{ job.company }}</h3>
    <p>{{ formatPeriod(job.start, job.end) }} ({{ formatDuration(job.start, job.end, lang) }})</p>
    <p v-if="job.focus">{{ job.focus[lang] }}</p>
    <ul>
      <li v-for="item in job.highlights" :key="item.label.pt"><strong>{{ item.value[lang] }}</strong> {{ item.label[lang] }}</li>
    </ul>
    <p>{{ t.tech }}: {{ job.tech.join(' · ') }}</p>
    <ul>
      <li v-for="detail in job.details" :key="detail.pt">{{ detail[lang] }}</li>
    </ul>
  </article>
</template>

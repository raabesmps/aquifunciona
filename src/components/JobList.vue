<script setup lang="ts">
import { formatDuration, formatPeriod } from '../content/dates'
import { experience } from '../content/experience'
import { dictionaries } from '../i18n'
import type { Job } from '../content/types'
import type { Lang } from '../routes'
import BoldNumbers from './BoldNumbers.vue'
import TechChips from './TechChips.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
/** Quantos itens ficam à vista; o resto abre sob demanda. */
const SHOWN = 4
const others = (job: Job) => job.tech.filter((name) => !job.mainTech.includes(name))
</script>

<template>
  <div class="timeline">
    <template v-for="job in experience" :key="job.id">
      <article class="card job">
        <div class="job-side">
          <p class="period">{{ formatPeriod(job.start, job.end) }} ({{ formatDuration(job.start, job.end, lang) }})</p>
          <h3>{{ job.role[lang] }}</h3>
          <p class="company">{{ job.company }}</p>
          <p v-if="job.focus" class="focus">{{ job.focus[lang] }}</p>
          <ul v-if="job.highlights.length" class="highlights">
            <li v-for="item in job.highlights" :key="item.label.pt"><strong>{{ item.value[lang] }}</strong> {{ item.label[lang] }}</li>
          </ul>
          <TechChips :items="job.mainTech" :label="t.tech" />
          <details class="more-tech">
            <summary>{{ t.moreTech }} ({{ others(job).length }})<span class="sr-only">: {{ job.company }}</span></summary>
            <TechChips :items="others(job)" :label="t.moreTech" />
          </details>
        </div>
        <div class="job-main">
          <ul class="bullets">
            <li v-for="detail in job.details.slice(0, SHOWN)" :key="detail.pt"><BoldNumbers :text="detail[lang]" /></li>
          </ul>
          <details v-if="job.details.length > SHOWN">
            <summary>{{ t.moreDetails }} ({{ job.details.length - SHOWN }})<span class="sr-only">: {{ job.company }}</span></summary>
            <ul class="bullets">
              <li v-for="detail in job.details.slice(SHOWN)" :key="detail.pt"><BoldNumbers :text="detail[lang]" /></li>
            </ul>
          </details>
        </div>
      </article>
    </template>
  </div>
</template>

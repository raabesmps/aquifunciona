<script setup lang="ts">
import { profile } from '../content/profile'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]
/** A página é gerada no build: o ano é o da publicação. */
const year = new Date().getFullYear()
</script>

<!-- discreto: o contato é a seção de cima, aqui não se repete -->
<template>
  <footer class="site-footer">
    <div class="wrap foot-info">
      <p><strong>{{ profile.name }}</strong> · {{ profile.availability[lang] }}</p>
      <nav :aria-label="t.labels.footerNav">
        <ul>
          <li v-for="id in (['projects', 'experience', 'stack', 'contact'] as const)" :key="id"><a :href="`#${id}`">{{ t.sections[id] }}</a></li>
          <li><a href="#content">{{ t.labels.top }}</a></li>
        </ul>
      </nav>
      <p>© {{ year }}</p>
    </div>
  </footer>
</template>

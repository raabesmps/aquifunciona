<script setup lang="ts">
import { profile } from '../content/profile'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'
import ContactLinks from './ContactLinks.vue'
import OrangeCat from './OrangeCat.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].sections
</script>

<template>
  <section class="night-sea" aria-labelledby="contact">
    <span class="moon" aria-hidden="true" />
    <h2 id="contact">{{ t.contact }}</h2>
    <p>{{ profile.contactInvite[lang] }}</p>
    <ContactLinks :lang="lang" />
    <div class="shore" aria-hidden="true">
      <svg class="lighthouse" viewBox="0 0 60 120" width="60" height="120">
        <path class="beam" d="M30 24 -40 4v40z" fill="#ffd66b" opacity=".18" />
        <path d="M20 112 24 34h12l4 78z" fill="#f4efe2" />
        <path d="M22.500 62h15l1 16h-17z" fill="#c2453a" />
        <rect x="22" y="18" width="16" height="16" fill="#ffd66b" />
        <path d="M19 19 30 8l11 11z" fill="#c2453a" />
      </svg>
      <OrangeCat />
    </div>
    <svg class="waves" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
      <path class="wave back" d="M0 40q75-30 150 0t150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0v50H0z" fill="#12405a" />
      <path class="wave front" d="M0 60q100-30 200 0t200 0 200 0 200 0 200 0 200 0 200 0v30H0z" fill="#0b2b42" />
    </svg>
  </section>
</template>

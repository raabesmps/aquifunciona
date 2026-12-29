<script setup lang="ts">
import { profile } from '../content/profile'
import { dictionaries } from '../i18n'
import { routeFor, type Lang } from '../routes'
import CatPerch from './CatPerch.vue'
import ContactLinks from './ContactLinks.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]
/** A página é gerada no build: o ano é o da publicação. */
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer sec sec-contact">
    <section aria-labelledby="contact">
      <!-- o gato senta na borda de cima do rodapé -->
      <div class="wrap head">
        <h2 id="contact">{{ t.sections.contact }}</h2>
        <CatPerch id="contact" :lang="lang" />
      </div>
      <div class="foot-body">
        <div class="wrap">
          <p class="invite">{{ profile.contactInvite[lang] }}</p>
          <ContactLinks :lang="lang" />
          <div class="foot-info">
            <p><strong>{{ profile.name }}</strong><br>{{ profile.availability[lang] }}</p>
            <nav :aria-label="t.sections.contact">
              <ul>
                <li v-for="id in (['projects', 'experience', 'stack'] as const)" :key="id"><a :href="`#${id}`">{{ t.sections[id] }}</a></li>
                <li><a :href="routeFor('devplay', lang).path">{{ t.home.devplayLink }}</a></li>
              </ul>
            </nav>
            <p>© {{ year }}</p>
          </div>
        </div>
      </div>
    </section>
  </footer>
</template>

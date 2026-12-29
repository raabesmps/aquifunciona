<script setup lang="ts">
import { computed, type Component } from 'vue'
import AppIcon from './components/AppIcon.vue'
import { dictionaries } from './i18n'
import { glyphs } from './glyphs'
import { routeFor, type Route } from './routes'

const props = defineProps<{ route: Route; page: Component }>()

const t = computed(() => dictionaries[props.route.lang])
const otherLanguage = computed(() => routeFor(props.route.page, props.route.lang === 'pt' ? 'en' : 'pt'))
const sections = ['projects', 'experience', 'stack', 'contact'] as const
</script>

<template>
  <a class="skip-link" href="#content">{{ t.skipToContent }}</a>
  <header class="site-header">
    <nav v-if="route.page === 'home'" :aria-label="t.labels.sections">
      <ul>
        <li v-for="id in sections" :key="id"><a :href="`#${id}`">{{ t.sections[id] }}</a></li>
      </ul>
    </nav>
    <label v-if="route.page === 'home'" class="pause">
      <input id="pause-motion" type="checkbox">
      <AppIcon :path="glyphs.pause" />
      <span>{{ t.labels.pauseMotion }}</span>
    </label>
    <a
      class="language"
      :href="otherLanguage.page === 'notFound' ? routeFor('home', otherLanguage.lang).path : otherLanguage.path"
      :hreflang="t.languageSwitch.lang"
      :lang="t.languageSwitch.lang"
    >
      {{ t.languageSwitch.label }}
    </a>
  </header>
  <main id="content" tabindex="-1">
    <component :is="page" :lang="route.lang" />
  </main>
</template>

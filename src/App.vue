<script setup lang="ts">
import { computed, type Component } from 'vue'
import { dictionaries } from './i18n'
import { routeFor, type Route } from './routes'

const props = defineProps<{ route: Route; page: Component }>()

const t = computed(() => dictionaries[props.route.lang])
const otherLanguage = computed(() => routeFor(props.route.page, props.route.lang === 'pt' ? 'en' : 'pt'))
</script>

<template>
  <a class="skip-link" href="#content">{{ t.skipToContent }}</a>
  <header class="site-header">
    <a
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

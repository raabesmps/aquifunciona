<script setup lang="ts">
import { computed, type Component } from 'vue'
import AppIcon from './components/AppIcon.vue'
import SiteFooter from './components/SiteFooter.vue'
import { dictionaries } from './i18n'
import { profile } from './content/profile'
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
    <div class="wrap bar">
      <a class="brand" :href="routeFor('home', route.lang).path">{{ profile.name }}</a>
      <nav v-if="route.page === 'home'" :aria-label="t.labels.sections">
        <ul>
          <li v-for="id in sections" :key="id"><a :href="`#${id}`">{{ t.sections[id] }}</a></li>
        </ul>
      </nav>
      <details v-if="route.page === 'home'" class="menu">
        <summary class="tool" :aria-label="t.labels.menu" :title="t.labels.menu"><AppIcon :path="glyphs.menu" /></summary>
        <nav :aria-label="t.labels.sections">
          <ul>
            <li v-for="id in sections" :key="id"><a :href="`#${id}`">{{ t.sections[id] }}</a></li>
          </ul>
        </nav>
      </details>
      <label v-if="route.page === 'home'" class="tool pause" :title="t.labels.pauseMotion">
        <input id="pause-motion" type="checkbox" class="sr-only" :aria-label="t.labels.pauseMotion">
        <AppIcon :path="glyphs.pause" class="when-running" />
        <AppIcon :path="glyphs.play" class="when-stopped" />
      </label>
      <button type="button" class="tool theme" data-theme-toggle :aria-label="t.labels.theme" :title="t.labels.theme">
        <AppIcon :path="glyphs.moon" class="to-dark" />
        <AppIcon :path="glyphs.sun" class="to-light" />
      </button>
      <a
        class="language"
        :href="otherLanguage.page === 'notFound' ? routeFor('home', otherLanguage.lang).path : otherLanguage.path"
        :hreflang="t.languageSwitch.lang"
        :lang="t.languageSwitch.lang"
      >
        <span class="long">{{ t.languageSwitch.label }}</span>
        <span class="short" aria-hidden="true">{{ route.lang === 'pt' ? 'EN' : 'PT' }}</span>
      </a>
    </div>
  </header>
  <main id="content" class="wrap" tabindex="-1">
    <component :is="page" :lang="route.lang" />
  </main>
  <SiteFooter v-if="route.page === 'home'" :lang="route.lang" />
</template>

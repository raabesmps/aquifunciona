<script setup lang="ts">
import { cvPath } from '../content/cv'
import { email, profile } from '../content/profile'
import { dictionaries } from '../i18n'
import { glyphs } from '../glyphs'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels

const links = [
  { text: t.cvShort, label: t.downloadCv, href: cvPath(props.lang), icon: glyphs.download, primary: true },
  { text: 'LinkedIn', href: profile.linkedin, icon: glyphs.linkedin },
  { text: t.email, href: `mailto:${email}`, icon: glyphs.email },
  { text: 'GitHub', href: profile.github, icon: glyphs.github },
]
</script>

<template>
  <ul class="contacts">
    <li v-for="link in links" :key="link.text">
      <a :class="{ primary: link.primary }" :href="link.href" :download="link.primary ? '' : undefined" :aria-label="link.label">
        <AppIcon :path="link.icon" />
        {{ link.text }}
      </a>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { cvPath } from '../content/cv'
import { email, profile } from '../content/profile'
import { dictionaries } from '../i18n'
import { glyphs } from '../glyphs'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ lang: Lang; iconsOnly?: boolean }>()
const t = dictionaries[props.lang].labels

const links = [
  { text: t.cvShort, label: t.downloadCv, href: cvPath(props.lang), icon: glyphs.download, primary: true },
  { text: 'LinkedIn', label: props.iconsOnly ? 'LinkedIn' : undefined, href: profile.linkedin, icon: glyphs.linkedin },
  { text: t.email, label: props.iconsOnly ? t.email : undefined, href: `mailto:${email}`, icon: glyphs.email },
  { text: 'GitHub', label: props.iconsOnly ? 'GitHub' : undefined, href: profile.github, icon: glyphs.github },
]
</script>

<template>
  <ul class="contacts" :class="{ icons: iconsOnly }">
    <li v-for="link in links" :key="link.text">
      <a :class="{ primary: link.primary }" :href="link.href" :download="link.primary ? '' : undefined" :aria-label="link.label">
        <AppIcon :path="link.icon" />
        <span v-if="iconsOnly" class="tip" aria-hidden="true">{{ link.text }}</span>
        <template v-else>{{ link.text }}</template>
      </a>
    </li>
  </ul>
</template>

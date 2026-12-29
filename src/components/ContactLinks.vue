<script setup lang="ts">
import { cvPath } from '../content/cv'
import { email, profile } from '../content/profile'
import { dictionaries } from '../i18n'
import { glyphs } from '../glyphs'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
</script>

<template>
  <ul class="contacts">
    <li><a class="primary" :href="cvPath(lang)" download :aria-label="t.downloadCv"><AppIcon :path="glyphs.download" />{{ t.cvShort }}</a></li>
    <li><a :href="profile.linkedin"><AppIcon :path="glyphs.linkedin" />LinkedIn</a></li>
    <li><a :href="`mailto:${email}`"><AppIcon :path="glyphs.email" />{{ t.email }}</a></li>
    <li><a :href="profile.github"><AppIcon :path="glyphs.github" />GitHub</a></li>
  </ul>
</template>

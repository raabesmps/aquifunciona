<script setup lang="ts">
import { cvPath } from '../content/cv'
import { email, profile } from '../content/profile'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].labels
</script>

<template>
  <ul class="contacts">
    <li><a :href="cvPath(lang)" download>{{ t.downloadCv }}</a></li>
    <li><a :href="profile.linkedin">LinkedIn</a></li>
    <li><a :href="`mailto:${email}`">{{ t.email }}</a></li>
    <li><a :href="profile.github">GitHub</a></li>
  </ul>
</template>

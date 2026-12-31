<script setup lang="ts">
import { cvPath } from '../content/cv'
import { email, profile } from '../content/profile'
import { glyphs } from '../glyphs'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'
import CatPerch from './CatPerch.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang]
const other: Lang = props.lang === 'pt' ? 'en' : 'pt'
</script>

<template>
  <section class="sec sec-contact" aria-labelledby="contact">
    <div class="head">
      <h2 id="contact">{{ t.contact.title }}</h2>
      <CatPerch id="contact" :lang="lang" />
    </div>
    <div class="card talk">
      <p>{{ t.contact.text }}</p>
      <ul class="contacts">
        <li><a class="primary" :href="`mailto:${email}`"><AppIcon :path="glyphs.email" />{{ t.contact.email }}</a></li>
        <li><a :href="profile.linkedin"><AppIcon :path="glyphs.linkedin" />LinkedIn</a></li>
        <li><a :href="profile.github"><AppIcon :path="glyphs.github" />GitHub</a></li>
        <li><a :href="cvPath(lang)" download><AppIcon :path="glyphs.download" />{{ t.labels.cvShort }}</a></li>
      </ul>
      <p class="address">
        <span class="mail">{{ email }}</span>
        <!-- só aparece com script: sem ele, o endereço se seleciona à mão -->
        <button type="button" class="copy" hidden :data-copy="email" :data-done="t.contact.copied" :data-fallback="t.contact.selected" :aria-label="t.contact.copyLabel">{{ t.contact.copy }}</button>
      </p>
      <p class="copy-status" role="status" />
      <p class="other-cv"><a :href="cvPath(other)" :hreflang="t.languageSwitch.lang" download>{{ t.contact.otherCv }}</a></p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { siDevdotto, siMedium } from 'simple-icons'
import { profile } from '../content/profile'
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ lang: Lang }>()
const t = dictionaries[props.lang].writing
const channels = [
  { name: 'DEV.to', href: profile.devto, icon: siDevdotto.path },
  { name: 'Medium', href: profile.medium, icon: siMedium.path },
]
</script>

<!-- só dois links: nada de feed, widget ou pedido a outro serviço -->
<template>
  <section class="sec sec-writing" aria-labelledby="writing">
    <div class="head">
      <h2 id="writing">{{ t.title }}</h2>
    </div>
    <div class="card writing">
      <p>{{ t.text }}</p>
      <ul class="contacts">
        <li v-for="channel in channels" :key="channel.name">
          <a :href="channel.href"><AppIcon :path="channel.icon" />{{ channel.name }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>

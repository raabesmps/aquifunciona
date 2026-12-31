/**
 * O que buscadores, redes sociais e assistentes de IA leem. Tudo sai do
 * conteúdo aprovado em src/content; nada é escrito aqui em nome de ninguém.
 */
import { experienceClaim, sentence } from './content/metrics'
import { profile } from './content/profile'
import { projects } from './content/projects'
import { dictionaries } from './i18n'
import { routeFor, routes, type Lang, type Route } from './routes'

export const SITE = profile.website

export const absolute = (path: string) => new URL(path, `${SITE}/`).href

/** Frase factual: quem é, o que faz e a disponibilidade. */
export const about = (lang: Lang) =>
  `${profile.name}, ${profile.role[lang]}. ${profile.focus[lang]}. ${sentence(experienceClaim[lang])}. ${profile.availability[lang]}.`

/** O DevPlay não é anunciado: sem sitemap, cartão nem dados estruturados. */
const indexable = routes.filter((route) => route.page === 'home')

export interface Seo {
  canonical: string
  alternates: { hreflang: string; href: string }[]
  image: string
  locale: string
  alternateLocale: string
  siteName: string
  jsonLd: string
}

const jsonLd = (lang: Lang) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: profile.name,
        jobTitle: profile.role[lang],
        description: about(lang),
        url: `${SITE}/`,
        sameAs: [profile.linkedin, profile.github, profile.devto, profile.medium],
        knowsAbout: profile.mainStack,
        seeks: { '@type': 'Demand', name: profile.availability[lang] },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: profile.name,
        url: `${SITE}/`,
        inLanguage: ['pt-BR', 'en'],
        author: { '@id': `${SITE}/#person` },
      },
    ],
  }).replaceAll('<', '\\u003c')

/** 404 e DevPlay não têm canonical nem cartão: não são indexadas. */
export function seoFor(route: Route): Seo | undefined {
  if (route.page !== 'home') return undefined
  const other: Lang = route.lang === 'pt' ? 'en' : 'pt'
  return {
    canonical: absolute(route.path),
    alternates: [
      { hreflang: 'pt-BR', href: absolute(routeFor(route.page, 'pt').path) },
      { hreflang: 'en', href: absolute(routeFor(route.page, 'en').path) },
      { hreflang: 'x-default', href: absolute(routeFor(route.page, 'pt').path) },
    ],
    image: absolute(`/og/${route.page}-${route.lang}.png`),
    locale: dictionaries[route.lang].htmlLang === 'pt-BR' ? 'pt_BR' : 'en_US',
    alternateLocale: other === 'pt' ? 'pt_BR' : 'en_US',
    siteName: profile.name,
    jsonLd: jsonLd(route.lang),
  }
}

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`

export const sitemap = () =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...indexable.map((route) => {
      const seo = seoFor(route)!
      const links = seo.alternates.map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('')
      return `  <url><loc>${seo.canonical}</loc>${links}</url>`
    }),
    '</urlset>',
    '',
  ].join('\n')

/** Resumo em texto para assistentes de IA (llmstxt.org). Sem e-mail. */
export const llms = () => {
  const section = (lang: Lang, titles: { projects: string; links: string; code: string }) => [
    `> ${about(lang)}`,
    '',
    `${dictionaries[lang].labels.mainStack}: ${profile.mainStack.join(', ')}.`,
    '',
    `## ${titles.projects}`,
    ...projects.map((p) => `- [${p.name[lang]}](${p.url}): ${p.summary[lang]} ${titles.code}: ${p.repo}`),
    '',
    `## ${titles.links}`,
    `- [Site](${absolute(routeFor('home', lang).path)})`,
    `- [LinkedIn](${profile.linkedin})`,
    `- [GitHub](${profile.github})`,
    `- [DEV.to](${profile.devto})`,
    `- [Medium](${profile.medium})`,
    '',
  ]
  return [
    `# ${profile.name}`,
    '',
    ...section('pt', { projects: 'Projetos', links: 'Links', code: 'Código' }),
    '---',
    '',
    ...section('en', { projects: 'Projects', links: 'Links', code: 'Code' }),
  ].join('\n')
}

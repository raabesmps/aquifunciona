/** Currículo montado a partir do mesmo conteúdo das páginas. O PDF é gerado no build. */
import { dictionaries } from '../i18n'
import type { Lang } from '../routes'
import { certificates, education } from './education'
import { experience } from './experience'
import { formatDuration, formatPeriod, formatStudy } from './dates'
import { email, profile } from './profile'
import { projects } from './projects'
import { stack } from './stack'

export interface CvSection {
  title: string
  entries: { heading?: string; subheading?: string; lines: string[]; bullets: string[] }[]
}

export interface Cv {
  lang: string
  fileName: string
  name: string
  role: string
  headline: string
  contacts: { text: string; url?: string }[]
  sections: CvSection[]
}

export const cvPath = (lang: Lang) => `/cv/cv-raabe-sampaio-${lang}.pdf`

export function buildCv(lang: Lang): Cv {
  const t = dictionaries[lang]
  const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '')
  return {
    lang: t.htmlLang,
    fileName: cvPath(lang).slice(1),
    name: profile.name,
    role: profile.role[lang],
    headline: profile.headline[lang],
    contacts: [
      { text: profile.availability[lang] },
      { text: email, url: `mailto:${email}` },
      { text: bare(profile.linkedin), url: profile.linkedin },
      { text: bare(profile.github), url: profile.github },
      { text: bare(profile.website), url: profile.website },
    ],
    sections: [
      { title: t.sections.summary, entries: [{ lines: [profile.summary[lang]], bullets: [] }] },
      {
        title: t.sections.stack,
        entries: [
          {
            lines: stack.map((area) => `${area.title[lang]}: ${area.items.map((item) => item[lang]).join(', ')}`),
            bullets: [],
          },
        ],
      },
      {
        title: t.sections.experience,
        entries: experience.map((job) => ({
          heading: `${job.role[lang]} · ${job.company}`,
          subheading: `${formatPeriod(job.start, job.end)} (${formatDuration(job.start, job.end, lang)})`,
          lines: job.focus ? [job.focus[lang]] : [],
          bullets: job.details.map((detail) => detail[lang]),
        })),
      },
      {
        title: t.sections.projects,
        entries: projects.flatMap((project) =>
          project.cv
            ? [
                {
                  heading: `${project.name[lang]} | ${project.cv.tech[lang]}`,
                  subheading: bare(project.repo),
                  lines: [project.cv.text[lang]],
                  bullets: [],
                },
              ]
            : [],
        ),
      },
      {
        title: t.sections.education,
        entries: education.map((item) => ({
          heading: `${item.course[lang]} · ${item.institution}`,
          subheading: formatStudy(item.start, item.end, t.labels),
          lines: [],
          bullets: [],
        })),
      },
      {
        title: t.sections.certificates,
        entries: [
          {
            lines: [],
            bullets: certificates.map((c) => `${c.name[lang]} · ${c.issuer[lang]} (${c.year})`),
          },
        ],
      },
      {
        title: t.sections.languages,
        entries: [{ lines: [profile.languages.map((l) => l[lang]).join(' · ')], bullets: [] }],
      },
    ],
  }
}

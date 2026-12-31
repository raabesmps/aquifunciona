import type { Lang } from '../routes'

/** Texto traduzível. Os dois idiomas são obrigatórios: faltou um, o typecheck quebra. */
export type Text = Readonly<Record<Lang, string>>

/** Ano e mês, no formato AAAA-MM. */
export type Month = `${number}-${number}`

export interface Profile {
  name: string
  role: Text
  /** Especialidade, logo abaixo do cargo. */
  focus: Text
  availability: Text
  /** Resumo usado no currículo. */
  summary: Text
  headline: Text
  mainStack: readonly string[]
  /** Separado para não aparecer inteiro no repositório (coleta automática). */
  email: { user: string; domain: string }
  about: Text
  linkedin: string
  github: string
  devto: string
  medium: string
  website: string
  languages: readonly Text[]
}

export interface StackArea {
  id: string
  title: Text
  items: readonly Text[]
}

export interface Project {
  id: string
  name: Text
  summary: Text
  tech: readonly string[]
  url: string
  repo: string
  /** Só nos projetos que têm demo publicada com versão. */
  version?: string
  inProgress?: boolean
  devlog?: string
  /** Texto e tecnologias no currículo. Só os projetos que entram nele. */
  cv?: { text: Text; tech: Text }
  /** Projetos em destaque têm o caso contado. */
  story?: {
    challenge: Text
    solution: Text
    outcome: { kind: 'result' | 'now'; text: Text }
  }
}

export interface Job {
  id: string
  company: string
  role: Text
  start: Month
  end: Month
  focus?: Text
  tech: readonly string[]
  /** As que aparecem sem abrir nada; o resto fica na expansão. */
  mainTech: readonly string[]
  highlights: readonly { value: Text; label: Text }[]
  details: readonly Text[]
}

export interface Education {
  id: string
  course: Text
  institution: string
  start: Month
  /** Sem data de término: matrícula ativa, mostrada pelo mês de início. */
  end?: Month
}

export interface Certificate {
  id: string
  name: Text
  issuer: Text
  year: number
}

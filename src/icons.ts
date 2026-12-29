/**
 * Ícones decorativos. Marcas vêm do simple-icons (CC0); as demais são traços
 * próprios. Tecnologia sem ícone aparece só com o nome.
 */
import {
  siApacheairflow, siClaude, siCodeigniter, siCss, siDocker, siFigma, siGitlab, siGooglegemini,
  siGrafana, siGraphql, siHtml5, siJavascript, siLaravel, siLeaflet, siMediapipe, siMongodb, siMysql,
  siNextdotjs, siNodedotjs, siNuxt, siPaypal, siPhp, siPostgresql, siPython, siRabbitmq, siReact, siRedis,
  siSentry, siTailwindcss, siTypescript, siVitest, siVuedotjs, siWebassembly, siWordpress,
} from 'simple-icons'

interface Brand {
  path: string
  hex: string
}

const brands: Record<string, Brand> = {
  PHP: siPhp, Laravel: siLaravel, 'Vue.js': siVuedotjs, Vue: siVuedotjs, TypeScript: siTypescript,
  JavaScript: siJavascript, React: siReact, 'Node.js': siNodedotjs, Python: siPython, PostgreSQL: siPostgresql,
  MySQL: siMysql, MongoDB: siMongodb, Redis: siRedis, GraphQL: siGraphql, Docker: siDocker, RabbitMQ: siRabbitmq,
  'Nuxt.js': siNuxt, 'Tailwind CSS': siTailwindcss, HTML: siHtml5, CSS: siCss, Sentry: siSentry,
  Grafana: siGrafana, Vitest: siVitest, 'GitLab CI/CD': siGitlab, WordPress: siWordpress,
  CodeIgniter: siCodeigniter, Leaflet: siLeaflet, 'Next.js': siNextdotjs, WebAssembly: siWebassembly,
  MediaPipe: siMediapipe, Claude: siClaude, 'Claude Code': siClaude, Gemini: siGooglegemini, PayPal: siPaypal,
  Figma: siFigma, 'Apache Airflow': siApacheairflow,
}

/** "Laravel 13" e "Vue 3" usam o ícone de "Laravel" e "Vue". */
export const brandFor = (name: string): Brand | undefined => brands[name] ?? brands[name.replace(/ \d+$/, '')]

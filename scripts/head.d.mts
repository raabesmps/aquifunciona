export function shouldNoindex(page: string, context: string | undefined): boolean
export function buildHead(options: {
  title: string
  description: string
  noindex: boolean
  seo?: import('../src/seo').Seo
  styles?: string[]
  preloads?: string[]
}): string
export function hideEmail(html: string, address: string): string

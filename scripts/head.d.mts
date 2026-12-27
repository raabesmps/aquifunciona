export function shouldNoindex(page: string, context: string | undefined): boolean
export function buildHead(options: {
  title: string
  description: string
  noindex: boolean
  styles?: string[]
  preloads?: string[]
}): string

/**
 * Servidor de teste que imita o Netlify: lê headers e redirects do
 * netlify.toml, resolve URL sem .html e devolve 404 de verdade.
 * Serve para CI e conferência local, nunca para produção.
 */
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'
import { parse } from 'smol-toml'

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
}

const matches = (pattern, path) =>
  pattern.endsWith('*') ? path.startsWith(pattern.slice(0, -1)) : path === pattern

async function read(root, path) {
  const file = normalize(join(root, path))
  if (!file.startsWith(normalize(root) + sep)) return null
  try {
    return { file, body: await readFile(file) }
  } catch {
    return null
  }
}

export async function startServer({ port = 4173, root = 'dist' } = {}) {
  const config = parse(await readFile('netlify.toml', 'utf8'))

  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    const moved = (config.redirects ?? []).find((r) => r.status === 301 && matches(r.from, path))
    if (moved) return response.writeHead(301, { Location: moved.to }).end()

    const trimmed = path.replace(/\/+$/, '')
    const candidates = trimmed ? [trimmed, `${trimmed}.html`, `${trimmed}/index.html`] : ['/index.html']

    let found = null
    let status = 200
    for (const candidate of candidates) {
      found = await read(root, candidate)
      if (found) break
    }
    if (!found) {
      const rule = (config.redirects ?? []).find((r) => r.status === 404 && matches(r.from, path))
      status = 404
      found = await read(root, rule?.to ?? '/404.html')
    }

    for (const block of config.headers ?? []) {
      if (!matches(block.for, path)) continue
      for (const [name, value] of Object.entries(block.values)) response.setHeader(name, value)
    }
    if (!found) return response.writeHead(404).end()

    response.setHeader('Content-Type', types[extname(found.file)] ?? 'application/octet-stream')
    const gzip = /\bgzip\b/.test(request.headers['accept-encoding'] ?? '')
    if (gzip) response.setHeader('Content-Encoding', 'gzip')
    response.writeHead(status).end(gzip ? gzipSync(found.body) : found.body)
  })

  await new Promise((resolve) => server.listen(port, resolve))
  return server
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await startServer()
  console.log('Servindo dist/ em http://localhost:4173')
}

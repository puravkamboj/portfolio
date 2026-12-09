import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const DIST_SERVER = path.join(ROOT, 'dist-server')

function escAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function injectHeadAndRoot(template, { html, route }) {
  const { meta, schema } = route
  let out = template

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(meta.title)}</title>`)
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escAttr(meta.canonical)}" />`
  )
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escAttr(meta.description)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escAttr(meta.canonical)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escAttr(meta.title)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escAttr(meta.description)}" />`
  )
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escAttr(meta.ogImage)}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escAttr(meta.title)}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escAttr(meta.description)}" />`
  )
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escAttr(meta.ogImage)}" />`
  )
  out = out.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
  )
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  return out
}

function buildSitemapXml(routes) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map((r) => {
      const priority = r === '/' ? '1.0' : r.startsWith('/projects/') ? '0.8' : '0.9'
      return `  <url>\n    <loc>https://puravkamboj.com${r}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

async function main() {
  const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
  const serverEntry = pathToFileURL(path.join(DIST_SERVER, 'entry-server.js')).href
  const { render, ALL_PRERENDER_ROUTES } = await import(serverEntry)

  for (const routePath of ALL_PRERENDER_ROUTES) {
    const rendered = render(routePath)
    const finalHtml = injectHeadAndRoot(template, rendered)
    const relDir = routePath.replace(/^\/|\/$/g, '')
    const outFile = relDir ? path.join(DIST, relDir, 'index.html') : path.join(DIST, 'index.html')
    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, finalHtml)
    console.log(`Prerendered ${routePath} -> ${path.relative(ROOT, outFile)} (${finalHtml.length} bytes)`)
  }

  const sitemapXml = buildSitemapXml(ALL_PRERENDER_ROUTES)
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml)
  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml)
  console.log(`Updated sitemap.xml with ${ALL_PRERENDER_ROUTES.length} URLs`)

  fs.rmSync(DIST_SERVER, { recursive: true, force: true })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

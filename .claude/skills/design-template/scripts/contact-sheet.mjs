import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'

const [out, filter = '', port = '5198'] = process.argv.slice(2)
if (!out) {
  console.log('Usage: node .claude/skills/design-template/scripts/contact-sheet.mjs <out-dir> [occasion|id,…] [port]')
  process.exit(1)
}
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
await page.goto(`http://localhost:${port}/`)
const result = await page.evaluate(async (filter) => {
  const { ideaOptions } = await import('/src/templates/catalog.ts')
  const { IDEAS } = await import('/src/templates/ideas/index.ts')
  const { renderIdea } = await import('/src/templates/ideas/preview.ts')
  const wanted = filter ? filter.split(',') : null
  const list = ideaOptions(IDEAS, 'portrait').filter((o) => !wanted || wanted.includes(o.occasion) || wanted.includes(o.id.slice(5)))
  const W = 1800, ROW = 260, HEAD = 34
  const strips = [], failed = []
  for (const o of list) {
    try {
      strips.push([o, await renderIdea(o, 'portrait', ROW)])
    } catch (e) {
      failed.push(`${o.id}: ${e}`)
    }
  }
  const c = document.createElement('canvas')
  c.width = W
  c.height = Math.max(1, strips.length * (ROW + HEAD) + 12)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, c.width, c.height)
  strips.forEach(([o, s], i) => {
    const y = i * (ROW + HEAD) + 12
    ctx.fillStyle = '#111111'
    ctx.font = '22px sans-serif'
    ctx.fillText(`${o.id.slice(5)}  ·  ${o.name}  ·  ${o.slides} slides · ${o.layout.slots.length} photos`, 8, y + 20)
    const k = Math.min(1, (W - 16) / s.width)
    ctx.drawImage(s, 8, y + HEAD - 6, s.width * k, s.height * k)
  })
  return { url: c.toDataURL('image/jpeg', 0.82), count: strips.length, failed }
}, filter)
const file = `${out}/${(filter || 'all').replace(/[^a-z0-9-]+/gi, '_')}.jpg`
writeFileSync(file, Buffer.from(result.url.split(',')[1], 'base64'))
console.log(`${result.count} designs -> ${file}`)
for (const f of [...result.failed, ...errors]) console.log(`FAIL ${f}`)
if (result.failed.length || errors.length || !result.count) process.exitCode = 1
await browser.close()

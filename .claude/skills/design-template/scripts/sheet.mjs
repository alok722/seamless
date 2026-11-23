import { chromium } from 'playwright'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const [kind, out, ...args] = process.argv.slice(2)
if (!['samples', 'stickers'].includes(kind) || !out) {
  console.log('Usage: node .claude/skills/design-template/scripts/sheet.mjs samples <out.jpg> [theme…]')
  console.log('       node .claude/skills/design-template/scripts/sheet.mjs stickers <out.jpg> <sticker-id…>')
  process.exit(1)
}
let cells
if (kind === 'samples') {
  const all = JSON.parse(readFileSync('src/templates/ideas/samples.json', 'utf8'))
  cells = Object.entries(all)
    .filter(([theme]) => !args.length || args.includes(theme))
    .flatMap(([theme, list]) => list.map((p) => `${theme}/${p.id}.jpg`))
} else cells = args
if (!cells.length) {
  console.log('Nothing to draw')
  process.exit(1)
}
mkdirSync(dirname(out), { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto('http://localhost:5198/')
const result = await page.evaluate(
  async ({ kind, cells }) => {
    const CELL = kind === 'samples' ? 220 : 120
    const LABEL = 22
    const cols = Math.max(1, Math.floor(1800 / CELL))
    const rows = Math.ceil(cells.length / cols)
    const c = document.createElement('canvas')
    c.width = cols * CELL
    c.height = rows * (CELL + LABEL)
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.font = '12px sans-serif'
    const failed = []
    const { loadStickerImage } = kind === 'stickers' ? await import('/src/stickers/builtin.ts') : {}
    for (let i = 0; i < cells.length; i++) {
      const x = (i % cols) * CELL
      const y = Math.floor(i / cols) * (CELL + LABEL)
      try {
        let img
        if (kind === 'samples') {
          const res = await fetch(`/samples/themes/${cells[i]}`)
          if (!res.ok) throw new Error(String(res.status))
          img = await createImageBitmap(await res.blob())
        } else {
          img = await loadStickerImage({ set: 'builtin', id: cells[i] }, 200)
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(x, y, CELL / 2, CELL)
          ctx.fillStyle = '#16161c'
          ctx.fillRect(x + CELL / 2, y, CELL / 2, CELL)
        }
        const k = Math.min((CELL - 8) / img.width, (CELL - 8) / img.height)
        ctx.drawImage(img, x + (CELL - img.width * k) / 2, y + (CELL - img.height * k) / 2, img.width * k, img.height * k)
      } catch (e) {
        failed.push(`${cells[i]}: ${e}`)
        ctx.fillStyle = '#c62828'
        ctx.fillText('missing', x + 8, y + CELL / 2)
      }
      ctx.fillStyle = '#111111'
      ctx.fillText(cells[i].replace(/\.jpg$/, ''), x + 4, y + CELL + 15, CELL - 8)
    }
    return { url: c.toDataURL('image/jpeg', 0.82), failed }
  },
  { kind, cells },
)
writeFileSync(out, Buffer.from(result.url.split(',')[1], 'base64'))
console.log(`${cells.length} ${kind} -> ${out}`)
for (const f of result.failed) console.log(`FAIL ${f}`)
if (result.failed.length) process.exitCode = 1
await browser.close()

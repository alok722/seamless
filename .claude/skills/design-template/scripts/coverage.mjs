import { chromium } from 'playwright'

const [filter = '', port = '5198'] = process.argv.slice(2)
const wanted = filter ? filter.split(',') : null
const b = await chromium.launch()
const p = await b.newPage()
await p.goto(`http://localhost:${port}/`)
const rows = (await p.evaluate(async () => {
  const { IDEAS } = await import('/src/templates/ideas/index.ts')
  const G = 8
  return IDEAS.map((d) => {
    const L = d.build(d.slides, 'portrait')
    const W = d.slides * 1080, H = 1350
    const cols = Math.ceil(W / G), rws = Math.ceil(H / G)
    const grid = new Uint8Array(cols * rws)
    for (const s of L.slots) for (let x = Math.max(0, Math.floor(s.x / G)); x < Math.min(cols, Math.ceil((s.x + s.width) / G)); x++) for (let y = Math.max(0, Math.floor(s.y / G)); y < Math.min(rws, Math.ceil((s.y + s.height) / G)); y++) grid[y * cols + x] = 1
    const cover = grid.reduce((a, v) => a + v, 0) / grid.length
    const areas = L.slots.map((s) => (s.width * s.height) / (1080 * H))
    const items = [...(L.underlay ?? []), ...L.decorations]
    const count = (k) => items.filter((i) => i.kind === k).length
    const texts = items.filter((i) => i.kind === 'text' && i.text.trim().length > 1)
    const key = (i) => `${i.style.fontFamily}|${i.style.fontSize}`
    const short = (i) => !i.text.includes('\n') && i.text.trim().length <= 12
    const runs = new Set(texts.filter((i) => short(i) && texts.filter((j) => short(j) && key(j) === key(i)).length >= 2).map(key))
    const textCount = texts.filter((i) => !(short(i) && runs.has(key(i)))).length + runs.size
    return [d.occasion, d.id, d.slides, d.slots, +(cover * 100).toFixed(1), +(Math.max(...areas) * 100).toFixed(1), +(Math.min(...areas) * 100).toFixed(1), textCount, count('sticker')]
  })
})).filter((r) => !wanted || wanted.includes(r[0]) || wanted.includes(r[1]))
const flag = (r) => r[4] < 45 ? 'LOW ' : r[4] > 65 || r[5] < 50 || r[6] < 15 || r[7] > 6 || r[8] < 3 || r[8] > 6 ? 'chk ' : 'ok  '
for (const r of rows) console.log(`${flag(r)} ${String(r[4]).padStart(5)}% canvas  biggest ${String(r[5]).padStart(5)}%  smallest ${String(r[6]).padStart(5)}% of a slide  text ${r[7]}  stickers ${r[8]}  ${r[1]}`)
const covers = rows.map((r) => r[4]).sort((a, b) => a - b)
const q = (f) => covers[Math.floor(f * (covers.length - 1))]
console.log(`\ndesigns ${rows.length}  photo coverage of canvas: min ${q(0)}%  p25 ${q(0.25)}%  median ${q(0.5)}%  p75 ${q(0.75)}%  max ${q(1)}%`)
const byOcc = {}
for (const r of rows) (byOcc[r[0]] ??= []).push(r[4])
console.log(Object.entries(byOcc).map(([o, v]) => `${o} ${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(0)}%`).join('  '))
const big = rows.map((r) => r[5]).sort((a, b) => a - b)
console.log(`biggest single photo (share of one slide): median ${big[Math.floor(big.length / 2)]}%`)
await b.close()


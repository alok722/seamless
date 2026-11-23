import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'

const [out = 'ideas-out', filter = '', height = '600', port = '5198'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage()
page.on('pageerror', (e) => console.error('pageerror', e.message))
await page.goto(`http://localhost:${port}/`)
const shots = await page.evaluate(
  async ({ filter, height }) => {
    const { ideaOptions } = await import('/src/templates/catalog.ts')
    const { IDEAS } = await import('/src/templates/ideas/index.ts')
    const { renderIdea } = await import('/src/templates/ideas/preview.ts')
    const wanted = filter ? filter.split(',') : null
    const res = []
    for (const o of ideaOptions(IDEAS, 'portrait')) {
      const id = o.id.replace('idea:', '')
      if (wanted && !wanted.some((w) => w === o.occasion || w === id)) continue
      try {
        const c = await renderIdea(o, 'portrait', height)
        res.push([id, c.toDataURL('image/jpeg', 0.82)])
      } catch (e) {
        res.push([id, null, String(e)])
      }
    }
    return res
  },
  { filter, height: Number(height) },
)
for (const [id, url, err] of shots) {
  if (url) writeFileSync(`${out}/${id}.jpg`, Buffer.from(url.split(',')[1], 'base64'))
  console.log(url ? `ok ${out}/${id}.jpg` : `FAIL ${id} ${err}`)
  if (!url) process.exitCode = 1
}
await browser.close()

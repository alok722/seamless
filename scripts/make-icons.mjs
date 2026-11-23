import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'

const root = new URL('..', import.meta.url)
const svg = (name) => readFileSync(new URL(`assets/${name}`, root), 'utf8')

const targets = [
  { src: 'icon.svg', out: 'public/icon-192.png', size: 192, transparent: true },
  { src: 'icon.svg', out: 'public/icon-512.png', size: 512, transparent: true },
  { src: 'icon-maskable.svg', out: 'public/icon-maskable-512.png', size: 512, transparent: false },
  { src: 'icon.svg', out: 'public/apple-touch-icon.png', size: 180, transparent: false, square: true },
]

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 1 })
for (const t of targets) {
  await page.setViewportSize({ width: t.size, height: t.size })
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${(t.square ? svg(t.src).replace('rx="116"', 'rx="0"') : svg(t.src)).replace('<svg ', `<svg width="${t.size}" height="${t.size}" `)}</body></html>`,
  )
  writeFileSync(new URL(t.out, root), await page.screenshot({ omitBackground: t.transparent, clip: { x: 0, y: 0, width: t.size, height: t.size } }))
}
await browser.close()

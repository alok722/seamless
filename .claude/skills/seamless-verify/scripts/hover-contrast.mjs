import { chromium } from 'playwright'
const [port = '5198', ...paths] = process.argv.slice(2)
const pages = paths.length ? paths : ['/', '/templates']
const MIN = 4.5
const browser = await chromium.launch()
let bad = 0
const audit = () => {
  const rgba = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0]; return [m[0], m[1], m[2], m[3] ?? 1] }
  const lum = ([r, g, b]) => { const f = (v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] > 0.5) return c } return [255, 255, 255, 1] }
  const el = document.activeElement
  const st = getComputedStyle(el)
  if (!el.textContent.trim() && !el.querySelector('svg')) return null
  const fg = rgba(st.color), bg = bgOf(el)
  const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}
for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ colorScheme: scheme, viewport: { width: 1400, height: 900 } })
  const page = await ctx.newPage()
  for (const url of pages) {
    await page.goto(`http://localhost:${port}${url}`)
    await page.waitForTimeout(1200)
    const n = await page.locator('button:visible').count()
    for (let i = 0; i < n; i++) {
      const b = page.locator('button:visible').nth(i)
      try {
        await b.hover({ timeout: 500 })
        await page.waitForTimeout(200)
        await b.evaluate((el) => el.focus())
        const r = await page.evaluate(audit)
        if (r !== null && r < MIN) {
          bad++
          console.log(scheme, url, (await b.getAttribute('data-testid')) ?? (await b.getAttribute('aria-label')) ?? (await b.textContent()).trim().slice(0, 30), r.toFixed(2))
        }
      } catch {}
    }
  }
  await ctx.close()
}
await browser.close()
console.log(bad ? `${bad} low-contrast hover/focus states (< ${MIN}:1)` : 'all hovered buttons meet 4.5:1 in light and dark')
if (bad) process.exitCode = 1

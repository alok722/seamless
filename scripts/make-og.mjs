import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'

const root = new URL('..', import.meta.url)
const icon = readFileSync(new URL('assets/icon.svg', root), 'utf8').replace('<svg ', '<svg width="112" height="112" ')

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: radial-gradient(circle at 14% 18%, rgba(124, 58, 237, 0.24), transparent 46%),
                radial-gradient(circle at 86% 82%, rgba(78, 161, 255, 0.22), transparent 48%),
                #0c0c0e;
    color: #f7f7f8;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 72px 84px;
    overflow: hidden;
  }
  .left { max-width: 670px; display: flex; flex-direction: column; gap: 24px; }
  .brand { display: flex; align-items: center; gap: 20px; }
  .brand-name { font-size: 32px; font-weight: 700; letter-spacing: -0.02em; color: #f7f7f8; }
  .badge {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    padding: 8px 16px;
    border-radius: 999px;
    background: rgba(124, 58, 237, 0.2);
    border: 1px solid rgba(167, 139, 250, 0.4);
    color: #ddd6fe;
    font-size: 18px;
    font-weight: 600;
  }
  h1 {
    font-size: 60px;
    line-height: 1.08;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
  .mark-yellow {
    background: #ffd84d;
    color: #111114;
    padding: 0 12px;
    border-radius: 10px;
  }
  .mark-pink {
    background: #ff7eb6;
    color: #111114;
    padding: 0 12px;
    border-radius: 10px;
  }
  .sub {
    font-size: 24px;
    line-height: 1.4;
    color: #b4b4be;
  }
  .strip {
    display: flex;
    gap: 14px;
    transform: rotate(-3deg);
    padding: 20px;
    background: #18181c;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 28px;
    box-shadow: 0 28px 60px rgba(0, 0, 0, 0.55);
  }
  .slide {
    width: 112px;
    height: 300px;
    border-radius: 16px;
    overflow: hidden;
    position: relative;
    background: #232329;
  }
  .wave-1 {
    position: absolute;
    inset: 0;
    background: linear-gradient(155deg, #4ea1ff 0%, #7c3aed 55%, #ff7eb6 100%);
    opacity: 0.9;
  }
  .s1 .wave-1 { clip-path: polygon(0 28%, 100% 18%, 100% 100%, 0 100%); }
  .s2 .wave-1 { clip-path: polygon(0 18%, 100% 34%, 100% 100%, 0 100%); }
  .s3 .wave-1 { clip-path: polygon(0 34%, 100% 14%, 100% 100%, 0 100%); }
  .sun {
    position: absolute;
    top: 38px;
    left: 28px;
    width: 44px;
    height: 44px;
    border-radius: 999px;
    background: #ffd84d;
  }
</style>
</head>
<body>
  <div class="left">
    <div class="brand">
      ${icon}
      <span class="brand-name">Seamless</span>
    </div>
    <span class="badge">216+ templates · Free · Private · Offline PWA</span>
    <h1>Carousels that <span class="mark-yellow">swipe</span> like <span class="mark-pink">one photo</span>.</h1>
    <p class="sub">Make seamless Instagram panorama carousels in your browser. No account, no server — your photos never leave your device.</p>
  </div>
  <div class="strip">
    <div class="slide s1"><div class="sun"></div><div class="wave-1"></div></div>
    <div class="slide s2"><div class="wave-1"></div></div>
    <div class="slide s3"><div class="wave-1"></div></div>
  </div>
</body>
</html>`

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
const page = await browser.newPage({ deviceScaleFactor: 1 })
await page.setViewportSize({ width: 1200, height: 630 })
await page.setContent(html)
writeFileSync(new URL('public/og-image.png', root), await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } }))
await browser.close()

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import samples from '../src/templates/ideas/samples.json' with { type: 'json' }

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const LONG = 720

for (const [theme, list] of Object.entries(samples)) {
  const dir = join(root, 'public', 'samples', 'themes', theme)
  mkdirSync(dir, { recursive: true })
  for (const p of list) {
    const file = join(dir, `${p.id}.jpg`)
    if (existsSync(file)) continue
    const k = LONG / Math.max(p.width, p.height)
    const res = await fetch(`https://picsum.photos/id/${p.id}/${Math.round(p.width * k)}/${Math.round(p.height * k)}.jpg`)
    if (!res.ok) throw new Error(`${p.id}: ${res.status}`)
    writeFileSync(file, Buffer.from(await res.arrayBuffer()))
    execFileSync('sips', ['-s', 'formatOptions', '70', file], { stdio: 'ignore' })
  }
  console.log(`${theme}: ${list.length}`)
}

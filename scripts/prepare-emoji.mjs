import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const source = require('emoji-datasource/emoji.json')
const svgDir = dirname(require.resolve('@twemoji/svg/package.json'))
const outDir = join(root, 'public', 'emoji')
const dataFile = join(root, 'src', 'stickers', 'emojiData.json')

function twemojiFile(unified) {
  const lower = unified.toLowerCase()
  return lower.includes('200d') ? lower : lower.split('-').filter((p) => p !== 'fe0f').join('-')
}

mkdirSync(outDir, { recursive: true })
const entries = source
  .filter((e) => e.category !== 'Component')
  .map((e) => ({ e, u: twemojiFile(e.unified) }))
  .filter(({ u }) => existsSync(join(svgDir, `${u}.svg`)))
  .sort((a, b) => a.e.sort_order - b.e.sort_order)

let copied = 0
for (const { u } of entries) {
  const from = join(svgDir, `${u}.svg`)
  const to = join(outDir, `${u}.svg`)
  if (existsSync(to) && statSync(to).size === statSync(from).size) continue
  copyFileSync(from, to)
  copied++
}

const data = entries.map(({ e, u }) => ({ c: e.category, n: e.name.toLowerCase(), k: e.short_names, u }))
const json = `${JSON.stringify(data)}\n`
if (!existsSync(dataFile) || readFileSync(dataFile, 'utf8') !== json) writeFileSync(dataFile, json)
console.log(`emoji: ${data.length} entries, ${copied} svgs copied`)

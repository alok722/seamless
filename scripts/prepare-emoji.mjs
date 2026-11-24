import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { syncDir } from './syncDir.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const source = require('emoji-datasource/emoji.json')
const svgDir = dirname(require.resolve('@twemoji/svg/package.json'))
const outDir = join(root, 'public', 'emoji')
const dataFile = join(root, 'src', 'stickers', 'emojiData.json')
const countFile = join(root, 'src', 'stickers', 'emojiCount.ts')

function twemojiFile(unified) {
  const lower = unified.toLowerCase()
  return lower.includes('200d') ? lower : lower.split('-').filter((p) => p !== 'fe0f').join('-')
}

const entries = source
  .filter((e) => e.category !== 'Component')
  .map((e) => ({ e, u: twemojiFile(e.unified) }))
  .filter(({ u }) => existsSync(join(svgDir, `${u}.svg`)))
  .sort((a, b) => a.e.sort_order - b.e.sort_order)

const copied = syncDir(outDir, new Map(entries.map(({ u }) => [`${u}.svg`, join(svgDir, `${u}.svg`)])))

const data = entries.map(({ e, u }) => ({ c: e.category, n: e.name.toLowerCase(), k: e.short_names, u }))
const json = `${JSON.stringify(data)}\n`
if (!existsSync(dataFile) || readFileSync(dataFile, 'utf8') !== json) writeFileSync(dataFile, json)
const count = `export const EMOJI_COUNT = ${data.length}\n`
if (!existsSync(countFile) || readFileSync(countFile, 'utf8') !== count) writeFileSync(countFile, count)
console.log(`emoji: ${data.length} entries, ${copied} svgs copied`)

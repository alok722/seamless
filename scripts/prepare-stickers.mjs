import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { icons } from '@phosphor-icons/core'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const emoji = require('emoji-datasource/emoji.json')
const fluentDir = join(dirname(require.resolve('@lobehub/fluent-emoji-flat/package.json')), 'assets')
const phosphorDir = join(root, 'node_modules', '@phosphor-icons', 'core', 'assets', 'duotone')
const outDir = join(root, 'public', 'stickers')
const dataFile = join(root, 'src', 'stickers', 'packData.json')
const UNSAFE = /<script|foreignObject|\son\w+=|href=["'](?!#)/i

const FLUENT_PACKS = {
  'Smileys & Emotion': () => 'faces',
  'Animals & Nature': (sub) => (sub.startsWith('plant') ? 'plants' : 'animals'),
  'Food & Drink': () => 'food',
  'Travel & Places': () => 'places',
  Activities: () => 'activities',
  Objects: () => 'objects',
}

const PHOSPHOR_ORDER = ['nature', 'weather', 'maps & travel', 'health & wellness', 'games', 'people', 'objects', 'commerce', 'media', 'communications', 'design']
const PHOSPHOR_SKIP = /^(arrow|align|text-|paragraph|list|selection|cursor|columns|rows|split|crop|caret|square-split|frame-corners|bounding|vector|intersect|subtract|unite|exclude|perspective|resize|corners|dots|grid|sort|funnel|sidebar|layout|toggle|radio|checkbox|scroll|textbox|placeholder)/
const phosphorRank = (i) => Math.min(...i.categories.map((c) => PHOSPHOR_ORDER.indexOf(c)).filter((n) => n >= 0))

const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()

let copied = 0
function copy(from, sub, file) {
  if (UNSAFE.test(readFileSync(from, 'utf8'))) return false
  mkdirSync(join(outDir, sub), { recursive: true })
  const to = join(outDir, sub, file)
  if (!existsSync(to) || statSync(to).size !== statSync(from).size) {
    copyFileSync(from, to)
    copied++
  }
  return true
}

const fluent = emoji
  .filter((e) => FLUENT_PACKS[e.category])
  .sort((a, b) => a.sort_order - b.sort_order)
  .flatMap((e) => {
    const file = [e.unified, e.non_qualified].filter(Boolean).map((u) => `${u.toLowerCase()}.svg`).find((f) => existsSync(join(fluentDir, f)))
    if (!file || !copy(join(fluentDir, file), 'fluent', file)) return []
    const pack = FLUENT_PACKS[e.category](e.subcategory)
    return [{ id: `fl-${e.unified.toLowerCase()}`, label: sentence(e.name), pack, recolor: false, tags: [...e.short_names.map((n) => n.replace(/_/g, ' ')), e.subcategory.replace(/-/g, ' ')], url: `/stickers/fluent/${file}` }]
  })

const phosphor = icons
  .filter((i) => Number.isFinite(phosphorRank(i)) && !i.categories.includes('arrows') && !i.categories.includes('brands') && !PHOSPHOR_SKIP.test(i.name))
  .sort((a, b) => phosphorRank(a) - phosphorRank(b))
  .flatMap((i) => {
    const file = `${i.name}-duotone.svg`
    const from = join(phosphorDir, file)
    if (!existsSync(from) || !copy(from, 'phosphor', file)) return []
    return [{ id: `ph-${i.name}`, label: sentence(i.name.replace(/-/g, ' ')), pack: 'icons', recolor: true, tags: [...i.tags.filter((t) => !t.startsWith('*')), ...i.categories], url: `/stickers/phosphor/${file}` }]
  })

const data = [...fluent, ...phosphor]
const json = `${JSON.stringify(data)}\n`
if (!existsSync(dataFile) || readFileSync(dataFile, 'utf8') !== json) writeFileSync(dataFile, json)
console.log(`stickers: ${fluent.length} fluent, ${phosphor.length} phosphor, ${copied} files copied`)

import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const [kind, ...terms] = process.argv.slice(2)
const words = terms.map((t) => t.toLowerCase())
const hit = (text) => !words.length || words.some((w) => text.toLowerCase().includes(w))

if (kind === 'stickers') {
  const builtinSrc = readFileSync(join(root, 'src/stickers/builtin.ts'), 'utf8')
  const recolor = new Map([...builtinSrc.matchAll(/\['([a-z0-9-]+)', (true|false)\]/g)].map((m) => [m[1], m[2] === 'true']))
  const originals = readdirSync(join(root, 'src/stickers/builtin'))
    .filter((f) => f.endsWith('.svg'))
    .map((f) => f.slice(0, -4))
    .map((id) => ({ id, label: id.replace(/-/g, ' '), recolor: recolor.get(id) ?? false, tags: [] }))
  const packs = JSON.parse(readFileSync(join(root, 'src/stickers/packData.json'), 'utf8'))
  const all = [...originals, ...packs]
  const found = all.filter((s) => hit(`${s.id} ${s.label} ${(s.tags ?? []).join(' ')}`))
  for (const s of found.slice(0, 80)) console.log(`${s.id.padEnd(34)} ${s.label}${s.recolor ? '  [tint ok]' : ''}`)
  console.log(`${found.length} match${found.length === 1 ? '' : 'es'}${found.length > 80 ? ' (first 80 shown; narrow the search)' : ''}`)
} else if (kind === 'samples') {
  const samples = JSON.parse(readFileSync(join(root, 'src/templates/ideas/samples.json'), 'utf8'))
  for (const [theme, list] of Object.entries(samples)) {
    if (!hit(theme)) continue
    console.log(`${theme} (${list.length}): ${list.map((p) => `${theme}/${p.id}.jpg${p.width < p.height ? ' (tall)' : ''}`).join('  ')}`)
  }
  console.log('Files live in public/samples/themes/<theme>/<id>.jpg; Read them to see the photo.')
} else if (kind === 'backgrounds') {
  const lib = JSON.parse(readFileSync(join(root, 'src/backgrounds/library.json'), 'utf8'))
  for (const b of lib.filter((b) => hit(`${b.id} ${b.name} ${b.group}`))) console.log(`${b.group.padEnd(9)} ${b.id.padEnd(36)} ${b.name}`)
  console.log("Use with sky(id, dim, blur). Preview: Read public/backgrounds/library/thumbs/<id>.jpg")
} else {
  console.log('Usage: node .claude/skills/design-template/scripts/assets.mjs stickers <word…> | samples [theme] | backgrounds [word]')
  process.exitCode = 1
}

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const downloads = process.argv[2] ?? join(tmpdir(), 'seamless-bg-downloads')
const outDir = join(root, 'public/backgrounds/library')
const thumbDir = join(outDir, 'thumbs')
const jsonPath = join(root, 'src/backgrounds/library.json')
const API = 'https://api.polyhaven.com'
const HEADERS = { 'User-Agent': 'seamless-dev' }

const SKIES = [
  'qwantani_dawn_puresky',
  'qwantani_sunrise_puresky',
  'syferfontein_0d_clear_puresky',
  'qwantani_mid_morning_puresky',
  'qwantani_noon_puresky',
  'pizzo_pernice_puresky',
  'kloofendal_48d_partly_cloudy_puresky',
  'kloofendal_38d_partly_cloudy_puresky',
  'sunflowers_puresky',
  'kloppenheim_05_puresky',
  'rustig_koppie_puresky',
  'qwantani_sunset_puresky',
  'qwantani_dusk_1_puresky',
  'qwantani_dusk_2_puresky',
  'rosendal_park_sunset_puresky',
  'belfast_sunset_puresky',
  'kloofendal_overcast_puresky',
  'kloofendal_misty_morning_puresky',
  'kloppenheim_02_puresky',
  'qwantani_night_puresky',
]

const TEXTURES = [
  'rough_linen',
  'hessian_230',
  'denim_fabric_03',
  'jersey_melange',
  'velour_velvet',
  'white_stucco',
  'grey_plaster',
  'beige_wall_001',
  'white_plaster_02',
  'oak_veneer_01',
  'fine_grained_wood',
  'coast_sand_01',
  'sand_01',
  'brushed_concrete',
  'marble_01',
  'old_sandstone_02',
]

const SKY_WIDTH = 4096
const SKY_BUDGET = 700 * 1024
const TEXTURE_SIZE = 1024
const TEXTURE_BUDGET = 260 * 1024
const START_QUALITY = 74
const MIN_QUALITY = 40
const THUMB_EDGE = 320
const THUMB_BUDGET = 36 * 1024

async function json(url) {
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) throw new Error(`${url}: ${res.status}`)
  const raw = await res.text()
  return JSON.parse(raw.replace(/[^\u0020-\uffff]/g, ' '))
}

async function download(url, file) {
  if (existsSync(file)) return
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) throw new Error(`${url}: ${res.status}`)
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
}

function sips(...args) {
  return execFileSync('sips', args, { encoding: 'utf8' })
}

function size(file) {
  const out = sips('-g', 'pixelWidth', '-g', 'pixelHeight', file)
  return { width: Number(/pixelWidth: (\d+)/.exec(out)[1]), height: Number(/pixelHeight: (\d+)/.exec(out)[1]) }
}

function encode(src, out, budget, resize) {
  for (let q = START_QUALITY; ; q -= 6) {
    sips(...resize, '-s', 'format', 'jpeg', '-s', 'formatOptions', String(q), src, '--out', out)
    if (statSync(out).size <= budget || q - 6 < MIN_QUALITY) return
  }
}

function thumb(src, id) {
  encode(src, join(thumbDir, `${id}.jpg`), THUMB_BUDGET, ['-Z', String(THUMB_EDGE)])
}

function processSky(src, id) {
  const { width: W } = size(src)
  const horizon = W / 4
  const bottom = Math.round(horizon + 0.012 * W)
  const top = Math.round(0.045 * W)
  const h = bottom - top
  const w = 3 * h
  const tmp = join(downloads, `${id}.band.jpg`)
  sips('-c', String(h), String(w), '--cropOffset', String(top), String(Math.round((W - w) / 2)), src, '--out', tmp)
  const out = join(outDir, `${id}.jpg`)
  encode(tmp, out, SKY_BUDGET, ['--resampleWidth', String(SKY_WIDTH)])
  rmSync(tmp)
  thumb(out, id)
  return size(out)
}

function processTexture(src, id) {
  const out = join(outDir, `${id}.jpg`)
  encode(src, out, TEXTURE_BUDGET, ['-z', String(TEXTURE_SIZE), String(TEXTURE_SIZE)])
  thumb(out, id)
  return size(out)
}

const clean = (name) => name.replace(/\s*\(Pure Sky\)\s*/i, '').trim()

async function main() {
  mkdirSync(downloads, { recursive: true })
  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(thumbDir, { recursive: true })
  mkdirSync(dirname(jsonPath), { recursive: true })
  const skies = await json(`${API}/assets?t=hdris&c=skies`)
  const textures = await json(`${API}/assets?t=textures`)
  const entries = []
  for (const id of SKIES) {
    if (!skies[id]) throw new Error(`missing sky ${id}`)
    const files = await json(`${API}/files/${id}`)
    const src = join(downloads, `${id}.tonemapped.jpg`)
    await download(files.tonemapped.url, src)
    const { width, height } = processSky(src, id)
    entries.push({ id, name: clean(skies[id].name), group: 'skies', fit: 'cover', width, height, source: `https://polyhaven.com/a/${id}` })
    console.log('sky', id)
  }
  for (const id of TEXTURES) {
    if (!textures[id]) throw new Error(`missing texture ${id}`)
    const files = await json(`${API}/files/${id}`)
    const src = join(downloads, `${id}.diff_1k.jpg`)
    await download(files.Diffuse['1k'].jpg.url, src)
    const { width, height } = processTexture(src, id)
    entries.push({ id, name: textures[id].name, group: 'textures', fit: 'tile', width, height, source: `https://polyhaven.com/a/${id}` })
    console.log('texture', id)
  }
  writeFileSync(jsonPath, JSON.stringify(entries, null, 2) + '\n')
  console.log(`${entries.length} backgrounds written`)
}

await main()

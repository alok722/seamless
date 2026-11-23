import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { crc32, deflateSync } from 'node:zlib'

const dir = new URL('../tests/fixtures/', import.meta.url).pathname
mkdirSync(dir, { recursive: true })
const out = (name) => join(dir, name)

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function png(width, height, pixel) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  const raw = Buffer.alloc((width * 3 + 1) * height)
  for (let y = 0; y < height; y++) {
    const row = y * (width * 3 + 1)
    for (let x = 0; x < width; x++) {
      const [r, g, b] = pixel(x, y)
      raw[row + 1 + x * 3] = r
      raw[row + 2 + x * 3] = g
      raw[row + 3 + x * 3] = b
    }
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const sips = (format, from, to) => execFileSync('sips', ['-s', 'format', format, from, '--out', to], { stdio: 'ignore' })

const gradient = (w) => (x) => {
  const v = Math.round((x / (w - 1)) * 255)
  return [v, v, v]
}

writeFileSync(out('red.png'), png(100, 100, () => [255, 0, 0]))
sips('jpeg', out('red.png'), out('red.jpg'))

writeFileSync(out('gradient.png'), png(400, 100, gradient(400)))
sips('jpeg', out('gradient.png'), out('gradient.jpg'))
rmSync(out('gradient.png'))

writeFileSync(out('split.png'), png(40, 20, (x) => (x < 20 ? [255, 0, 0] : [0, 0, 255])))

sips('jpeg', out('split.png'), out('split-tmp.jpg'))
const app1 = Buffer.from(
  'FFE10022457869660000' + '4D4D002A00000008' + '0001' + '011200030000000100060000' + '00000000',
  'hex',
)
const jpeg = readFileSync(out('split-tmp.jpg'))
writeFileSync(out('oriented-6.jpg'), Buffer.concat([jpeg.subarray(0, 2), app1, jpeg.subarray(2)]))
rmSync(out('split-tmp.jpg'))

sips('heic', out('split.png'), out('sample.heic'))
const heic = Buffer.from(readFileSync(out('sample.heic')))
const irot = heic.indexOf('irot')
if (irot < 0) throw new Error('sips HEIC has no irot box')
heic[irot + 4] = 3
writeFileSync(out('oriented.heic'), heic)

writeFileSync(out('big.png'), png(9000, 3000, gradient(9000)))
sips('jpeg', out('big.png'), out('big.jpg'))
rmSync(out('big.png'))

writeFileSync(out('corrupt.jpg'), readFileSync(out('red.jpg')).subarray(0, 200))
writeFileSync(out('notes.pdf'), '%PDF-1.4\n%%EOF')

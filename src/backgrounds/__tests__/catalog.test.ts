import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { LIBRARY, libraryThumbUrl, libraryUrl } from '../catalog'

const PUBLIC = join(__dirname, '../../../public')
const file = (url: string) => join(PUBLIC, url)
const KB = 1024

function jpegSize(path: string): { width: number; height: number } {
  const b = readFileSync(path)
  let i = 2
  while (i < b.length) {
    const marker = b[i + 1]
    const len = b.readUInt16BE(i + 2)
    if (marker >= 0xc0 && marker <= 0xc3) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) }
    i += 2 + len
  }
  throw new Error(`no frame header in ${path}`)
}

test('the library lists varied skies and textures with unique ids', () => {
  const ids = LIBRARY.map((b) => b.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.every((id) => /^[a-z0-9_]+$/.test(id))).toBe(true)
  expect(LIBRARY.filter((b) => b.group === 'skies').length).toBeGreaterThanOrEqual(18)
  expect(LIBRARY.filter((b) => b.group === 'textures').length).toBeGreaterThanOrEqual(14)
  for (const b of LIBRARY) {
    expect(b.fit, b.id).toBe(b.group === 'skies' ? 'cover' : 'tile')
    expect(b.name.length, b.id).toBeGreaterThan(0)
    expect(b.source, b.id).toBe(`https://polyhaven.com/a/${b.id}`)
  }
})

test('every library image and thumbnail exists with the listed size and within budget', () => {
  let total = 0
  for (const b of LIBRARY) {
    const full = file(libraryUrl(b.id))
    const thumb = file(libraryThumbUrl(b.id))
    expect(jpegSize(full), b.id).toEqual({ width: b.width, height: b.height })
    const t = jpegSize(thumb)
    expect(Math.max(t.width, t.height), b.id).toBe(320)
    const bytes = statSync(full).size
    const thumbBytes = statSync(thumb).size
    if (b.group === 'skies') {
      expect(b.width, b.id).toBe(4096)
      expect(b.width / b.height, b.id).toBeCloseTo(3, 1)
      expect(bytes, b.id).toBeLessThanOrEqual(800 * KB)
    } else {
      expect([b.width, b.height], b.id).toEqual([1024, 1024])
      expect(bytes, b.id).toBeLessThanOrEqual(300 * KB)
    }
    expect(thumbBytes, b.id).toBeLessThanOrEqual(40 * KB)
    total += bytes + thumbBytes
  }
  expect(total).toBeLessThanOrEqual(16 * KB * KB)
})

test('the library folder holds no unlisted files', () => {
  const listed = [...LIBRARY.map((b) => `${b.id}.jpg`)].sort()
  const dir = file('/backgrounds/library')
  expect(readdirSync(dir).filter((f) => f !== 'thumbs').sort()).toEqual(listed)
  expect(readdirSync(join(dir, 'thumbs')).sort()).toEqual(listed)
})

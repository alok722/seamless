import { addFont, listFonts } from '../storage/assetsRepo'
import type { UserFontRecord } from '../storage/db'
import { FONTS } from './fonts'

export const FONT_ACCEPT = '.ttf,.otf,.woff,.woff2'
const MAX_FONT_BYTES = 10 * 1024 * 1024
const registered = new Map<string, Promise<void>>()

async function faceOf(family: string, blob: Blob): Promise<FontFace> {
  return new FontFace(family, await blob.arrayBuffer()).load()
}

function register(rec: UserFontRecord): Promise<void> {
  let done = registered.get(rec.id)
  if (!done) {
    done = faceOf(rec.family, rec.blob).then(
      (face) => void document.fonts.add(face),
      () => undefined,
    )
    registered.set(rec.id, done)
  }
  return done
}

export async function registerUserFonts(): Promise<void> {
  await Promise.all((await listFonts()).map(register))
}

export async function addUserFont(file: File): Promise<UserFontRecord> {
  const ext = file.name.toLowerCase().split('.').pop() ?? ''
  if (!['ttf', 'otf', 'woff', 'woff2'].includes(ext)) throw new Error('not a TTF, OTF, WOFF or WOFF2 file')
  if (file.size > MAX_FONT_BYTES) throw new Error('larger than 10 MB')
  const base = file.name.slice(0, -(ext.length + 1)).replace(/["\\]/g, '').trim() || 'My font'
  const used = new Set([...FONTS.map((f) => f.family), ...(await listFonts()).map((f) => f.family)].map((f) => f.toLowerCase()))
  let family = base
  for (let n = 2; used.has(family.toLowerCase()); n++) family = `${base} ${n}`
  let face: FontFace
  try {
    face = await faceOf(family, file)
  } catch {
    throw new Error('could not be read')
  }
  const rec: UserFontRecord = { id: crypto.randomUUID(), family, fileName: file.name, blob: file, createdAt: Date.now() }
  await addFont(rec)
  document.fonts.add(face)
  registered.set(rec.id, Promise.resolve())
  return rec
}

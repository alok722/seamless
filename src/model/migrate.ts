import { PHOTO_STYLE } from './project'
import type { ProjectDoc } from './types'

type RawItem = Record<string, unknown> & { kind?: string }
type RawDoc = { schemaVersion?: number; items?: RawItem[] }

const V2_PHOTO = { opacity: 1, cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' }
const V3_PHOTO = { mask: PHOTO_STYLE.mask, frame: PHOTO_STYLE.frame, shadow: PHOTO_STYLE.shadow, filter: PHOTO_STYLE.filter }

function withItems(raw: RawDoc, schemaVersion: number, map: (it: RawItem) => RawItem): RawDoc {
  return { ...raw, schemaVersion, items: (raw.items ?? []).map(map) }
}

export function migrateDoc(raw: unknown): ProjectDoc {
  let doc = raw as RawDoc
  if (doc.schemaVersion === 3) return raw as ProjectDoc
  if (doc.schemaVersion === 1) doc = withItems(doc, 2, (it) => ({ ...it, ...V2_PHOTO }))
  if (doc.schemaVersion !== 2) throw new Error('Unsupported project version')
  return withItems(doc, 3, (it) => (it.kind === 'photo' ? { ...it, ...V3_PHOTO } : it)) as unknown as ProjectDoc
}

import { readingOrder } from '../../model/geometry'
import type { Item, ProjectDoc } from '../../model/types'
import { BUILTIN_STICKERS } from '../../stickers/builtin'
import { EMOJI } from '../../stickers/emoji'

export type LayerRow = { kind: 'item'; id: string; item: Item; depth: 0 | 1 } | { kind: 'group'; groupId: string; ids: string[] }

const SHAPE_NAMES = { 'torn-strip': 'Torn paper', paper: 'Paper card', tape: 'Tape', rect: 'Rectangle', ellipse: 'Circle', line: 'Line', arrow: 'Arrow' } as const

const capital = (s: string) => s.replace(/^./, (c) => c.toUpperCase())

export function layerName(item: Item, doc: ProjectDoc): string {
  if (item.name) return item.name
  if (item.kind === 'photo') return `Photo ${readingOrder(doc.items.filter((i) => i.kind === 'photo')).indexOf(item) + 1}`
  if (item.kind === 'text') return item.text.replace(/\s+/g, ' ').trim().slice(0, 20).trim() || 'Text'
  if (item.kind === 'shape') return SHAPE_NAMES[item.shape]
  const ref = item.ref
  if (ref.set === 'builtin') return BUILTIN_STICKERS.find((s) => s.id === ref.id)?.label ?? 'Sticker'
  if (ref.set === 'user') return 'My sticker'
  return capital(EMOJI.find((e) => e.u === ref.code)?.n ?? 'Emoji')
}

export function layerRows(doc: ProjectDoc): LayerRow[] {
  const top = [...doc.items].reverse()
  const rows: LayerRow[] = []
  const seen = new Set<string>()
  for (const it of top) {
    if (!it.groupId) rows.push({ kind: 'item', id: it.id, item: it, depth: 0 })
    else if (!seen.has(it.groupId)) {
      seen.add(it.groupId)
      const members = top.filter((m) => m.groupId === it.groupId)
      rows.push({ kind: 'group', groupId: it.groupId, ids: members.map((m) => m.id) })
      for (const m of members) rows.push({ kind: 'item', id: m.id, item: m, depth: 1 })
    }
  }
  return rows
}

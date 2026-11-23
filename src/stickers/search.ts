import { BUILTIN_STICKERS, type BuiltinSticker } from './builtin'

const words = (s: BuiltinSticker) => [...s.label.toLowerCase().split(/\s+/), ...s.tags.flatMap((t) => t.toLowerCase().split(/\s+/))]
let index: { s: BuiltinSticker; order: number; words: string[]; label: string }[] | null = null

export function searchStickers(q: string): BuiltinSticker[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  const source = (id: string) => (id.startsWith('ph-') ? 2 : id.startsWith('fl-') ? 1 : 0)
  index ??= BUILTIN_STICKERS.map((s, order) => ({ s, order, words: words(s), label: s.label.toLowerCase() }))
  return index.filter((e) => terms.every((t) => e.words.some((w) => w.startsWith(t))))
    .map((e) => ({ ...e, rank: source(e.s.id) * 2 + (e.label.startsWith(terms[0]) ? 0 : 1) }))
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .map((e) => e.s)
}

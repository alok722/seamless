import data from './emojiData.json'

export interface EmojiEntry {
  c: string
  n: string
  k: string[]
  u: string
}

export const EMOJI: EmojiEntry[] = data

export const EMOJI_CATEGORIES: string[] = [...new Set(EMOJI.map((e) => e.c))]

export function twemojiFile(unified: string): string {
  const lower = unified.toLowerCase()
  return lower.includes('200d') ? lower : lower.split('-').filter((p) => p !== 'fe0f').join('-')
}

export function searchEmoji(q: string): EmojiEntry[] {
  const terms = q.toLowerCase().split(/[\s_]+/).filter(Boolean)
  if (!terms.length) return []
  return EMOJI.filter((e) => terms.every((t) => e.n.includes(t) || e.k.some((k) => k.includes(t))))
}

export function emojiChar(u: string): string {
  return String.fromCodePoint(...u.split('-').map((h) => parseInt(h, 16)))
}

import type { StickerRef } from '../model/types'
import { findSticker } from './builtin'

type RecentRef = Exclude<StickerRef, { set: 'user' }>

const KEY = 'seamless.recentStickers'
const MAX = 16

const same = (a: RecentRef, b: RecentRef) => (a.set === 'emoji' ? b.set === 'emoji' && a.code === b.code : b.set === 'builtin' && a.id === b.id)

function read(): RecentRef[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]') as RecentRef[]
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

export function recentStickers(): RecentRef[] {
  return read().filter((r) => (r?.set === 'builtin' ? !!findSticker(r.id) : r?.set === 'emoji' && typeof r.code === 'string'))
}

export function pushRecent(ref: StickerRef): void {
  if (ref.set === 'user') return
  try {
    localStorage.setItem(KEY, JSON.stringify([ref, ...read().filter((r) => !same(r, ref))].slice(0, MAX)))
  } catch {
    return
  }
}

import { canvasSize, SLIDE_WIDTH } from './formats'
import { rotatedBounds, type Bounds } from './geometry'
import type { Item, ProjectDoc } from './types'

export type AlignEdge = 'left' | 'hcenter' | 'right' | 'top' | 'vcenter' | 'bottom'
export type ZOrder = 'forward' | 'backward' | 'front' | 'back'

export function unionBounds(items: Item[]): Bounds {
  const b = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  for (const it of items) {
    const r = rotatedBounds(it)
    b.minX = Math.min(b.minX, r.minX)
    b.minY = Math.min(b.minY, r.minY)
    b.maxX = Math.max(b.maxX, r.maxX)
    b.maxY = Math.max(b.maxY, r.maxY)
  }
  return b
}

export function intersects(a: Bounds, b: Bounds): boolean {
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY
}

export function withGroups(items: Item[], ids: string[]): string[] {
  const picked = new Set(ids)
  const groups = new Set(items.filter((i) => picked.has(i.id) && i.groupId).map((i) => i.groupId))
  const out = [...picked]
  for (const it of items) if (it.groupId && groups.has(it.groupId) && !picked.has(it.id)) out.push(it.id)
  return out
}

export function units(items: Item[]): Item[][] {
  const byKey = new Map<string, Item[]>()
  for (const it of items) {
    const key = it.groupId ?? it.id
    byKey.set(key, [...(byKey.get(key) ?? []), it])
  }
  return [...byKey.values()]
}

function move(items: Item[], dx: number, dy: number) {
  for (const it of items) {
    it.x += dx
    it.y += dy
  }
}

function movable(d: ProjectDoc, ids: string[]): Item[] {
  const sel = new Set(ids)
  return d.items.filter((i) => sel.has(i.id) && !i.locked && !i.hidden)
}

function slideBounds(d: ProjectDoc, b: Bounds): Bounds {
  const index = Math.min(d.slides - 1, Math.max(0, Math.floor((b.minX + b.maxX) / 2 / SLIDE_WIDTH)))
  return { minX: index * SLIDE_WIDTH, maxX: (index + 1) * SLIDE_WIDTH, minY: 0, maxY: canvasSize(d).height }
}

export function alignItems(d: ProjectDoc, ids: string[], edge: AlignEdge, to: 'selection' | 'slide'): void {
  const items = movable(d, ids)
  if (!items.length) return
  const all = unionBounds(items)
  const ref = to === 'slide' ? slideBounds(d, all) : all
  for (const u of units(items)) {
    const b = unionBounds(u)
    const dx =
      edge === 'left' ? ref.minX - b.minX : edge === 'right' ? ref.maxX - b.maxX : edge === 'hcenter' ? (ref.minX + ref.maxX - b.minX - b.maxX) / 2 : 0
    const dy =
      edge === 'top' ? ref.minY - b.minY : edge === 'bottom' ? ref.maxY - b.maxY : edge === 'vcenter' ? (ref.minY + ref.maxY - b.minY - b.maxY) / 2 : 0
    move(u, dx, dy)
  }
}

export function distributeItems(d: ProjectDoc, ids: string[], axis: 'x' | 'y'): void {
  const lo = axis === 'x' ? 'minX' : 'minY'
  const hi = axis === 'x' ? 'maxX' : 'maxY'
  const list = units(movable(d, ids))
    .map((u) => ({ u, b: unionBounds(u) }))
    .sort((a, b) => a.b[lo] + a.b[hi] - b.b[lo] - b.b[hi])
  if (list.length < 3) return
  const size = list.reduce((sum, { b }) => sum + b[hi] - b[lo], 0)
  const gap = (list[list.length - 1].b[hi] - list[0].b[lo] - size) / (list.length - 1)
  let at = list[0].b[hi] + gap
  for (const { u, b } of list.slice(1, -1)) {
    const delta = at - b[lo]
    move(u, axis === 'x' ? delta : 0, axis === 'y' ? delta : 0)
    at += b[hi] - b[lo] + gap
  }
}

export function compactGroups<T extends { id: string; groupId?: string }>(items: T[]): T[] {
  const top = new Map<string, number>()
  items.forEach((it, i) => it.groupId && top.set(it.groupId, i))
  return items.flatMap((it, i) => (!it.groupId ? [it] : top.get(it.groupId) === i ? items.filter((m) => m.groupId === it.groupId) : []))
}

export function orderItems<T extends { id: string }>(items: T[], ids: Set<string>, to: ZOrder): T[] {
  const sel = (it: T) => ids.has(it.id)
  if (to === 'front') return [...items.filter((i) => !sel(i)), ...items.filter(sel)]
  if (to === 'back') return [...items.filter(sel), ...items.filter((i) => !sel(i))]
  const out = [...items]
  const swap = (i: number, j: number) => ([out[i], out[j]] = [out[j], out[i]])
  if (to === 'forward') {
    for (let i = out.length - 2; i >= 0; i--) if (sel(out[i]) && !sel(out[i + 1])) swap(i, i + 1)
  } else {
    for (let i = 1; i < out.length; i++) if (sel(out[i]) && !sel(out[i - 1])) swap(i, i - 1)
  }
  return out
}

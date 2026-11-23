import { canvasSize, SLIDE_WIDTH } from './formats'
import { isParked, rotatedBounds, type Bounds } from './geometry'
import type { ProjectDoc } from './types'

export interface Guide {
  axis: 'x' | 'y'
  value: number
}

export type SnapTarget = Guide

function nearest(edges: number[], values: number[], threshold: number): number | null {
  let best: number | null = null
  for (const v of values)
    for (const e of edges) {
      const d = v - e
      if (Math.abs(d) <= threshold && (best === null || Math.abs(d) < Math.abs(best))) best = d
    }
  return best
}

export function snap(moving: Bounds, targets: SnapTarget[], threshold: number): { dx: number; dy: number; guides: Guide[] } {
  const xs = targets.filter((t) => t.axis === 'x').map((t) => t.value)
  const ys = targets.filter((t) => t.axis === 'y').map((t) => t.value)
  const ex = [moving.minX, (moving.minX + moving.maxX) / 2, moving.maxX]
  const ey = [moving.minY, (moving.minY + moving.maxY) / 2, moving.maxY]
  const dx = nearest(ex, xs, threshold)
  const dy = nearest(ey, ys, threshold)
  const hit = (edges: number[], d: number | null, v: number) => d !== null && edges.some((e) => Math.abs(e + d - v) < 0.01)
  const guides = [
    ...[...new Set(xs)].filter((v) => hit(ex, dx, v)).map((value) => ({ axis: 'x' as const, value })),
    ...[...new Set(ys)].filter((v) => hit(ey, dy, v)).map((value) => ({ axis: 'y' as const, value })),
  ]
  return { dx: dx ?? 0, dy: dy ?? 0, guides }
}

export function snapTargets(doc: ProjectDoc, exclude: Set<string>): SnapTarget[] {
  const { width, height } = canvasSize(doc)
  const out: SnapTarget[] = []
  for (let i = 0; i <= doc.slides; i++) out.push({ axis: 'x', value: i * SLIDE_WIDTH })
  for (let i = 0; i < doc.slides; i++) out.push({ axis: 'x', value: (i + 0.5) * SLIDE_WIDTH })
  out.push({ axis: 'y', value: 0 }, { axis: 'y', value: height / 2 }, { axis: 'y', value: height })
  for (const it of doc.items) {
    if (exclude.has(it.id) || it.locked || it.hidden || isParked(it, width)) continue
    const b = rotatedBounds(it)
    out.push(
      { axis: 'x', value: b.minX },
      { axis: 'x', value: (b.minX + b.maxX) / 2 },
      { axis: 'x', value: b.maxX },
      { axis: 'y', value: b.minY },
      { axis: 'y', value: (b.minY + b.maxY) / 2 },
      { axis: 'y', value: b.maxY },
    )
  }
  return out
}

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

export function snapBoxes(doc: ProjectDoc, exclude: Set<string>): Bounds[] {
  const width = canvasSize(doc).width
  return doc.items.filter((it) => !exclude.has(it.id) && !it.locked && !it.hidden && !isParked(it, width)).map(rotatedBounds)
}

export interface Spacing {
  axis: 'x' | 'y'
  from: number
  to: number
  at: number
}

interface Span {
  lo: number
  hi: number
  clo: number
  chi: number
}

const spanOf = (b: Bounds, axis: 'x' | 'y'): Span =>
  axis === 'x' ? { lo: b.minX, hi: b.maxX, clo: b.minY, chi: b.maxY } : { lo: b.minY, hi: b.maxY, clo: b.minX, chi: b.maxX }

const crosses = (a: Span, b: Span) => a.clo < b.chi && b.clo < a.chi
const middle = (a: Span, b: Span) => (Math.max(a.clo, b.clo) + Math.min(a.chi, b.chi)) / 2

function spacingOn(axis: 'x' | 'y', moving: Bounds, boxes: Bounds[], threshold: number): { d: number; marks: Spacing[] } | null {
  const m = spanOf(moving, axis)
  const line = boxes.map((b) => spanOf(b, axis)).filter((s) => crosses(s, m))
  const gaps: { a: Span; b: Span }[] = []
  for (const a of line) {
    const next = line.filter((s) => s.lo >= a.hi && crosses(s, a)).sort((p, q) => p.lo - q.lo)[0]
    if (next && next.lo > a.hi) gaps.push({ a, b: next })
  }
  const before = line.filter((s) => s.hi <= m.lo + threshold).sort((p, q) => q.hi - p.hi)[0]
  const after = line.filter((s) => s.lo >= m.hi - threshold).sort((p, q) => p.lo - q.lo)[0]
  let best: { d: number; marks: Spacing[] } | null = null
  const consider = (d: number, gap: { a: Span; b: Span }, own: Spacing) => {
    if (Math.abs(d) > threshold || (best && Math.abs(best.d) <= Math.abs(d))) return
    best = { d, marks: [{ axis, from: gap.a.hi, to: gap.b.lo, at: middle(gap.a, gap.b) }, own] }
  }
  if (before && after) {
    const d = (before.hi + after.lo - m.lo - m.hi) / 2
    const left = { axis, from: before.hi, to: m.lo + d, at: middle(before, m) }
    const right = { axis, from: m.hi + d, to: after.lo, at: middle(m, after) }
    if (Math.abs(d) <= threshold && m.hi - m.lo < after.lo - before.hi) best = { d, marks: [left, right] }
  }
  for (const gap of gaps) {
    const size = gap.b.lo - gap.a.hi
    if (before) {
      const d = before.hi + size - m.lo
      consider(d, gap, { axis, from: before.hi, to: m.lo + d, at: middle(before, m) })
    }
    if (after) {
      const d = after.lo - size - m.hi
      consider(d, gap, { axis, from: m.hi + d, to: after.lo, at: middle(m, after) })
    }
  }
  return best
}

export function snapWithSpacing(moving: Bounds, targets: SnapTarget[], boxes: Bounds[], threshold: number) {
  const edge = snap(moving, targets, threshold)
  const pick = (axis: 'x' | 'y', d: number) => {
    const s = spacingOn(axis, moving, boxes, threshold)
    return s && (!edge.guides.some((g) => g.axis === axis) || Math.abs(s.d) < Math.abs(d)) ? s : null
  }
  const sx = pick('x', edge.dx)
  const sy = pick('y', edge.dy)
  return {
    dx: sx ? sx.d : edge.dx,
    dy: sy ? sy.d : edge.dy,
    guides: edge.guides.filter((g) => !(g.axis === 'x' ? sx : sy)),
    spacings: [...(sx?.marks ?? []), ...(sy?.marks ?? [])],
  }
}

export function snapTargets(doc: ProjectDoc, exclude: Set<string>): SnapTarget[] {
  const { height } = canvasSize(doc)
  const out: SnapTarget[] = []
  for (let i = 0; i <= doc.slides; i++) out.push({ axis: 'x', value: i * SLIDE_WIDTH })
  for (let i = 0; i < doc.slides; i++) out.push({ axis: 'x', value: (i + 0.5) * SLIDE_WIDTH })
  out.push({ axis: 'y', value: 0 }, { axis: 'y', value: height / 2 }, { axis: 'y', value: height })
  for (const b of snapBoxes(doc, exclude)) {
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

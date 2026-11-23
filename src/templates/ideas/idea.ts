import { readingOrder } from '../../model/geometry'
import type { DesignedTemplate } from '../designed/dsl'
import type { Idea } from './index'

export function idea(occasion: string, bySlot: string[], template: DesignedTemplate): Idea {
  const order = readingOrder(template.build(template.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { ...template, occasion, samples: order.map((o) => bySlot[o.i]) }
}

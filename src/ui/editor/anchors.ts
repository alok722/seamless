import type { Item } from '../../model/types'

const ALL_ANCHORS = ['top-left', 'top-center', 'top-right', 'middle-right', 'middle-left', 'bottom-left', 'bottom-center', 'bottom-right']
const TEXT_ANCHORS = ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'middle-left', 'middle-right']
const CORNER_ANCHORS = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

export function transformAnchors(items: Item[]): string[] {
  if (new Set(items.map((i) => ((i.rotation % 360) + 360) % 360)).size > 1) return CORNER_ANCHORS
  const kinds = new Set(items.map((i) => i.kind))
  return kinds.size !== 1 ? ALL_ANCHORS : kinds.has('text') ? TEXT_ANCHORS : kinds.has('sticker') ? CORNER_ANCHORS : ALL_ANCHORS
}

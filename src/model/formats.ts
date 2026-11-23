import type { Format, ProjectDoc } from './types'

export const SLIDE_WIDTH = 1080
export const MAX_SLIDES = 20

export const FORMATS: Record<Format, { label: string; height: number }> = {
  portrait: { label: 'Portrait', height: 1350 },
  square: { label: 'Square', height: 1080 },
  story: { label: 'Story', height: 1920 },
  landscape: { label: 'Landscape', height: 566 },
}

export function canvasSize(doc: Pick<ProjectDoc, 'format' | 'slides'>): { width: number; height: number } {
  return { width: doc.slides * SLIDE_WIDTH, height: FORMATS[doc.format].height }
}

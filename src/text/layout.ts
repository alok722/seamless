import type { TextItem, TextStyle } from '../model/types'

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D

export interface TextLayout {
  lines: { text: string; width: number }[]
  lineHeightPx: number
  height: number
}

export function fontOf(style: TextStyle): string {
  return `${style.italic ? 'italic ' : ''}${style.fontWeight} ${style.fontSize}px "${style.fontFamily}"`
}

export function pillPadding(style: TextStyle): number {
  return style.pill?.padding ?? 0
}

export function layoutText(ctx: Ctx, item: TextItem): TextLayout {
  const { style } = item
  ctx.font = fontOf(style)
  ctx.letterSpacing = `${style.letterSpacing}px`
  const max = Math.max(1, item.width - 2 * pillPadding(style))
  const measure = (t: string) => ctx.measureText(t).width
  const text = style.uppercase ? item.text.toUpperCase() : item.text
  const lines: string[] = []
  for (const paragraph of text.split('\n')) {
    let line = ''
    for (const word of paragraph.split(/ +/)) {
      const candidate = line ? `${line} ${word}` : word
      if (measure(candidate) <= max) {
        line = candidate
        continue
      }
      if (line) lines.push(line)
      line = ''
      if (measure(word) <= max) {
        line = word
        continue
      }
      for (const ch of word) {
        if (line && measure(line + ch) > max) {
          lines.push(line)
          line = ''
        }
        line += ch
      }
    }
    lines.push(line)
  }
  const lineHeightPx = style.fontSize * style.lineHeight
  return { lines: lines.map((t) => ({ text: t, width: measure(t) })), lineHeightPx, height: lines.length * lineHeightPx }
}

let scratch: OffscreenCanvasRenderingContext2D | null = null

export function measureTextHeight(item: TextItem): number {
  scratch ??= new OffscreenCanvas(1, 1).getContext('2d')!
  return layoutText(scratch, item).height + 2 * pillPadding(item.style)
}

import type { TextStyle } from '../model/types'

export const MIN_FONT_SIZE = 8
export const MAX_FONT_SIZE = 600

export function scaleTextStyle(style: TextStyle, k: number): TextStyle {
  return {
    ...style,
    fontSize: Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, style.fontSize * k)),
    letterSpacing: style.letterSpacing * k,
    stroke: style.stroke && { ...style.stroke, width: style.stroke.width * k },
    shadow: style.shadow && { ...style.shadow, blur: style.shadow.blur * k, offsetX: style.shadow.offsetX * k, offsetY: style.shadow.offsetY * k },
    pill: style.pill && { ...style.pill, padding: style.pill.padding * k },
  }
}

import type { TextItem, TextStyle } from '../model/types'

export interface TextPreset {
  id: string
  label: string
  text: string
  style: TextStyle
  width: number
}

const BASE: TextStyle = {
  fontFamily: 'Inter',
  fontSize: 64,
  fontWeight: 400,
  color: '#111111',
  align: 'center',
  letterSpacing: 0,
  lineHeight: 1.2,
  uppercase: false,
  stroke: null,
  shadow: null,
  pill: null,
}

export const TEXT_PRESETS: TextPreset[] = [
  {
    id: 'headline',
    label: 'Headline',
    text: 'Headline',
    width: 800,
    style: { ...BASE, fontFamily: 'Anton', fontSize: 160, color: '#ffffff', uppercase: true, lineHeight: 1.05, shadow: { color: 'rgba(0,0,0,0.45)', blur: 24, offsetX: 0, offsetY: 6 } },
  },
  { id: 'caption', label: 'Caption', text: 'Write a caption', width: 800, style: { ...BASE, fontSize: 44 } },
  { id: 'date', label: 'Date', text: "GOA '26", width: 800, style: { ...BASE, fontFamily: 'Bebas Neue', fontSize: 120, color: '#ffffff', letterSpacing: 8 } },
  {
    id: 'location',
    label: 'Location',
    text: 'Somewhere nice',
    width: 560,
    style: { ...BASE, fontSize: 40, fontWeight: 700, pill: { color: '#ffffff', padding: 24 } },
  },
  { id: 'handwritten', label: 'Handwritten', text: 'best days', width: 800, style: { ...BASE, fontFamily: 'Caveat', fontSize: 80 } },
  {
    id: 'swipe',
    label: 'Swipe',
    text: 'swipe →',
    width: 360,
    style: { ...BASE, fontSize: 40, color: '#ffffff', pill: { color: 'rgba(0,0,0,0.4)', padding: 22 } },
  },
]

export const HEADING_STYLE: TextStyle = { ...BASE, fontFamily: 'Poppins', fontSize: 120, fontWeight: 700, lineHeight: 1.1 }
export const BODY_STYLE: TextStyle = { ...BASE, fontSize: 56 }

export function newTextItem(text: string, style: TextStyle, width: number, at: { x: number; y: number }): TextItem {
  return {
    id: crypto.randomUUID(),
    kind: 'text',
    x: at.x,
    y: at.y,
    width,
    height: style.fontSize * style.lineHeight,
    rotation: 0,
    opacity: 1,
    origin: 'user',
    text,
    style,
  }
}

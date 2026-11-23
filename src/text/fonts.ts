import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/inter/latin-400-italic.css'
import '@fontsource/inter/latin-700-italic.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource/poppins/latin-400-italic.css'
import '@fontsource/poppins/latin-700-italic.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/montserrat/latin-400-italic.css'
import '@fontsource/montserrat/latin-700-italic.css'
import '@fontsource/oswald/latin-400.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource/bebas-neue/latin-400.css'
import '@fontsource/anton/latin-400.css'
import '@fontsource/playfair-display/latin-400.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/playfair-display/latin-400-italic.css'
import '@fontsource/playfair-display/latin-700-italic.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/dm-serif-display/latin-400-italic.css'
import '@fontsource/lora/latin-400.css'
import '@fontsource/lora/latin-700.css'
import '@fontsource/lora/latin-400-italic.css'
import '@fontsource/lora/latin-700-italic.css'
import '@fontsource/abril-fatface/latin-400.css'
import '@fontsource/caveat/latin-400.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/dancing-script/latin-400.css'
import '@fontsource/dancing-script/latin-700.css'
import '@fontsource/permanent-marker/latin-400.css'
import '@fontsource/pacifico/latin-400.css'
import '@fontsource/space-mono/latin-400.css'
import '@fontsource/space-mono/latin-700.css'
import '@fontsource/space-mono/latin-400-italic.css'
import '@fontsource/space-mono/latin-700-italic.css'
import type { ProjectDoc } from '../model/types'
import { registerUserFonts } from './userFonts'

export type FontCategory = 'sans' | 'serif' | 'display' | 'handwritten' | 'mono'

export const FONTS: { family: string; category: FontCategory; bold: boolean; italic: boolean }[] = [
  { family: 'Inter', category: 'sans', bold: true, italic: true },
  { family: 'Poppins', category: 'sans', bold: true, italic: true },
  { family: 'Montserrat', category: 'sans', bold: true, italic: true },
  { family: 'Oswald', category: 'sans', bold: true, italic: false },
  { family: 'Bebas Neue', category: 'display', bold: false, italic: false },
  { family: 'Anton', category: 'display', bold: false, italic: false },
  { family: 'Playfair Display', category: 'serif', bold: true, italic: true },
  { family: 'DM Serif Display', category: 'serif', bold: false, italic: true },
  { family: 'Lora', category: 'serif', bold: true, italic: true },
  { family: 'Abril Fatface', category: 'display', bold: false, italic: false },
  { family: 'Caveat', category: 'handwritten', bold: true, italic: false },
  { family: 'Dancing Script', category: 'handwritten', bold: true, italic: false },
  { family: 'Permanent Marker', category: 'handwritten', bold: false, italic: false },
  { family: 'Pacifico', category: 'handwritten', bold: false, italic: false },
  { family: 'Space Mono', category: 'mono', bold: true, italic: true },
]

export function fontHasBold(family: string): boolean {
  return FONTS.find((f) => f.family === family)?.bold ?? false
}

export function fontHasItalic(family: string): boolean {
  return FONTS.find((f) => f.family === family)?.italic ?? false
}

export async function ensureFonts(doc: ProjectDoc): Promise<void> {
  await registerUserFonts().catch(() => undefined)
  const specs = new Set<string>()
  for (const it of doc.items) if (it.kind === 'text') specs.add(`${it.style.italic ? 'italic ' : ''}${it.style.fontWeight} 64px "${it.style.fontFamily}"`)
  await Promise.allSettled([...specs].map((s) => document.fonts.load(s)))
}

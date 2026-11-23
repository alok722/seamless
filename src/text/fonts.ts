import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-700.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/oswald/latin-400.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource/bebas-neue/latin-400.css'
import '@fontsource/anton/latin-400.css'
import '@fontsource/playfair-display/latin-400.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/lora/latin-400.css'
import '@fontsource/lora/latin-700.css'
import '@fontsource/abril-fatface/latin-400.css'
import '@fontsource/caveat/latin-400.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/dancing-script/latin-400.css'
import '@fontsource/dancing-script/latin-700.css'
import '@fontsource/permanent-marker/latin-400.css'
import '@fontsource/pacifico/latin-400.css'
import '@fontsource/space-mono/latin-400.css'
import '@fontsource/space-mono/latin-700.css'
import type { ProjectDoc } from '../model/types'

export type FontCategory = 'sans' | 'serif' | 'display' | 'handwritten' | 'mono'

export const FONTS: { family: string; category: FontCategory; bold: boolean }[] = [
  { family: 'Inter', category: 'sans', bold: true },
  { family: 'Poppins', category: 'sans', bold: true },
  { family: 'Montserrat', category: 'sans', bold: true },
  { family: 'Oswald', category: 'sans', bold: true },
  { family: 'Bebas Neue', category: 'display', bold: false },
  { family: 'Anton', category: 'display', bold: false },
  { family: 'Playfair Display', category: 'serif', bold: true },
  { family: 'DM Serif Display', category: 'serif', bold: false },
  { family: 'Lora', category: 'serif', bold: true },
  { family: 'Abril Fatface', category: 'display', bold: false },
  { family: 'Caveat', category: 'handwritten', bold: true },
  { family: 'Dancing Script', category: 'handwritten', bold: true },
  { family: 'Permanent Marker', category: 'handwritten', bold: false },
  { family: 'Pacifico', category: 'handwritten', bold: false },
  { family: 'Space Mono', category: 'mono', bold: true },
]

export function fontHasBold(family: string): boolean {
  return FONTS.find((f) => f.family === family)?.bold ?? false
}

export async function ensureFonts(doc: ProjectDoc): Promise<void> {
  const specs = new Set<string>()
  for (const it of doc.items) if (it.kind === 'text') specs.add(`${it.style.fontWeight} 64px "${it.style.fontFamily}"`)
  await Promise.allSettled([...specs].map((s) => document.fonts.load(s)))
}

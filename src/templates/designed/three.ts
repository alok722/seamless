import { ARCH, blob, DEEP_SHADOW, designed, ELLIPSE, FILM, linear, pattern, PRINT, round, SOFT_SHADOW, solid, type DesignedTemplate } from './dsl'

const INK = '#3a3226'
const BLUE_INK = '#2b59c3'
const VINTAGE = { frame: 'print' as const, borderColor: '#f7f0de', shadow: SOFT_SHADOW, filter: 'vintage' as const }
const GLOW = round(28, { shadow: DEEP_SHADOW })
const BW = { filter: 'bw' as const }

export const THREE: DesignedTemplate[] = [
  designed({ id: 'field-notes', name: 'Field notes', tags: ['editorial'], slots: 6, slides: 3 }, (g) => ({
    background: solid('#ffffff'),
    slots: [
      g.slot(0, 0, 1, 1),
      g.slot(1.06, 0.06, 0.88, 0.56),
      g.slot(1.06, 0.66, 0.42, 0.28),
      g.slot(1.52, 0.66, 0.42, 0.28),
      g.slot(2.06, 0.06, 0.42, 0.42),
      g.slot(2.52, 0.06, 0.42, 0.42),
    ],
    decorations: [
      g.text('caption', 'Field notes', 2.06, 0.58, 0.88, { fontFamily: 'Playfair Display', fontSize: 72, align: 'left', color: '#1d1b18' }),
      g.text('caption', 'Three days, one camera, no plan.', 2.06, 0.7, 0.88, { fontSize: 34, align: 'left', color: '#5b5750' }),
    ],
  })),

  designed({ id: 'contact-sheet', name: 'Contact sheet', tags: ['film', 'mono'], slots: 8, slides: 3 }, (g) => ({
    background: solid('#0c0c0c'),
    slots: [0.12, 0.54].flatMap((y) => [0.08, 0.805, 1.53, 2.255].map((x) => g.slot(x, y, 0.665, 0.34, FILM))),
    decorations: [
      g.text('caption', 'ROLL 07', 0.08, 0.03, 0.6, { fontFamily: 'Space Mono', fontSize: 56, align: 'left', color: '#f2c14e' }),
      g.text('caption', 'KODAK 400 · 36 EXP', 2.2, 0.92, 0.72, { fontFamily: 'Space Mono', fontSize: 30, align: 'right', color: '#f2c14e' }),
    ],
  })),

  designed({ id: 'blob-garden', name: 'Blob garden', tags: ['pastel'], slots: 6, slides: 3 }, (g) => ({
    background: pattern('blobs', 3, 58),
    slots: [
      g.square(0.1, 0.1, 0.5, blob(3)),
      g.square(0.12, 0.58, 0.34, blob(43)),
      g.square(0.7, 0.45, 0.6, blob(11)),
      g.square(1.42, 0.08, 0.42, blob(19)),
      g.square(1.9, 0.5, 0.46, blob(27)),
      g.square(2.48, 0.12, 0.44, blob(35)),
    ],
    decorations: [g.sticker('flower', 1.4, 0.62, 0.16, 8), g.sticker('shine', 0.66, 0.1, 0.12)],
  })),

  designed({ id: 'orbit', name: 'Orbit', tags: ['minimal'], slots: 7, slides: 3 }, (g) => ({
    background: solid('#f6f4ef'),
    slots: [0.08, 0.5, 0.92, 1.34, 1.76, 2.18, 2.6].map((x, i) => g.square(x, [0.2, 0.42, 0.18, 0.44, 0.2, 0.42, 0.18][i], 0.34, { ...ELLIPSE, shadow: SOFT_SHADOW })),
    decorations: [g.text('caption', 'in orbit', 1.2, 0.84, 0.6, { fontFamily: 'Playfair Display', fontSize: 44, color: '#2b2a27' })],
  })),

  designed({ id: 'ticket-out', name: 'Ticket out', tags: ['travel'], slots: 5, slides: 3 }, (g) => ({
    background: solid('#e9f1f4'),
    slots: [
      g.slot(0.08, 0.08, 0.84, 0.6, round(20)),
      g.slot(0.62, 0.72, 0.76, 0.2, round(20)),
      g.slot(1.08, 0.08, 0.4, 0.58, round(20)),
      g.slot(1.54, 0.08, 0.38, 0.58, round(20)),
      g.slot(2.08, 0.3, 0.84, 0.62, round(20)),
    ],
    decorations: [
      g.text('date', 'LISBON', 1.42, 0.74, 0.56, { fontSize: 110, color: '#16324f' }),
      g.sticker('ticket', 2.12, 0.04, 0.28, -6),
      g.sticker('plane', 2.66, 0.06, 0.18, -14),
    ],
  })),

  designed({ id: 'after-dark', name: 'After dark', tags: ['night'], slots: 6, slides: 3 }, (g) => ({
    background: linear(160, '#141726', '#2b2140', '#141726'),
    slots: [
      g.slot(0.08, 0.1, 0.56, 0.5, GLOW),
      g.slot(0.08, 0.64, 0.56, 0.26, GLOW),
      g.slot(0.72, 0.24, 0.56, 0.6, GLOW),
      g.slot(1.36, 0.1, 0.56, 0.5, GLOW),
      g.slot(1.36, 0.64, 0.56, 0.26, GLOW),
      g.slot(2.06, 0.1, 0.86, 0.8, GLOW),
    ],
    decorations: [g.text('handwritten', 'after dark', 0.72, 0.08, 0.56, { fontSize: 72, color: '#e8e3ff' }), g.sticker('stars-trio', 0.88, 0.86, 0.12)],
  })),

  designed({ id: 'party-pop', name: 'Party pop', tags: ['party'], slots: 7, slides: 3 }, (g) => ({
    background: pattern('blobs', 3, 91),
    slots: [
      g.slot(0.08, 0.16, 0.38, 0.36, PRINT, -4),
      g.slot(0.52, 0.12, 0.38, 0.4, PRINT, 3),
      g.slot(0.1, 0.58, 0.4, 0.34, PRINT, 2),
      g.slot(0.62, 0.56, 0.76, 0.36, PRINT, -2),
      g.slot(1.12, 0.12, 0.4, 0.38, PRINT, -3),
      g.slot(1.56, 0.14, 0.36, 0.36, PRINT, 4),
      g.slot(2.1, 0.2, 0.8, 0.58, PRINT, -2),
    ],
    decorations: [
      g.sticker('confetti', 1.58, 0.6, 0.26, 8),
      g.sticker('party-hat', 2.72, 0.04, 0.18, 14),
      g.text('headline', "Let's party", 2.08, 0.82, 0.84, { fontSize: 110, color: '#ff4f7b', shadow: null }),
    ],
  })),

  designed({ id: 'summer-sun', name: 'Summer sun', tags: ['travel', 'pastel'], slots: 5, slides: 3 }, (g) => ({
    background: pattern('waves', 2, 15),
    slots: [
      g.square(0.12, 0.12, 0.6, ELLIPSE),
      g.slot(0.82, 0.3, 0.4, 0.5, ARCH),
      g.slot(1.34, 0.1, 0.56, 0.4, round(24)),
      g.slot(1.34, 0.54, 0.56, 0.36, round(24)),
      g.slot(2.08, 0.12, 0.8, 0.76, ARCH),
    ],
    decorations: [
      g.sticker('sun', 0.6, 0.04, 0.2),
      g.sticker('palm', 2.72, 0.7, 0.2, 6),
      g.text('date', 'SUMMER', 0.08, 0.78, 0.7, { fontSize: 120, color: '#1f5f73' }),
    ],
  })),

  designed({ id: 'stacked-prints', name: 'Stacked prints', tags: ['scrapbook', 'vintage'], slots: 8, slides: 3 }, (g) => ({
    background: pattern('grain', 5, 64),
    slots: [
      g.slot(0.1, 0.1, 0.46, 0.42, PRINT, -6),
      g.slot(0.44, 0.4, 0.46, 0.42, PRINT, 5),
      g.slot(0.78, 0.08, 0.46, 0.4, PRINT, 3),
      g.slot(1.18, 0.44, 0.46, 0.42, PRINT, -4),
      g.slot(1.5, 0.1, 0.42, 0.4, PRINT, 6),
      g.slot(1.76, 0.5, 0.46, 0.4, PRINT, -3),
      g.slot(2.3, 0.08, 0.46, 0.42, PRINT, 4),
      g.slot(2.46, 0.5, 0.44, 0.4, PRINT, -5),
    ],
    decorations: [
      g.tape(0.33, 0.1, -8),
      g.tape(1.01, 0.08, 6),
      g.tape(2.53, 0.08, -4),
      g.text('handwritten', 'the good stuff', 0.08, 0.84, 0.8, { color: INK }),
    ],
  })),

  designed({ id: 'archive-cards', name: 'Archive cards', tags: ['vintage'], slots: 6, slides: 3 }, (g) => ({
    background: solid('#efe6d2'),
    slots: [
      g.slot(0.12, 0.1, 0.76, 0.38, VINTAGE),
      g.slot(1.12, 0.1, 0.76, 0.38, VINTAGE),
      g.slot(2.12, 0.1, 0.76, 0.38, VINTAGE),
      g.slot(0.6, 0.54, 0.8, 0.36, VINTAGE),
      g.slot(1.6, 0.54, 0.8, 0.36, VINTAGE),
      g.slot(2.5, 0.54, 0.42, 0.36, VINTAGE),
    ],
    decorations: [g.text('caption', 'from the archive', 0.08, 0.64, 0.46, { fontFamily: 'Playfair Display', italic: true, fontSize: 44, align: 'left', color: '#5a4a32' })],
  })),

  designed({ id: 'monochrome', name: 'Monochrome', tags: ['mono', 'minimal'], slots: 6, slides: 3 }, (g) => ({
    background: solid('#0f0f10'),
    slots: [
      g.slot(0.08, 0.08, 0.62, 0.84, BW),
      g.slot(0.78, 0.08, 0.44, 0.4, BW),
      g.slot(0.78, 0.52, 0.44, 0.4, BW),
      g.slot(1.3, 0.08, 0.62, 0.84, BW),
      g.slot(2.08, 0.08, 0.84, 0.5, BW),
      g.slot(2.08, 0.62, 0.4, 0.3, BW),
    ],
    decorations: [g.text('caption', 'Monochrome', 2.52, 0.74, 0.4, { fontSize: 34, color: '#f2f2f2', letterSpacing: 6, uppercase: true })],
  })),

  designed({ id: 'forever-arches', name: 'Forever arches', tags: ['love', 'minimal'], slots: 5, slides: 3 }, (g) => ({
    background: solid('#faf7f2'),
    slots: [
      g.slot(0.1, 0.16, 0.3, 0.62, { ...ARCH, shadow: SOFT_SHADOW }),
      g.slot(0.44, 0.1, 0.3, 0.62, { ...ARCH, shadow: SOFT_SHADOW }),
      g.slot(0.8, 0.2, 0.4, 0.66, { ...ARCH, shadow: SOFT_SHADOW }),
      g.slot(1.26, 0.1, 0.3, 0.62, { ...ARCH, shadow: SOFT_SHADOW }),
      g.slot(1.62, 0.16, 0.3, 0.62, { ...ARCH, shadow: SOFT_SHADOW }),
    ],
    decorations: [
      g.text('handwritten', 'forever & always', 2.08, 0.4, 0.84, { fontFamily: 'Dancing Script', fontSize: 110, color: '#8a6a4f' }),
      g.sticker('hearts-trio', 2.4, 0.56, 0.2),
    ],
  })),

  designed({ id: 'scribbles', name: 'Scribbles', tags: ['scrapbook'], slots: 6, slides: 3 }, (g) => ({
    background: solid('#fbfaf7'),
    slots: [
      g.slot(0.08, 0.1, 0.5, 0.5),
      g.slot(0.1, 0.66, 0.42, 0.26),
      g.slot(0.64, 0.32, 0.72, 0.46),
      g.slot(1.44, 0.1, 0.48, 0.56),
      g.slot(2.06, 0.2, 0.4, 0.5),
      g.slot(2.52, 0.4, 0.4, 0.5),
    ],
    decorations: [
      g.text('handwritten', 'this one!', 0.64, 0.12, 0.5, { fontSize: 76, color: BLUE_INK }),
      g.sticker('arrow-curve', 1.1, 0.16, 0.14, 30, BLUE_INK),
      g.text('handwritten', 'best view', 1.44, 0.72, 0.48, { fontSize: 64, color: BLUE_INK }),
      g.sticker('underline', 1.5, 0.8, 0.34, 0, BLUE_INK),
      g.sticker('scribble-circle', 2.02, 0.12, 0.48, 0, BLUE_INK),
    ],
  })),
]

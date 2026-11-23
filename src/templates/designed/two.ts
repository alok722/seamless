import { ARCH, designed, ELLIPSE, HEART, keyline, linear, pattern, POLAROID, PRINT, round, solid, type DesignedTemplate } from './dsl'

const INK = '#3a3226'

export const TWO: DesignedTemplate[] = [
  designed({ id: 'postcard-arches', name: 'Postcard arches', tags: ['minimal', 'travel'], slots: 5, slides: 2 }, (g) => ({
    background: solid('#f3ede4'),
    slots: [0.08, 0.46, 0.84, 1.22, 1.6].map((x, i) => g.slot(x, i % 2 ? 0.24 : 0.14, 0.32, 0.58, ARCH)),
    decorations: [g.text('caption', 'postcards from somewhere', 0.5, 0.86, 1, { fontFamily: 'Playfair Display', fontSize: 46, color: '#3b342c' })],
  })),

  designed({ id: 'heart-trio', name: 'Heart trio', tags: ['love', 'pastel'], slots: 3, slides: 2 }, (g) => ({
    background: pattern('blobs', 3, 41),
    slots: [g.square(0.1, 0.08, 0.38, ELLIPSE), g.slot(0.6, 0.2, 0.8, 0.6, HEART), g.square(1.52, 0.56, 0.38, ELLIPSE)],
    decorations: [
      g.text('handwritten', 'my favourite people', 1.08, 0.06, 0.84, { fontSize: 72, color: '#5a3d4a' }),
      g.sticker('heart-sparkle', 0.22, 0.62, 0.16, -12),
      g.sticker('sparkles', 1.66, 0.14, 0.12, 10),
    ],
  })),

  designed({ id: 'magazine-cover', name: 'Magazine cover', tags: ['editorial', 'bold'], slots: 3, slides: 2 }, (g) => ({
    background: solid('#f4f1ea'),
    slots: [g.slot(0, 0, 1, 1), g.slot(1.08, 0.06, 0.84, 0.42, keyline('#f4f1ea')), g.slot(1.08, 0.52, 0.84, 0.42, keyline('#f4f1ea'))],
    decorations: [
      g.text('headline', 'The issue', 0.06, 0.06, 0.88, { fontSize: 150 }),
      g.text('caption', 'vol. 01 — notes from the weekend', 0.06, 0.88, 0.88, { fontFamily: 'Playfair Display', fontSize: 36, align: 'left', color: '#ffffff' }),
    ],
  })),

  designed({ id: 'wide-and-two', name: 'Wide and two', tags: ['minimal'], slots: 3, slides: 2 }, (g) => ({
    background: solid('#ffffff'),
    slots: [g.slot(0.08, 0.1, 1.84, 0.56), g.slot(0.08, 0.7, 0.84, 0.22), g.slot(1.08, 0.7, 0.84, 0.22)],
  })),

  designed({ id: 'bold-split', name: 'Bold split', tags: ['bold'], slots: 4, slides: 2 }, (g) => ({
    background: solid('#111114'),
    slots: [g.slot(0, 0, 0.62, 1), g.slot(0.66, 0, 0.68, 0.48), g.slot(0.66, 0.52, 0.68, 0.48), g.slot(1.38, 0, 0.62, 1)],
    decorations: [g.text('date', "SUMMER '26", 0.66, 0.455, 0.68, { fontSize: 96 })],
  })),

  designed({ id: 'birthday-prints', name: 'Birthday prints', tags: ['party'], slots: 4, slides: 2 }, (g) => ({
    background: linear(160, '#fff4e6', '#ffd6e0'),
    slots: [
      g.slot(0.08, 0.2, 0.42, 0.5, PRINT, -4),
      g.slot(0.56, 0.28, 0.38, 0.46, PRINT, 3),
      g.slot(1.08, 0.16, 0.4, 0.48, PRINT, 4),
      g.slot(1.52, 0.3, 0.4, 0.48, PRINT, -3),
    ],
    decorations: [
      g.sticker('streamer', 0.82, 0.02, 0.36),
      g.sticker('balloon', 0.02, 0.02, 0.18, -8),
      g.sticker('confetti', 1.72, 0.04, 0.2, 12),
      g.text('headline', 'Happy birthday', 0.3, 0.8, 1.4, { fontSize: 120, color: '#ff5c8a', shadow: null }),
    ],
  })),

  designed({ id: 'sticky-notes', name: 'Sticky notes', tags: ['scrapbook'], slots: 4, slides: 2 }, (g) => ({
    background: pattern('grain', 5, 23),
    slots: [
      g.slot(0.1, 0.12, 0.36, 0.42, POLAROID, -5),
      g.slot(0.56, 0.4, 0.36, 0.42, POLAROID, 4),
      g.slot(1.1, 0.1, 0.36, 0.42, POLAROID, 3),
      g.slot(1.54, 0.42, 0.36, 0.42, POLAROID, -4),
    ],
    decorations: [
      g.tape(0.28, 0.12, -6),
      g.tape(1.28, 0.1, 4),
      g.sticker('sticky-note', 0.6, 0.08, 0.24, 6),
      g.text('handwritten', 'note to self', 0.62, 0.15, 0.24, { fontSize: 44, color: INK }),
      g.sticker('sticky-note', 1.16, 0.64, 0.24, -6),
      g.text('handwritten', 'go back soon', 1.18, 0.71, 0.24, { fontSize: 44, color: INK }),
    ],
  })),

  designed({ id: 'soft-columns', name: 'Soft columns', tags: ['minimal', 'editorial'], slots: 4, slides: 2 }, (g) => ({
    background: solid('#eceae4'),
    slots: [
      g.slot(0.1, 0.08, 0.5, 0.84, round(16)),
      g.slot(0.66, 0.08, 0.68, 0.4, round(16)),
      g.slot(0.66, 0.52, 0.68, 0.4, round(16)),
      g.slot(1.4, 0.08, 0.5, 0.84, round(16)),
    ],
  })),
]

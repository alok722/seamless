import { ARCH, blob, designed, ELLIPSE, FILMSTRIP, HEART, pattern, POLAROID, round, solid, type DesignedTemplate } from './dsl'

const GOLD = '#f2c14e'
const FRAME = (6 - 0.12 - 13 * 0.04) / 14

export const WIDE: DesignedTemplate[] = [
  designed({ id: 'now-showing', name: 'Now showing', tags: ['film'], slots: 11, slides: 5 }, (g) => ({
    background: solid('#0b0b0c'),
    slots: [g.slot(0, 0.16, 5, 0.4), ...Array.from({ length: 10 }, (_, i) => g.slot(Math.floor(i / 2) + (i % 2 ? 0.52 : 0.06), 0.62, 0.42, 0.26))],
    decorations: [
      g.text('date', 'NOW SHOWING', 1.5, 0.03, 2, { fontSize: 90, color: GOLD, letterSpacing: 12 }),
      g.text('caption', 'a film by us', 3.5, 0.92, 1.4, { fontFamily: 'Space Mono', fontSize: 30, align: 'right', color: '#bdbdbd' }),
    ],
  })),

  designed({ id: 'washing-line', name: 'Washing line', tags: ['scrapbook'], slots: 10, slides: 5 }, (g) => ({
    background: pattern('grain', 0, 52),
    slots: Array.from({ length: 10 }, (_, i) => g.slot(Math.floor(i / 2) + (i % 2 ? 0.54 : 0.1), i % 2 ? 0.2 : 0.16, 0.36, 0.44, POLAROID, i % 2 ? -3 : 3)),
    decorations: [
      g.shape('line', 0, 0.1, 5, 0.04, '#5b5750', 0.6, { stroke: { color: '#5b5750', width: 3 } }),
      ...Array.from({ length: 10 }, (_, i) => g.tape(Math.floor(i / 2) + (i % 2 ? 0.72 : 0.28), i % 2 ? 0.2 : 0.16, i % 2 ? 4 : -4)),
      g.text('handwritten', 'little moments', 1.5, 0.74, 2, { fontSize: 96, color: '#3a3226' }),
    ],
  })),

  designed({ id: 'mixed-tape', name: 'Mixed tape', tags: ['editorial', 'bold'], slots: 12, slides: 5 }, (g) => ({
    background: solid('#e9e4da'),
    slots: [
      g.slot(0.06, 0.06, 0.88, 0.56),
      g.slot(0.06, 0.66, 0.42, 0.28, ELLIPSE),
      g.slot(0.52, 0.66, 0.42, 0.28),
      g.slot(1.06, 0.06, 0.42, 0.88, ARCH),
      g.slot(1.54, 0.06, 0.92, 0.42),
      g.slot(1.54, 0.52, 0.4, 0.42),
      g.slot(2.52, 0.06, 0.42, 0.42),
      g.slot(2.52, 0.52, 0.42, 0.42),
      g.square(3.06, 0.1, 0.88, blob(5)),
      g.slot(4.06, 0.06, 0.88, 0.42, round(24)),
      g.slot(4.06, 0.52, 0.42, 0.42, HEART),
      g.slot(4.52, 0.52, 0.42, 0.42, round(200)),
    ],
    decorations: [g.text('caption', 'mixed tape', 2.06, 0.62, 0.42, { fontFamily: 'Permanent Marker', fontSize: 60, color: '#1d1b18' })],
  })),

  designed({ id: 'frame-by-frame', name: 'Frame by frame', tags: ['film'], slots: 14, slides: 6 }, (g) => ({
    background: solid('#111111'),
    slots: Array.from({ length: 14 }, (_, i) => g.slot(0.06 + i * (FRAME + 0.04), 0.24, FRAME, 0.52, FILMSTRIP)),
    decorations: [g.text('caption', 'FRAME BY FRAME', 0.06, 0.08, 1.5, { fontFamily: 'Space Mono', fontSize: 40, align: 'left', color: GOLD, letterSpacing: 6 })],
  })),

  designed({ id: 'grand-tour', name: 'Grand tour', tags: ['travel'], slots: 15, slides: 6 }, (g) => ({
    background: solid('#f6f3ee'),
    slots: [
      g.slot(0.06, 0.06, 2.88, 0.52, round(16)),
      ...[0, 1, 2].flatMap((k) => [g.slot(k + 0.06, 0.62, 0.42, 0.32, round(16)), g.slot(k + 0.52, 0.62, 0.42, 0.32, round(16))]),
      g.slot(3.06, 0.06, 0.42, 0.42, round(16)),
      g.slot(3.54, 0.06, 0.92, 0.42, round(16)),
      g.slot(4.52, 0.06, 0.42, 0.42, round(16)),
      g.slot(5.06, 0.06, 0.88, 0.42, round(16)),
      g.slot(3.06, 0.52, 0.88, 0.42, round(16)),
      g.slot(4.06, 0.52, 0.42, 0.42, round(16)),
      g.slot(4.52, 0.52, 0.92, 0.42, round(16)),
      g.slot(5.5, 0.52, 0.44, 0.42, round(16)),
    ],
    decorations: [g.text('date', 'GRAND TOUR', 0.5, 0.2, 2, { fontSize: 150 })],
  })),
]

import { ARCH, designed, keyline, linear, pattern, POLAROID, PRINT, round, solid, torn, type DesignedTemplate } from './dsl'

const INK = '#3a3226'
const PAPER = '#f1eee8'
const ISSUE = '#f4f1ea'

const CHECKER_GAPS = new Map([
  ['1,1', '#ff6b4a'],
  ['2,0', '#1d1b18'],
  ['4,1', '#f2c14e'],
  ['5,0', '#ff6b4a'],
  ['6,1', '#1d1b18'],
  ['7,0', '#f2c14e'],
])

export const FOUR: DesignedTemplate[] = [
  designed({ id: 'gallery-wall', name: 'Gallery wall', tags: ['editorial', 'minimal'], slots: 8, slides: 4 }, (g) => ({
    background: solid(PAPER),
    slots: [
      g.slot(0.1, 0.14, 0.42, 0.4, keyline(PAPER)),
      g.slot(0.1, 0.58, 0.42, 0.28, keyline(PAPER)),
      g.slot(0.58, 0.22, 0.84, 0.56, keyline(PAPER)),
      g.slot(1.5, 0.12, 0.4, 0.34, keyline(PAPER)),
      g.slot(1.5, 0.5, 0.4, 0.38, keyline(PAPER)),
      g.slot(2.06, 0.14, 0.5, 0.72, keyline(PAPER)),
      g.slot(2.64, 0.2, 0.66, 0.6, keyline(PAPER)),
      g.slot(3.38, 0.14, 0.52, 0.72, keyline(PAPER)),
    ],
  })),

  designed({ id: 'tape-diary', name: 'Tape diary', tags: ['scrapbook'], slots: 9, slides: 4 }, (g) => ({
    background: pattern('grain', 1, 32),
    slots: [
      g.slot(0.08, 0.08, 0.4, 0.42, POLAROID, -5),
      g.slot(0.54, 0.14, 0.38, 0.4, POLAROID, 4),
      g.slot(0.2, 0.56, 0.4, 0.38, POLAROID, 3),
      g.slot(0.72, 0.58, 0.56, 0.36, POLAROID, -2),
      g.slot(1.12, 0.1, 0.38, 0.4, POLAROID, -4),
      g.slot(1.56, 0.12, 0.36, 0.4, POLAROID, 5),
      g.slot(1.4, 0.58, 0.48, 0.36, POLAROID, 3),
      g.slot(2.1, 0.1, 0.8, 0.5, POLAROID, -2),
      g.slot(3.1, 0.2, 0.8, 0.6, POLAROID, 3),
    ],
    decorations: [
      g.tape(0.28, 0.08, -6),
      g.tape(1.31, 0.1, 5),
      g.tape(2.5, 0.1, -3),
      g.tape(3.5, 0.2, 4),
      g.text('handwritten', 'dear diary,', 2.1, 0.66, 0.8, { fontSize: 90, color: INK }),
      g.text('handwritten', 'summer, mostly', 2.1, 0.78, 0.8, { fontSize: 54, color: '#6b5d4a' }),
    ],
  })),

  designed({ id: 'torn-journal', name: 'Torn journal', tags: ['scrapbook', 'editorial'], slots: 8, slides: 4 }, (g) => ({
    background: solid('#f4efe6'),
    slots: [
      ...[0.06, 1.06, 2.06, 3.06].map((x, i) => g.slot(x, 0.06, 0.88, 0.42, torn(11 + i * 7))),
      g.slot(0.5, 0.54, 1, 0.4, torn(61)),
      g.slot(1.56, 0.54, 0.9, 0.4, torn(67)),
      g.slot(2.52, 0.54, 0.98, 0.4, torn(73)),
      g.slot(3.56, 0.54, 0.38, 0.4, torn(79)),
    ],
    decorations: [
      g.shape('torn-strip', 0, 0.48, 4, 0.06, '#e9dfcd', -0.4),
      g.text('handwritten', 'notes', 0.06, 0.64, 0.4, { fontSize: 80, color: INK }),
    ],
  })),

  designed({ id: 'slow-mornings', name: 'Slow mornings', tags: ['minimal'], slots: 8, slides: 4 }, (g) => ({
    background: linear(180, '#f7efe6', '#efe2d3'),
    slots: Array.from({ length: 8 }, (_, i) => g.slot(0.06 + i * 0.5, i % 2 ? 0.3 : 0.12, 0.38, 0.56, ARCH)),
    decorations: [g.text('caption', 'slow mornings', 1.5, 0.9, 1, { fontFamily: 'Playfair Display', fontSize: 40, color: '#6b5444', letterSpacing: 4 })],
  })),

  designed({ id: 'weekend-issue', name: 'Weekend issue', tags: ['editorial'], slots: 9, slides: 4 }, (g) => ({
    background: solid(ISSUE),
    slots: [
      g.slot(0.06, 0.18, 0.88, 0.62, keyline(ISSUE)),
      g.slot(1.06, 0.06, 0.42, 0.42, keyline(ISSUE)),
      g.slot(1.52, 0.06, 0.42, 0.42, keyline(ISSUE)),
      g.slot(1.06, 0.52, 0.42, 0.42, keyline(ISSUE)),
      g.slot(1.52, 0.52, 0.42, 0.42, keyline(ISSUE)),
      g.slot(2.06, 0.06, 0.38, 0.56, keyline(ISSUE)),
      g.slot(2.5, 0.06, 1, 0.56, keyline(ISSUE)),
      g.slot(3.56, 0.06, 0.38, 0.56, keyline(ISSUE)),
      g.slot(2.06, 0.66, 0.88, 0.28, keyline(ISSUE)),
    ],
    decorations: [
      g.text('caption', 'The weekend', 0.06, 0.05, 0.88, { fontFamily: 'Playfair Display', fontSize: 110, color: '#1d1b18' }),
      g.text('caption', 'issue no. 12', 0.06, 0.85, 0.88, { fontFamily: 'Playfair Display', italic: true, fontSize: 40, color: '#5b5750' }),
      g.text('caption', 'read more →', 3.06, 0.74, 0.88, { fontSize: 40, align: 'right', color: '#1d1b18' }),
    ],
  })),

  designed({ id: 'alpine', name: 'Alpine', tags: ['travel'], slots: 10, slides: 4 }, (g) => ({
    background: pattern('radial', 2, 12),
    slots: [
      g.slot(0.06, 0.06, 1.88, 0.5, round(12)),
      g.slot(0.06, 0.6, 0.6, 0.34, round(12)),
      g.slot(0.72, 0.6, 0.56, 0.34, round(12)),
      g.slot(1.34, 0.6, 0.6, 0.34, round(12)),
      g.slot(2.06, 0.06, 0.58, 0.42, round(12)),
      g.slot(2.7, 0.06, 0.6, 0.42, round(12)),
      g.slot(3.36, 0.06, 0.58, 0.42, round(12)),
      g.slot(2.06, 0.52, 0.88, 0.42, round(12)),
      g.slot(3.06, 0.52, 0.42, 0.42, round(12)),
      g.slot(3.52, 0.52, 0.42, 0.42, round(12)),
    ],
    decorations: [g.text('headline', 'The Alps', 0.5, 0.2, 1, { fontSize: 140 }), g.sticker('mountain', 2.78, 0.6, 0.14)],
  })),

  designed({ id: 'road-trip', name: 'Road trip', tags: ['travel', 'bold'], slots: 5, slides: 4 }, (g) => ({
    background: solid('#ffffff'),
    slots: [
      g.slot(0, 0, 4, 1),
      g.slot(0.16, 0.56, 0.34, 0.32, PRINT, -4),
      g.slot(1.2, 0.58, 0.34, 0.3, PRINT, 3),
      g.slot(2.5, 0.56, 0.34, 0.32, PRINT, -3),
      g.slot(3.5, 0.1, 0.34, 0.32, PRINT, 4),
    ],
    decorations: [g.text('date', 'ROAD TRIP', 0.2, 0.08, 1.6, { fontSize: 150 })],
  })),

  designed({ id: 'checker', name: 'Checker', tags: ['bold'], slots: 10, slides: 4 }, (g) => {
    const cells = Array.from({ length: 16 }, (_, i) => [i % 8, Math.floor(i / 8)] as const)
    return {
      background: solid('#ffffff'),
      slots: cells.filter(([c, r]) => !CHECKER_GAPS.has(`${c},${r}`)).map(([c, r]) => g.slot(c * 0.5, r * 0.5, 0.5, 0.5)),
      decorations: [
        ...[...CHECKER_GAPS].map(([key, fill]) => {
          const [c, r] = key.split(',').map(Number)
          return g.shape('rect', c * 0.5, r * 0.5, 0.5, 0.5, fill)
        }),
        g.text('date', "'26", 1, 0.18, 0.5, { fontSize: 120 }),
        g.text('date', 'GO', 2.5, 0.18, 0.5, { fontSize: 120 }),
      ],
    }
  }),
]

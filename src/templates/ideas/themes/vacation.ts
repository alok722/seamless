import { readingOrder } from '../../../model/geometry'
import { designed, gradient, keyline, round, sky, SOFT_SHADOW, texture, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (photos: string[], d: DesignedTemplate): Idea => {
  const slots = d.build(d.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i }))
  return {
    occasion: 'vacation',
    ...d,
    samples: readingOrder(slots).map((s) => photos[s.i]),
  }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)

const coastlineNotes = idea(
  ['vacation/947.jpg', 'vacation/640.jpg', 'vacation/606.jpg', 'vacation/397.jpg', 'vacation/77.jpg'],
  designed(
    {
      id: 'vacation-coastline-notes',
      name: 'Coastline notes',
      tags: ['vacation', 'editorial'],
      slots: 5,
      slides: 4,
    },
    (g) => {
      const fade = { filter: 'fade' as const, shadow: SOFT_SHADOW }
      return {
        background: sky('kloofendal_48d_partly_cloudy_puresky', 0, 0),
        underlay: [g.shape('rect', 0, 0.6, 4, 0.4, '#FAF7F2'), g.shape('rect', 0, 0.598, 4, 0.004, '#2F5D7C')],
        slots: [
          g.slot(0.1, 0.1, 0.4, 0.34, { frame: 'print', borderColor: '#FAF7F2', ...fade }, -3),
          g.slot(0.86, 0.2, 0.5, 0.68, { ...keyline('#FAF7F2'), ...fade }),
          g.slot(1.55, 0.08, 1.15, 0.42, {
            frame: 'matte',
            borderColor: '#FAF7F2',
            ...fade,
          }),
          g.slot(2.72, 0.56, 0.5, 0.36, {
            frame: 'line',
            borderColor: '#2F5D7C',
            ...fade,
          }),
          g.slot(3.4, 0.1, 0.46, 0.44, { mask: { kind: 'arch' }, ...fade }),
        ],
        decorations: [
          g.text('caption', 'LOG 01 · SLOW SEASON', 0.08, 0.625, 0.6, {
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 5,
            color: '#2F5D7C',
            align: 'left',
          }),
          g.text('headline', 'Somewhere\nwith a sea view', 0.08, 0.66, 0.76, {
            fontFamily: 'DM Serif Display',
            fontSize: 112,
            color: '#2F5D7C',
            align: 'left',
            uppercase: false,
            lineHeight: 1.04,
            shadow: null,
          }),
          g.text('caption', '37.0°N · 25.4°E', 0.08, 0.855, 0.5, {
            fontSize: 26,
            letterSpacing: 6,
            color: '#1B1B1B',
            align: 'left',
          }),
          g.text('caption', 'swipe →', 0.62, 0.925, 0.2, {
            fontSize: 26,
            fontWeight: 700,
            color: '#FAF7F2',
            pill: { color: '#2F5D7C', padding: 14 },
          }),
          g.text('handwritten', 'mornings were\nfor swimming', 1.44, 0.63, 0.52, {
            fontFamily: 'Dancing Script',
            fontSize: 66,
            color: '#2F5D7C',
            align: 'left',
            lineHeight: 1.1,
          }),
          g.shape('line', 1.46, 0.82, 0.3, 0.01, 'none', 0, {
            stroke: { color: '#E9B44C', width: 4 },
          }),
          g.text('caption', 'afternoons for doing\nnothing, beautifully', 2.08, 0.66, 0.6, { fontSize: 34, color: '#1B1B1B', align: 'left', lineHeight: 1.35 }),
          g.text('caption', 'FIG. 03', 2.08, 0.625, 0.3, {
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 6,
            color: '#2F5D7C',
            align: 'left',
          }),
          g.text('handwritten', 'until next tide', 3.3, 0.64, 0.64, {
            fontFamily: 'Dancing Script',
            fontSize: 84,
            color: '#2F5D7C',
          }),
          g.shape('line', 3.42, 0.76, 0.4, 0.01, 'none', 0, {
            stroke: { color: '#2F5D7C', width: 2 },
          }),
          g.text('caption', 'JUNE 2026 · MILOS', 3.3, 0.785, 0.64, {
            fontSize: 24,
            letterSpacing: 7,
            color: '#1B1B1B',
          }),
          g.sticker('fl-1f41a', 3.74, 0.86, 0.1, 12),
          g.sticker('ph-compass', 0.56, 0.84, 0.08, -10, '#E9B44C'),
          g.sticker('squiggle', 2.3, 0.86, 0.14, 0, '#2F5D7C'),
          g.sticker('sparkle', 1.86, 0.54, 0.05, 0, '#E9B44C'),
        ],
      }
    },
  ),
)

const postcardPile = idea(
  ['vacation/640.jpg', 'summer/824.jpg', 'vacation/645.jpg', 'vacation/449.jpg', 'vacation/215.jpg', 'vacation/77.jpg', 'vacation/947.jpg', 'vacation/606.jpg', 'summer/372.jpg', 'vacation/100.jpg'],
  designed(
    {
      id: 'vacation-postcard-pile',
      name: 'Postcard pile',
      tags: ['vacation', 'scrapbook'],
      slots: 10,
      slides: 5,
    },
    (g) => {
      const v = { filter: 'vintage' as const }
      const cocoa = '#3A2E2A'
      return {
        background: texture('kraft', ['#F2E2C4', '#E8D3AC', '#B89A6A'], 11),
        underlay: [rotate(g.shape('paper', 0.06, 0.05, 0.88, 0.31, '#00A6A6'), -2), rotate(g.shape('paper', 3.8, 0.08, 1.08, 0.34, '#FFE066'), 3)],
        slots: [
          g.slot(
            0.14,
            0.42,
            0.62,
            0.46,
            {
              frame: 'polaroid',
              borderColor: '#FFFDF6',
              shadow: SOFT_SHADOW,
              ...v,
            },
            4,
          ),
          g.slot(0.9, 0.62, 0.26, 0.17, { frame: 'stamp', borderColor: '#FFFDF6', ...v }, -8),
          g.slot(
            1.08,
            0.1,
            0.32,
            0.34,
            {
              frame: 'instant',
              borderColor: '#FFFDF6',
              shadow: SOFT_SHADOW,
              ...v,
            },
            -8,
          ),
          g.slot(1.36, 0.06, 0.32, 0.34, {
            frame: 'instant',
            borderColor: '#FFFDF6',
            shadow: SOFT_SHADOW,
            ...v,
          }),
          g.slot(
            1.62,
            0.1,
            0.32,
            0.34,
            {
              frame: 'instant',
              borderColor: '#FFFDF6',
              shadow: SOFT_SHADOW,
              ...v,
            },
            7,
          ),
          g.slot(2.08, 0.08, 0.82, 0.3, { frame: 'negative', ...v }),
          g.slot(2.3, 0.46, 0.42, 0.4, {
            mask: { kind: 'blob', seed: 5 },
            shadow: SOFT_SHADOW,
            ...v,
          }),
          g.slot(
            2.82,
            0.44,
            0.56,
            0.46,
            {
              frame: 'polaroid',
              borderColor: '#FFFDF6',
              shadow: SOFT_SHADOW,
              ...v,
            },
            -5,
          ),
          g.slot(3.48, 0.56, 0.44, 0.34, { frame: 'corners', borderColor: cocoa, ...v }, 3),
          g.slot(
            4.2,
            0.5,
            0.56,
            0.38,
            {
              frame: 'print',
              borderColor: '#FFFDF6',
              shadow: SOFT_SHADOW,
              ...v,
            },
            -4,
          ),
        ],
        decorations: [
          rotate(
            g.text('headline', 'Beach\nDiaries', 0.1, 0.075, 0.8, {
              fontFamily: 'Abril Fatface',
              fontSize: 150,
              color: '#FFE066',
              uppercase: false,
              lineHeight: 0.98,
              shadow: { color: cocoa, blur: 0, offsetX: 6, offsetY: 6 },
            }),
            -2,
          ),
          g.tape(0.22, 0.43, -24),
          g.tape(0.7, 0.86, -18),
          g.sticker('scraps-envelope', 0.78, 0.68, 0.38, -8),
          g.sticker('arrow-curve', 0.6, 0.9, 0.12, -10, cocoa),
          g.text('handwritten', 'low tide, high spirits', 1.06, 0.52, 0.9, {
            fontSize: 84,
            color: cocoa,
          }),
          rotate(g.shape('torn-strip', 1.72, 0.68, 0.7, 0.09, '#FF5E5B'), 5),
          rotate(
            g.text('caption', 'DAY 03', 1.8, 0.698, 0.54, {
              fontFamily: 'Space Mono',
              fontSize: 34,
              fontWeight: 700,
              color: '#FFFDF6',
              letterSpacing: 8,
            }),
            5,
          ),
          g.sticker('washi-gingham-red', 3.0, 0.4, 0.26, -6),
          g.sticker('fl-1f349', 2.1, 0.86, 0.12, -12),
          g.sticker('fl-1fa74', 1.24, 0.8, 0.16, -14),
          g.sticker('fl-1f41a', 1.5, 0.86, 0.1, 10),
          rotate(g.shape('paper', 3.44, 0.05, 0.3, 0.42, '#FFFDF6'), 5),
          rotate(
            g.text('caption', 'BEACH BAR #07\n- - - - - - -\n2x coconut\n1x sunburn\n3x naps\n- - - - - - -\nTOTAL:\nworth it', 3.46, 0.08, 0.26, {
              fontFamily: 'Space Mono',
              fontSize: 23,
              fontWeight: 700,
              color: cocoa,
              lineHeight: 1.45,
            }),
            5,
          ),
          g.tape(3.6, 0.06, -6),
          g.sticker('plane', 2.66, 0.36, 0.12, 14),
          rotate(
            g.text('headline', 'Back to reality\non 14.08', 3.88, 0.13, 0.94, {
              fontFamily: 'Abril Fatface',
              fontSize: 92,
              color: cocoa,
              uppercase: false,
              lineHeight: 1.1,
              shadow: null,
            }),
            3,
          ),
          g.tape(4.0, 0.1, -12),
          g.tape(4.78, 0.5, 30),
          g.sticker('labels-rosette', 4.7, 0.76, 0.22, 10),
          g.text('handwritten', 'best trip. ever.', 4.12, 0.885, 0.56, {
            fontSize: 66,
            color: cocoa,
            align: 'left',
          }),
        ],
      }
    },
  ),
)

const boardingPass = idea(
  ['vacation/947.jpg', 'vacation/645.jpg', 'vacation/364.jpg', 'vacation/397.jpg', 'vacation/640.jpg', 'vacation/215.jpg', 'vacation/77.jpg'],
  designed(
    {
      id: 'vacation-boarding-pass',
      name: 'Boarding pass',
      tags: ['vacation', 'ticket'],
      slots: 7,
      slides: 4,
    },
    (g) => {
      const navy = '#0B1F4B'
      const orange = '#FF6B1A'
      const paper = '#FFFDF7'
      const cool = { filter: 'cool' as const }
      const mono = {
        fontFamily: 'Space Mono',
        fontWeight: 700 as const,
        color: navy,
        align: 'left' as const,
      }
      const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2]
      let bx = 1.4
      const barcode = bars.map((b, i) => {
        const r = g.shape('rect', bx, 0.8, b * 0.004, 0.07, i % 2 ? paper : navy)
        bx += b * 0.004
        return r
      })
      const perf = Array.from({ length: 11 }, (_, i) => circle(g, 1.335, 0.56 + i * 0.03, 0.012, '#BFE0FF'))
      return {
        background: gradient(90, [0, '#7CC4FF'], [1, '#DDF0FF']),
        underlay: [
          g.shape('rect', 0.08, 0.53, 1.6, 0.38, paper, 0, {
            cornerRadius: 36,
          }),
          g.shape('rect', 1.34, 0.53, 0.34, 0.38, orange, 0, {
            cornerRadius: 36,
          }),
          g.shape('rect', 1.34, 0.53, 0.1, 0.38, orange),
          ...perf,
          g.shape('rect', 0.08, 0.53, 1.26, 0.035, navy, 0, {
            cornerRadius: 0,
          }),
          g.shape('rect', 3.12, 0.06, 0.8, 0.5, paper, 0, { cornerRadius: 36 }),
        ],
        slots: [
          g.slot(0.13, 0.6, 0.46, 0.26, round(18, cool)),
          g.slot(
            1.1,
            0.07,
            0.44,
            0.36,
            round(160, {
              borderColor: paper,
              frame: 'keyline',
              shadow: SOFT_SHADOW,
              ...cool,
            }),
          ),
          g.slot(1.74, 0.07, 0.76, 0.34, { frame: 'card', borderColor: paper, shadow: SOFT_SHADOW, ...cool }, 2),
          g.slot(
            2.6,
            0.1,
            0.32,
            0.28,
            {
              frame: 'print',
              borderColor: paper,
              shadow: SOFT_SHADOW,
              ...cool,
            },
            4,
          ),
          g.slot(2.62, 0.56, 0.66, 0.36, { frame: 'card', borderColor: paper, shadow: SOFT_SHADOW, ...cool }, -2),
          g.slot(3.18, 0.1, 0.68, 0.3, round(18, cool)),
          g.slot(3.56, 0.7, 0.32, 0.22, { frame: 'stamp', borderColor: paper, ...cool }, 6),
        ],
        decorations: [
          g.text('caption', 'BOARDING PASS · ECONOMY OF JOY', 0.1, 0.533, 1.2, {
            ...mono,
            fontSize: 22,
            color: paper,
            letterSpacing: 4,
          }),
          g.text('date', 'NOW\nBOARDING', 0.08, 0.05, 0.86, {
            fontSize: 236,
            color: navy,
            align: 'left',
            letterSpacing: 2,
            lineHeight: 0.9,
          }),
          g.text('caption', 'FLIGHT SA-0726 · GATE 12 · 06:40', 0.09, 0.41, 0.86, { ...mono, fontSize: 26, letterSpacing: 2 }),
          g.text('caption', 'FROM\nLIS', 0.64, 0.6, 0.3, {
            ...mono,
            fontSize: 24,
            lineHeight: 1.6,
          }),
          g.text('caption', 'TO\nPARADISE', 0.64, 0.73, 0.3, {
            ...mono,
            fontSize: 24,
            lineHeight: 1.6,
          }),
          g.text('caption', 'SEAT\n1A', 1.06, 0.6, 0.24, {
            ...mono,
            fontSize: 24,
            lineHeight: 1.6,
          }),
          g.text('caption', 'BAGS\n1 TOO MANY', 1.06, 0.73, 0.26, {
            ...mono,
            fontSize: 22,
            lineHeight: 1.7,
          }),
          g.text('date', '1A', 1.38, 0.6, 0.28, {
            fontSize: 150,
            color: navy,
            letterSpacing: 2,
          }),
          ...barcode,
          g.text('caption', 'SWIPE TO BOARD →', 0.5, 0.93, 0.44, {
            ...mono,
            fontSize: 24,
            color: navy,
            align: 'center',
            pill: { color: orange, padding: 12 },
          }),
          g.text('handwritten', 'window seat,\nobviously', 1.08, 0.425, 0.5, {
            fontFamily: 'Permanent Marker',
            fontSize: 40,
            color: '#C2410C',
            align: 'left',
            lineHeight: 1.05,
          }),
          g.sticker('scribbles-dashed-arrow', 1.6, 0.38, 0.22, -10, navy),
          g.sticker('ph-airplane-tilt', 1.72, 0.45, 0.1, 10, orange),
          g.text('caption', 'LIS → ??? · 9H 40M · NO RETURN DATE', 2.06, 0.46, 0.86, { ...mono, fontSize: 20, letterSpacing: 1 }),
          g.sticker('labels-luggage-tag', 2.06, 0.54, 0.38, -10),
          rotate(
            g.text('caption', 'FRAGILE:\nMY TAN', 2.14, 0.69, 0.22, {
              ...mono,
              fontSize: 26,
              align: 'center',
              lineHeight: 1.3,
            }),
            -10,
          ),
          g.text('date', 'ARRIVED.', 3.12, 0.42, 0.8, {
            fontSize: 150,
            color: navy,
            letterSpacing: 2,
          }),
          g.text('handwritten', "& didn't want to leave", 3.32, 0.59, 0.62, {
            fontFamily: 'Permanent Marker',
            fontSize: 42,
            color: '#C2410C',
            align: 'left',
          }),
          g.sticker('fl-1f9f3', 3.34, 0.74, 0.16, -8),
        ],
      }
    },
  ),
)

const afterSunset = idea(
  ['vacation/645.jpg', 'summer/900.jpg', 'summer/643.jpg', 'friends/390.jpg', 'summer/845.jpg'],
  designed(
    {
      id: 'vacation-after-sunset',
      name: 'After sunset',
      tags: ['vacation', 'neon'],
      slots: 5,
      slides: 3,
    },
    (g) => {
      const pink = '#FF3CAC'
      const cyan = '#2DE2E6'
      const yellow = '#FFD319'
      const night = '#14052E'
      const warm = { filter: 'warm' as const }
      const glow = (c: string) => ({
        color: c,
        blur: 28,
        offsetX: 0,
        offsetY: 0,
      })
      return {
        background: gradient(90, [0, night], [0.55, '#3A0B5E'], [1, '#8A1F72']),
        underlay: [
          g.shape('ellipse', 0.1, 0.45, 0.64, 0.512, 'none', 0, {
            stroke: { color: pink, width: 6 },
          }),
          g.shape('rect', 0, 0.965, 3, 0.006, cyan),
        ],
        slots: [
          g.square(0.14, 0.48, 0.56, { mask: { kind: 'ellipse' }, ...warm }),
          g.slot(0.8, 0.08, 0.54, 0.52, { ...keyline(cyan), cornerRadius: 24, ...warm }, -3),
          g.slot(1.1, 0.66, 0.6, 0.26, { ...keyline(yellow), cornerRadius: 24, ...warm }, 2),
          g.slot(1.78, 0.46, 0.52, 0.44, { ...keyline(pink), cornerRadius: 24, ...warm }, 4),
          g.slot(2.36, 0.08, 0.54, 0.34, { ...keyline(cyan), cornerRadius: 24, ...warm }, -2),
        ],
        decorations: [
          g.text('caption', 'GOLDEN HOUR CLUB · EST. 7:42PM', 0.08, 0.055, 0.7, {
            fontFamily: 'Space Mono',
            fontSize: 24,
            fontWeight: 700,
            color: yellow,
            align: 'left',
            letterSpacing: 2,
          }),
          g.text('handwritten', 'after\nsunset', 0.06, 0.08, 0.86, {
            fontFamily: 'Pacifico',
            fontSize: 172,
            color: '#FFE3F3',
            align: 'left',
            lineHeight: 1.06,
            stroke: { color: pink, width: 3 },
            shadow: glow(pink),
          }),
          g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, {
            fontFamily: 'Space Mono',
            fontSize: 26,
            fontWeight: 700,
            color: night,
            pill: { color: cyan, padding: 14 },
          }),
          g.text('date', 'THE SKY\nDID THAT.', 1.4, 0.08, 0.56, {
            fontSize: 128,
            color: yellow,
            align: 'left',
            lineHeight: 0.95,
            shadow: glow('rgba(255,211,25,0.55)'),
          }),
          g.text('caption', 'no filter. we checked.', 1.42, 0.32, 0.56, {
            fontFamily: 'Montserrat',
            fontSize: 34,
            fontWeight: 700,
            color: cyan,
            align: 'left',
          }),
          g.text('handwritten', 'see you at\ngolden hour', 2.34, 0.5, 0.62, {
            fontFamily: 'Pacifico',
            fontSize: 84,
            color: '#E9FFFF',
            align: 'left',
            lineHeight: 1.2,
            stroke: { color: cyan, width: 2 },
            shadow: glow(cyan),
          }),
          g.text('caption', 'TULUM · 08.26', 2.36, 0.79, 0.5, {
            fontFamily: 'Space Mono',
            fontSize: 26,
            fontWeight: 700,
            color: yellow,
            align: 'left',
            letterSpacing: 4,
          }),
          g.sticker('retro-sunset', 2.68, 0.8, 0.22, 6),
          g.sticker('twinkle', 0.78, 0.04, 0.07, 0, yellow),
          g.sticker('twinkle', 1.86, 0.4, 0.06, 0, cyan),
          g.sticker('twinkle', 2.9, 0.46, 0.05, 0, pink),
          g.sticker('fl-1f379', 0.62, 0.42, 0.13, 12),
          g.sticker('ph-moon-stars', 2.82, 0.04, 0.1, 8, '#FFE3F3'),
        ],
      }
    },
  ),
)

const costaDelSol = idea(
  ['vacation/397.jpg', 'vacation/77.jpg', 'summer/824.jpg', 'vacation/947.jpg', 'vacation/449.jpg', 'summer/64.jpg', 'summer/372.jpg', 'summer/517.jpg', 'summer/643.jpg', 'vacation/100.jpg'],
  designed(
    {
      id: 'vacation-costa-del-sol',
      name: 'Costa del Sol',
      tags: ['vacation', 'retro'],
      slots: 10,
      slides: 6,
    },
    (g) => {
      const cream = '#FFF1DC'
      const mustard = '#F2A93B'
      const orange = '#E4572E'
      const rust = '#9C3D1C'
      const brown = '#3B2314'
      const tv = (extra = {}) => ({
        cornerRadius: 56,
        frame: 'keyline' as const,
        borderColor: cream,
        shadow: { color: 'rgba(59,35,20,0.35)', blur: 0, offsetY: 10 },
        filter: 'film' as const,
        ...extra,
      })
      const label = {
        fontFamily: 'Montserrat',
        fontWeight: 700 as const,
        letterSpacing: 6,
        align: 'left' as const,
      }
      return {
        background: gradient(90, [0, cream], [0.66, cream], [0.66, mustard], [0.73, mustard], [0.73, orange], [0.8, orange], [0.8, rust], [0.87, rust], [0.87, brown], [1, brown]),
        underlay: [circle(g, 0.62, 0.05, 0.5, mustard), circle(g, 4.78, 0.05, 0.64, mustard)],
        slots: [
          g.slot(0.1, 0.46, 0.66, 0.38, tv(), -2),
          g.slot(1.12, 0.1, 0.5, 0.44, tv(), -3),
          g.slot(1.72, 0.5, 0.6, 0.4, tv(), 3),
          g.slot(2.1, 0.08, 0.4, 0.32, tv(), 4),
          g.slot(2.7, 0.08, 0.62, 0.34, tv(), -2),
          g.square(3.42, 0.25, 0.34, {
            mask: { kind: 'ellipse' },
            filter: 'film' as const,
          }),
          g.slot(3.78, 0.52, 0.56, 0.38, tv(), 3),
          g.slot(4.36, 0.08, 0.38, 0.34, tv(), -3),
          g.slot(4.46, 0.56, 0.3, 0.28, tv({ cornerRadius: 40 }), -5),
          g.slot(5.52, 0.1, 0.4, 0.28, tv(), 4),
        ],
        decorations: [
          g.text('headline', 'Costa\nDel Sol', 0.08, 0.07, 0.86, {
            fontFamily: 'Abril Fatface',
            fontSize: 188,
            color: brown,
            align: 'left',
            uppercase: false,
            lineHeight: 0.98,
            shadow: { color: mustard, blur: 0, offsetX: 7, offsetY: 7 },
          }),
          g.text('caption', 'SUMMER HOLIDAY · AUG 2026', 0.1, 0.375, 0.8, {
            ...label,
            fontSize: 26,
            color: rust,
          }),
          g.text('caption', 'SWIPE ›', 0.74, 0.895, 0.22, {
            ...label,
            fontSize: 24,
            letterSpacing: 4,
            align: 'center',
            color: cream,
            pill: { color: orange, padding: 14 },
          }),
          g.text('handwritten', 'postcards from\nthe good life', 1.08, 0.57, 0.62, {
            fontFamily: 'Pacifico',
            fontSize: 50,
            color: orange,
            align: 'left',
            lineHeight: 1.25,
          }),
          g.text('headline', '100%\nSUNSHINE', 2.38, 0.45, 0.86, {
            fontFamily: 'Abril Fatface',
            fontSize: 104,
            color: orange,
            align: 'left',
            lineHeight: 0.98,
            shadow: { color: brown, blur: 0, offsetX: 5, offsetY: 5 },
          }),
          g.text('handwritten', 'slow mornings,\nlate dinners', 3.36, 0.07, 0.62, {
            fontFamily: 'Pacifico',
            fontSize: 50,
            color: rust,
            align: 'left',
            lineHeight: 1.25,
          }),
          g.text('caption', 'NO ALARMS · NO EMAILS', 4.06, 0.47, 0.8, {
            ...label,
            fontSize: 22,
            color: rust,
          }),
          g.text('headline', 'Ciao for\nnow.', 5.06, 0.4, 0.9, {
            fontFamily: 'Abril Fatface',
            fontSize: 168,
            color: brown,
            align: 'left',
            uppercase: false,
            lineHeight: 0.98,
            shadow: { color: cream, blur: 0, offsetX: 6, offsetY: 6 },
          }),
          g.text('caption', 'SAME BEACH, NEXT YEAR', 5.08, 0.675, 0.84, {
            ...label,
            fontSize: 24,
            color: brown,
          }),
          g.sticker('retro-flower-power', 0.74, 0.62, 0.18, -10),
          g.sticker('retro-daisy', 1.6, 0.82, 0.14, 12),
          g.sticker('retro-smiley', 2.66, 0.66, 0.16, -8),
          g.sticker('fl-1f34a', 3.3, 0.74, 0.14, 10),
          g.sticker('retro-sunburst', 4.7, 0.78, 0.16, 0, cream),
          g.sticker('fl-1f379', 5.8, 0.38, 0.14, -8),
          g.sticker('retro-flower-stack', 5.7, 0.82, 0.18, 6),
        ],
      }
    },
  ),
)

const islandMode = idea(
  ['vacation/449.jpg', 'vacation/215.jpg', 'vacation/645.jpg', 'food/493.jpg', 'vacation/640.jpg', 'vacation/77.jpg'],
  designed(
    {
      id: 'vacation-island-mode',
      name: 'Island mode',
      tags: ['vacation', 'y2k'],
      slots: 6,
      slides: 4,
    },
    (g) => {
      const ink = '#1B1446'
      const pink = '#FF5FD2'
      const ice = '#9EE7FF'
      const chrome = '#F4F6FF'
      const v = { filter: 'vivid' as const }
      const TB = 0.045
      const win = (x: number, y: number, w: number, h: number, title: string, bar = pink) => [
        g.shape('rect', x + 0.012, y + 0.012, w, h, ink, 0, {
          cornerRadius: 14,
        }),
        g.shape('rect', x, y, w, h, chrome, 0, {
          cornerRadius: 14,
          stroke: { color: ink, width: 4 },
        }),
        g.shape('rect', x, y, w, TB, bar, 0, {
          cornerRadius: 14,
          stroke: { color: ink, width: 4 },
        }),
        g.text('caption', title, x + 0.03, y + 0.009, w - 0.2, {
          fontFamily: 'Space Mono',
          fontSize: 22,
          fontWeight: 700,
          color: ink,
          align: 'left',
        }),
        circle(g, x + w - 0.13, y + 0.012, 0.022, chrome),
        circle(g, x + w - 0.095, y + 0.012, 0.022, chrome),
        circle(g, x + w - 0.06, y + 0.012, 0.022, ink),
      ]
      const inside = (x: number, y: number, w: number, h: number, rot = 0) => g.slot(x + 0.02, y + TB + 0.012, w - 0.04, h - TB - 0.026, round(8, v), rot)
      const chromeText = {
        fontFamily: 'Anton',
        color: chrome,
        align: 'left' as const,
        stroke: { color: ink, width: 6 },
        shadow: { color: pink, blur: 0, offsetX: 7, offsetY: 7 },
      }
      const W = [
        [0.08, 0.6, 0.58, 0.34, 'tan_lines.jpg'],
        [0.74, 0.08, 0.74, 0.44, 'beach_day_01.jpg'],
        [1.72, 0.5, 0.7, 0.42, 'no_wifi_ok.png'],
        [2.16, 0.07, 0.42, 0.33, 'snack_log.jpg'],
        [2.72, 0.16, 0.6, 0.4, 'swim_4.jpg'],
        [3.4, 0.6, 0.5, 0.32, 'last_day.jpg'],
      ] as const
      return {
        background: texture('mesh', ['#C9B6FF', ice, '#FFB8E6', '#B8FFE4'], 4),
        underlay: [
          ...W.flatMap(([x, y, w, h, t], i) => win(x, y, w, h, t, i % 2 ? ice : pink)),
          ...win(0.08, 0.41, 0.6, 0.15, 'loading_tan.exe', '#B8FFE4'),
          g.shape('rect', 0.12, 0.49, 0.52, 0.035, chrome, 0, {
            cornerRadius: 6,
            stroke: { color: ink, width: 3 },
          }),
          g.shape('rect', 0.125, 0.494, 0.45, 0.027, pink, 0, {
            cornerRadius: 4,
          }),
          ...win(1.08, 0.6, 0.56, 0.24, 'system alert', '#FFE45E'),
        ],
        slots: W.map(([x, y, w, h], i) => inside(x, y, w, h, i === 3 ? 0 : 0)),
        decorations: [
          g.text('headline', 'ISLAND\nMODE', 0.07, 0.06, 0.86, {
            ...chromeText,
            fontSize: 196,
            lineHeight: 0.98,
          }),
          g.text('caption', '87%', 0.6, 0.493, 0.12, {
            fontFamily: 'Space Mono',
            fontSize: 20,
            fontWeight: 700,
            color: ink,
            align: 'left',
          }),
          g.text('caption', 'NEXT ›', 0.72, 0.89, 0.2, {
            fontFamily: 'Space Mono',
            fontSize: 26,
            fontWeight: 700,
            color: chrome,
            pill: { color: ink, padding: 14 },
          }),
          g.text('caption', 'Are you sure you\nwant to go home?', 1.12, 0.665, 0.48, {
            fontFamily: 'Space Mono',
            fontSize: 25,
            fontWeight: 700,
            color: ink,
            align: 'left',
            lineHeight: 1.3,
          }),
          g.text('caption', 'NO', 1.13, 0.765, 0.2, {
            fontFamily: 'Space Mono',
            fontSize: 22,
            fontWeight: 700,
            color: chrome,
            pill: { color: ink, padding: 10 },
          }),
          g.text('caption', 'ALSO NO', 1.36, 0.765, 0.24, {
            fontFamily: 'Space Mono',
            fontSize: 22,
            fontWeight: 700,
            color: chrome,
            pill: { color: pink, padding: 10 },
          }),
          g.text('headline', 'BRB, IN\nTHE OCEAN', 2.5, 0.62, 0.84, {
            ...chromeText,
            fontSize: 116,
            lineHeight: 1.0,
            shadow: { color: ice, blur: 0, offsetX: 6, offsetY: 6 },
          }),
          g.text('headline', 'SHUT\nDOWN?', 3.36, 0.07, 0.6, {
            ...chromeText,
            fontSize: 168,
            lineHeight: 0.98,
          }),
          g.text('handwritten', 'never.', 3.42, 0.37, 0.5, {
            fontFamily: 'Permanent Marker',
            fontSize: 88,
            color: ink,
            align: 'left',
          }),
          g.text('caption', 'C:/TRIPS/BALI_2026', 3.42, 0.53, 0.5, {
            fontFamily: 'Space Mono',
            fontSize: 22,
            fontWeight: 700,
            color: ink,
            align: 'left',
          }),
          g.sticker('retro-chrome-sparkle', 0.62, 0.02, 0.16, 10),
          g.sticker('retro-y2k-star', 1.52, 0.5, 0.12, -12),
          g.sticker('retro-orb', 2.6, 0.38, 0.12, 0),
          g.sticker('retro-chrome-sparkle', 3.82, 0.4, 0.12, -8),
          g.sticker('retro-y2k-star', 3.84, 0.04, 0.1, 14),
          g.sticker('fl-1f334', 0.62, 0.66, 0.12, -8),
        ],
      }
    },
  ),
)

const wanderIssue = idea(
  ['vacation/947.jpg', 'vacation/449.jpg', 'vacation/215.jpg', 'vacation/645.jpg', 'vacation/640.jpg', 'summer/517.jpg', 'food/493.jpg', 'vacation/397.jpg'],
  designed({ id: 'vacation-wander-issue', name: 'Wander issue', tags: ['vacation', 'magazine'], slots: 8, slides: 5 }, (g) => {
    const red = '#E63946'
    const ink = '#141414'
    const paper = '#FAF7F2'
    const v = { filter: 'vivid' as const }
    const serif = { fontFamily: 'Playfair Display', uppercase: false, shadow: null, align: 'left' as const }
    const sans = { fontFamily: 'Montserrat', fontWeight: 700 as const, align: 'left' as const }
    const contents = [
      ['04', "The beach we didn't leave"],
      ['11', 'Gelato, ranked (again)'],
      ['19', 'Sunburn: a memoir'],
      ['26', 'How to miss a flight'],
    ]
    return {
      background: texture('paper', [paper, '#EFE8DA'], 2),
      underlay: [g.shape('rect', 4.46, 0, 0.54, 1, red), g.shape('rect', 1.08, 0.235, 0.52, 0.004, ink), g.shape('rect', 2.08, 0.59, 0.6, 0.004, red)],
      slots: [
        g.slot(0, 0, 1, 1, v),
        g.slot(1.08, 0.54, 0.5, 0.38, v),
        g.slot(1.66, 0.08, 0.96, 0.48, v),
        g.slot(2.7, 0.1, 0.26, 0.4, v),
        g.slot(2.76, 0.62, 0.56, 0.3, v),
        g.slot(3.36, 0.1, 0.22, 0.32, v),
        g.slot(3.64, 0.08, 0.7, 0.44, v),
        g.slot(4.54, 0.56, 0.38, 0.34, { frame: 'print', borderColor: paper, shadow: SOFT_SHADOW, ...v }, 3),
      ],
      decorations: [
        g.text('headline', 'WANDER', 0.05, 0.02, 0.9, { ...serif, fontWeight: 700, fontSize: 228, color: red, uppercase: true, letterSpacing: -4, lineHeight: 1 }),
        g.text('caption', 'ISSUE 07 · SUMMER 2026 · THE SUNBURN ISSUE', 0.07, 0.205, 0.86, { ...sans, fontSize: 20, letterSpacing: 3, color: ink, pill: { color: paper, padding: 10 } }),
        g.text('caption', '37 WAYS TO\nNEVER GO HOME', 0.06, 0.6, 0.52, { ...sans, fontSize: 38, color: paper, lineHeight: 1.15, pill: { color: ink, padding: 18 } }),
        g.text('caption', 'Lisbon, Ios & a\nvery small boat', 0.06, 0.755, 0.46, { ...serif, italic: true, fontSize: 40, color: ink, lineHeight: 1.15, pill: { color: paper, padding: 16 } }),
        g.shape('rect', 0.8, 0.86, 0.42, 0.07, red),
        g.text('caption', 'TURN THE PAGE →', 0.81, 0.872, 0.4, { ...sans, fontSize: 22, letterSpacing: 2, color: paper, align: 'center' }),
        g.text('headline', 'In this issue', 1.08, 0.1, 0.56, { ...serif, italic: true, fontSize: 88, color: ink }),
        ...contents.flatMap(([n, t], i) => [
          g.text('caption', n, 1.08, 0.26 + i * 0.065, 0.1, { ...sans, fontSize: 30, color: red }),
          g.text('caption', t, 1.18, 0.262 + i * 0.065, 0.46, { fontFamily: 'Playfair Display', fontSize: 30, color: ink, align: 'left' }),
        ]),
        g.text('caption', '“We came for a week.\nWe stayed for\nthe light.”', 2.08, 0.61, 0.64, { ...serif, italic: true, fontSize: 58, color: red, lineHeight: 1.12 }),
        g.text('caption', 'WORDS & PHOTOS — ALEX R.', 2.08, 0.84, 0.6, { ...sans, fontSize: 20, letterSpacing: 3, color: ink }),
        g.text('caption', 'FIG. 4 — gelato, third of the day', 3.64, 0.535, 0.7, { fontFamily: 'Montserrat', italic: true, fontSize: 22, color: ink, align: 'left' }),
        g.text('headline', 'Gelato,\nranked.', 3.36, 0.6, 0.9, { ...serif, fontWeight: 700, fontSize: 150, color: ink, lineHeight: 0.98 }),
        g.text('caption', 'p.11', 3.36, 0.92, 0.2, { ...sans, fontSize: 22, color: red }),
        g.text('headline', 'NEXT\nISSUE:\nSomewhere\nnew.', 4.54, 0.07, 0.42, { ...serif, fontWeight: 700, fontSize: 84, color: paper, lineHeight: 1.0 }),
        g.text('caption', 'SUBSCRIBE TO MORE SUN', 4.54, 0.93, 0.42, { ...sans, fontSize: 18, letterSpacing: 2, color: paper }),
        g.sticker('fl-1f368', 3.12, 0.88, 0.1, -10),
        g.sticker('fl-1f48b', 2.56, 0.84, 0.08, 12),
      ],
    }
  }),
)

const sevenEsses = idea(
  ['vacation/397.jpg', 'summer/64.jpg', 'summer/517.jpg', 'vacation/947.jpg', 'food/835.jpg', 'vacation/449.jpg', 'city-break/419.jpg', 'city-break/670.jpg', 'food/686.jpg', 'vacation/100.jpg', 'summer/643.jpg'],
  designed({ id: 'vacation-seven-esses', name: "Seven S's", tags: ['vacation', 'big type'], slots: 11, slides: 7 }, (g) => {
    const cobalt = '#1C2B9C'
    const cream = '#FFF4E4'
    const m = { filter: 'matte' as const }
    const card = { frame: 'card' as const, borderColor: cream, shadow: { color: 'rgba(28,43,156,0.35)', blur: 0, offsetY: 10 }, ...m }
    const big = (t: string, x: number, y: number, w: number, size: number) => g.text('headline', t, x, y, w, { fontSize: size, color: cobalt, align: 'left', lineHeight: 0.9, shadow: null })
    const num = (n: string, x: number, y: number) => g.text('caption', n, x, y, 0.4, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: cobalt, align: 'left', letterSpacing: 3 })
    const note = (t: string, x: number, y: number, w: number) => g.text('handwritten', t, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 60, color: cobalt, align: 'left', lineHeight: 1.0 })
    return {
      background: gradient(0, [0, '#FF4B2B'], [0.5, '#FF8A3D'], [1, '#FFC93C']),
      slots: [
        g.slot(0.1, 0.58, 0.6, 0.34, card, -3),
        g.slot(1.08, 0.4, 0.44, 0.5, { mask: { kind: 'arch' }, ...m }),
        g.slot(1.66, 0.08, 0.5, 0.4, card, 3),
        g.slot(2.46, 0.36, 0.46, 0.52, card, -2),
        g.slot(3.08, 0.36, 0.34, 0.28, card, -4),
        g.slot(3.48, 0.32, 0.44, 0.32, card, 3),
        g.slot(4.08, 0.08, 0.52, 0.48, card, -2),
        g.slot(5.06, 0.34, 0.42, 0.5, card, 3),
        g.slot(5.56, 0.32, 0.36, 0.25, card, -3),
        g.slot(5.72, 0.6, 0.56, 0.32, card, -3),
        g.slot(6.36, 0.5, 0.54, 0.4, card, 2),
      ],
      decorations: [
        big('SEVEN\nS’S OF\nSICILY', 0.07, 0.05, 0.7, 200),
        g.text('caption', 'A HOLIDAY, ALPHABETISED', 0.08, 0.5, 0.7, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: cream, align: 'left', pill: { color: cobalt, padding: 12 } }),
        g.sticker('arrow-right', 0.8, 0.86, 0.14, 0, cobalt),
        num('01 —', 0.74, 0.02),
        big('SUN', 0.72, 0.05, 0.9, 540),
        note('factor 50,\napplied once', 1.56, 0.5, 0.4),
        num('02 —', 1.62, 0.555),
        big('SALT', 1.6, 0.6, 1.0, 470),
        num('03 —', 2.62, 0.03),
        big('SPRITZ', 2.58, 0.06, 1.0, 370),
        note('02:00–05:00,\nnon-negotiable', 3.06, 0.7, 0.5),
        num('04 —', 3.58, 0.64),
        big('SIESTA', 3.56, 0.68, 1.0, 370),
        num('05 —', 4.66, 0.04),
        big('SCOOTERS', 4.64, 0.07, 1.1, 280),
        note('nobody\nfell off.', 4.66, 0.62, 0.36),
        num('06 — SEA, OBVIOUSLY', 5.06, 0.875),
        big('SEE YA,\nSICILY.', 6.06, 0.06, 0.9, 240),
        g.text('caption', '07 / 07 · SEPT 2026', 6.08, 0.45, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cobalt, align: 'left', letterSpacing: 3 }),
        g.sticker('fl-1f34b', 0.8, 0.46, 0.12, 12),
        g.sticker('fl-1f6f5', 4.62, 0.78, 0.18, -6),
        g.sticker('fl-1f35d', 2.98, 0.86, 0.13, 8),
        g.sticker('fl-1f30b', 6.74, 0.36, 0.14, -4),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [coastlineNotes, postcardPile, boardingPass, afterSunset, costaDelSol, islandMode, wanderIssue, sevenEsses]

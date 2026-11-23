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
          g.slot(0.08, 0.05, 0.84, 0.6, { frame: 'print', borderColor: '#FAF7F2', ...fade }, -2),
          g.slot(0.98, 0.16, 0.52, 0.74, { ...keyline('#FAF7F2'), ...fade }),
          g.slot(1.56, 0.06, 1.2, 0.5, {
            frame: 'matte',
            borderColor: '#FAF7F2',
            ...fade,
          }),
          g.slot(2.72, 0.5, 0.68, 0.46, {
            frame: 'line',
            borderColor: '#2F5D7C',
            ...fade,
          }),
          g.slot(3.42, 0.06, 0.54, 0.56, { mask: { kind: 'arch' }, ...fade }),
        ],
        decorations: [
          g.text('headline', 'Somewhere\nwith a sea view', 0.08, 0.69, 0.84, {
            fontFamily: 'DM Serif Display',
            fontSize: 104,
            color: '#2F5D7C',
            align: 'left',
            uppercase: false,
            lineHeight: 1.04,
            shadow: null,
          }),
          g.text('caption', 'swipe →', 0.66, 0.915, 0.2, {
            fontSize: 26,
            fontWeight: 700,
            color: '#FAF7F2',
            pill: { color: '#2F5D7C', padding: 14 },
          }),
          g.text('handwritten', 'mornings were\nfor swimming', 1.58, 0.64, 0.44, {
            fontFamily: 'Dancing Script',
            fontSize: 66,
            color: '#2F5D7C',
            align: 'left',
            lineHeight: 1.1,
          }),
          g.shape('line', 1.6, 0.82, 0.3, 0.01, 'none', 0, {
            stroke: { color: '#E9B44C', width: 4 },
          }),
          g.text('caption', 'afternoons for doing\nnothing, beautifully', 2.08, 0.66, 0.6, { fontSize: 34, color: '#1B1B1B', align: 'left', lineHeight: 1.35 }),
          g.text('handwritten', 'until next tide', 3.42, 0.66, 0.54, {
            fontFamily: 'Dancing Script',
            fontSize: 80,
            color: '#2F5D7C',
          }),
          g.shape('line', 3.49, 0.77, 0.4, 0.01, 'none', 0, {
            stroke: { color: '#2F5D7C', width: 2 },
          }),
          g.text('caption', 'JUNE 2026 · MILOS', 3.42, 0.795, 0.54, {
            fontSize: 24,
            letterSpacing: 7,
            color: '#1B1B1B',
          }),
          g.sticker('fl-1f41a', 3.84, 0.86, 0.1, 12),
          g.sticker('ph-compass', 0.86, 0.6, 0.08, -10, '#E9B44C'),
          g.sticker('squiggle', 2.3, 0.84, 0.14, 0, '#2F5D7C'),
          g.sticker('sparkle', 1.92, 0.6, 0.05, 0, '#E9B44C'),
        ],
      }
    },
  ),
)

const postcardPile = idea(
  ['vacation/640.jpg', 'vacation/449.jpg', 'vacation/77.jpg', 'vacation/947.jpg', 'vacation/606.jpg', 'summer/372.jpg', 'vacation/100.jpg'],
  designed(
    {
      id: 'vacation-postcard-pile',
      name: 'Postcard pile',
      tags: ['vacation', 'scrapbook'],
      slots: 7,
      slides: 5,
    },
    (g) => {
      const v = { filter: 'vintage' as const }
      const cocoa = '#3A2E2A'
      const pol = { frame: 'polaroid' as const, borderColor: '#FFFDF6', shadow: SOFT_SHADOW, ...v }
      return {
        background: texture('kraft', ['#F2E2C4', '#E8D3AC', '#B89A6A'], 11),
        underlay: [rotate(g.shape('paper', 0.06, 0.04, 0.88, 0.26, '#00A6A6'), -2), rotate(g.shape('paper', 3.84, 0.06, 1.02, 0.3, '#FFE066'), 3)],
        slots: [
          g.slot(0.08, 0.34, 0.86, 0.6, pol, 4),
          g.slot(1.1, 0.24, 0.74, 0.54, { frame: 'instant', borderColor: '#FFFDF6', shadow: SOFT_SHADOW, ...v }, -6),
          g.slot(1.9, 0.07, 1.0, 0.4, { frame: 'negative', ...v }),
          g.slot(2.18, 0.5, 0.64, 0.46, {
            mask: { kind: 'blob', seed: 5 },
            shadow: SOFT_SHADOW,
            ...v,
          }),
          g.slot(2.84, 0.46, 0.7, 0.5, pol, -5),
          g.slot(3.52, 0.52, 0.64, 0.42, { frame: 'corners', borderColor: cocoa, ...v }, 3),
          g.slot(4.2, 0.42, 0.76, 0.44, { frame: 'print', borderColor: '#FFFDF6', shadow: SOFT_SHADOW, ...v }, -4),
        ],
        decorations: [
          rotate(
            g.text('headline', 'Beach\nDiaries', 0.1, 0.055, 0.8, {
              fontFamily: 'Abril Fatface',
              fontSize: 128,
              color: '#FFE066',
              uppercase: false,
              lineHeight: 0.98,
              shadow: { color: cocoa, blur: 0, offsetX: 6, offsetY: 6 },
            }),
            -2,
          ),
          g.tape(0.22, 0.35, -24),
          g.sticker('scraps-envelope', 0.8, 0.68, 0.3, -8),
          g.sticker('arrow-curve', 0.62, 0.86, 0.12, -10, cocoa),
          g.text('handwritten', 'low tide, high spirits', 1.06, 0.07, 0.8, {
            fontSize: 72,
            color: cocoa,
          }),
          rotate(g.shape('torn-strip', 1.46, 0.83, 0.7, 0.09, '#FF5E5B'), 5),
          rotate(
            g.text('caption', 'DAY 03', 1.54, 0.848, 0.54, {
              fontFamily: 'Space Mono',
              fontSize: 34,
              fontWeight: 700,
              color: '#FFFDF6',
              letterSpacing: 8,
            }),
            5,
          ),
          g.sticker('washi-gingham-red', 3.04, 0.36, 0.26, -6),
          g.sticker('fl-1fa74', 1.12, 0.78, 0.15, -14),
          rotate(g.shape('paper', 3.1, 0.05, 0.3, 0.4, '#FFFDF6'), 5),
          rotate(
            g.text('caption', 'BEACH BAR #07\n- - - - - - -\n2x coconut\n1x sunburn\n3x naps\n- - - - - - -\nTOTAL:\nworth it', 3.12, 0.07, 0.26, {
              fontFamily: 'Space Mono',
              fontSize: 23,
              fontWeight: 700,
              color: cocoa,
              lineHeight: 1.45,
            }),
            5,
          ),
          g.tape(3.26, 0.05, -6),
          g.sticker('plane', 2.82, 0.08, 0.12, 14),
          rotate(
            g.text('headline', 'Back to reality\non 14.08', 3.9, 0.1, 0.92, {
              fontFamily: 'Abril Fatface',
              fontSize: 88,
              color: cocoa,
              uppercase: false,
              lineHeight: 1.1,
              shadow: null,
            }),
            3,
          ),
          g.tape(4.02, 0.08, -12),
          g.tape(4.86, 0.42, 30),
          g.sticker('labels-rosette', 4.78, 0.74, 0.2, 10),
          g.text('handwritten', 'best trip. ever.', 4.2, 0.885, 0.56, {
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
  ['vacation/947.jpg', 'vacation/364.jpg', 'vacation/645.jpg', 'vacation/397.jpg', 'vacation/215.jpg'],
  designed(
    {
      id: 'vacation-boarding-pass',
      name: 'Boarding pass',
      tags: ['vacation', 'ticket'],
      slots: 5,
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
      const ticket = { y: 0.22, h: 0.74 }
      const stub = 1.22
      const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2]
      let bx = 1.31
      const barcode = bars.map((b, i) => {
        const r = g.shape('rect', bx, 0.82, b * 0.004, 0.07, i % 2 ? paper : navy)
        bx += b * 0.004
        return r
      })
      const perf = Array.from({ length: 22 }, (_, i) => circle(g, stub - 0.006, ticket.y + 0.03 + i * 0.031, 0.012, '#BFE0FF'))
      return {
        background: gradient(90, [0, '#7CC4FF'], [1, '#DDF0FF']),
        underlay: [
          g.shape('rect', 0.06, ticket.y, 1.5, ticket.h, paper, 0, { cornerRadius: 36 }),
          g.shape('rect', stub, ticket.y, 0.34, ticket.h, orange, 0, { cornerRadius: 36 }),
          g.shape('rect', stub, ticket.y, 0.1, ticket.h, orange),
          ...perf,
          g.shape('rect', 0.06, ticket.y, stub - 0.06, 0.035, navy),
          g.shape('rect', 3.08, 0.04, 0.86, 0.7, paper, 0, { cornerRadius: 36 }),
        ],
        slots: [
          g.slot(0.1, ticket.y + 0.06, 0.84, 0.64, round(18, cool)),
          g.slot(1.6, 0.05, 0.94, 0.5, { frame: 'card', borderColor: paper, shadow: SOFT_SHADOW, ...cool }, 2),
          g.slot(1.66, 0.6, 0.8, 0.36, round(160, { borderColor: paper, frame: 'keyline', shadow: SOFT_SHADOW, ...cool }), -2),
          g.slot(2.46, 0.5, 0.72, 0.46, { frame: 'print', borderColor: paper, shadow: SOFT_SHADOW, ...cool }, -3),
          g.slot(3.12, 0.08, 0.78, 0.48, round(18, cool)),
        ],
        decorations: [
          g.text('date', 'NOW BOARDING', 0.07, 0.04, 0.88, {
            fontSize: 200,
            color: navy,
            align: 'left',
            letterSpacing: 2,
            lineHeight: 0.9,
          }),
          g.text('caption', 'FROM\nLIS\n\nTO\nPARADISE\n\nSEAT\n1A\n\nBAGS\n1 TOO MANY', 0.99, ticket.y + 0.07, 0.22, {
            ...mono,
            fontSize: 22,
            lineHeight: 1.6,
          }),
          g.text('caption', 'SWIPE TO BOARD →', 0.5, 0.915, 0.42, {
            ...mono,
            fontSize: 24,
            color: navy,
            align: 'center',
            pill: { color: orange, padding: 12 },
          }),
          g.text('handwritten', 'window seat,\nobviously', 1.04, 0.035, 0.36, {
            fontFamily: 'Permanent Marker',
            fontSize: 46,
            color: '#C2410C',
            align: 'left',
            lineHeight: 1.05,
          }),
          g.sticker('scribbles-dashed-arrow', 1.36, 0.0, 0.2, -10, navy),
          g.sticker('ph-airplane-tilt', 1.33, 0.28, 0.12, 10, navy),
          ...barcode,
          g.text('date', 'ARRIVED.', 3.08, 0.58, 0.86, {
            fontSize: 150,
            color: navy,
            letterSpacing: 2,
          }),
          g.text('handwritten', "& didn't want to leave", 3.26, 0.79, 0.7, {
            fontFamily: 'Permanent Marker',
            fontSize: 42,
            color: '#C2410C',
            align: 'left',
          }),
          g.sticker('fl-1f9f3', 3.78, 0.85, 0.14, -8),
          g.sticker('fl-1f334', 2.3, 0.84, 0.12, 8),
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
          g.shape('ellipse', 0.06, 0.24, 0.88, 0.704, 'none', 0, {
            stroke: { color: pink, width: 6 },
          }),
          g.shape('rect', 0, 0.975, 3, 0.006, cyan),
        ],
        slots: [
          g.square(0.1, 0.27, 0.8, { mask: { kind: 'ellipse' }, ...warm }),
          g.slot(0.9, 0.05, 0.6, 0.58, { ...keyline(cyan), cornerRadius: 24, ...warm }, -3),
          g.slot(0.94, 0.67, 0.64, 0.29, { ...keyline(yellow), cornerRadius: 24, ...warm }, 2),
          g.slot(1.68, 0.42, 0.7, 0.52, { ...keyline(pink), cornerRadius: 24, ...warm }, 4),
          g.slot(2.42, 0.05, 0.52, 0.44, { ...keyline(cyan), cornerRadius: 24, ...warm }, -2),
        ],
        decorations: [
          g.text('handwritten', 'after sunset', 0.06, 0.03, 0.88, {
            fontFamily: 'Pacifico',
            fontSize: 140,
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
          g.text('date', 'THE SKY\nDID THAT.', 1.64, 0.06, 0.4, {
            fontSize: 112,
            color: yellow,
            align: 'left',
            lineHeight: 0.95,
            shadow: glow('rgba(255,211,25,0.55)'),
          }),
          g.text('caption', 'no filter.\nwe checked.', 1.66, 0.25, 0.36, {
            fontFamily: 'Montserrat',
            fontSize: 32,
            fontWeight: 700,
            color: cyan,
            align: 'left',
            lineHeight: 1.2,
          }),
          g.text('handwritten', 'see you at\ngolden hour', 2.42, 0.56, 0.56, {
            fontFamily: 'Pacifico',
            fontSize: 80,
            color: '#E9FFFF',
            align: 'left',
            lineHeight: 1.2,
            stroke: { color: cyan, width: 2 },
            shadow: glow(cyan),
          }),
          g.text('caption', 'TULUM · 08.26', 2.44, 0.8, 0.5, {
            fontFamily: 'Space Mono',
            fontSize: 26,
            fontWeight: 700,
            color: yellow,
            align: 'left',
            letterSpacing: 4,
          }),
          g.sticker('retro-sunset', 2.72, 0.76, 0.2, 6),
          g.sticker('twinkle', 1.94, 0.36, 0.06, 0, cyan),
          g.sticker('twinkle', 2.3, 0.04, 0.05, 0, pink),
          g.sticker('fl-1f379', 0.8, 0.24, 0.13, 12),
          g.sticker('ph-moon-stars', 2.84, 0.46, 0.1, 8, '#FFE3F3'),
        ],
      }
    },
  ),
)

const costaDelSol = idea(
  ['vacation/397.jpg', 'vacation/77.jpg', 'vacation/947.jpg', 'vacation/449.jpg', 'summer/64.jpg', 'summer/372.jpg', 'summer/517.jpg', 'vacation/100.jpg'],
  designed(
    {
      id: 'vacation-costa-del-sol',
      name: 'Costa del Sol',
      tags: ['vacation', 'retro'],
      slots: 8,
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
      return {
        background: gradient(90, [0, cream], [0.66, cream], [0.66, mustard], [0.73, mustard], [0.73, orange], [0.8, orange], [0.8, rust], [0.87, rust], [0.87, brown], [1, brown]),
        underlay: [circle(g, 0.66, 0.02, 0.5, mustard), circle(g, 5.36, 0.08, 0.6, mustard)],
        slots: [
          g.slot(0.08, 0.33, 0.84, 0.62, tv(), -2),
          g.slot(0.92, 0.06, 0.66, 0.54, tv(), -3),
          g.slot(1.5, 0.44, 0.76, 0.5, tv(), 3),
          g.slot(2.34, 0.06, 0.8, 0.46, tv(), -2),
          g.square(2.84, 0.47, 0.62, {
            mask: { kind: 'ellipse' },
            filter: 'film' as const,
          }),
          g.slot(3.58, 0.06, 0.8, 0.48, tv(), -2),
          g.slot(4.44, 0.06, 0.66, 0.46, tv(), 3),
          g.slot(4.06, 0.48, 0.84, 0.48, tv({ cornerRadius: 40 }), -3),
        ],
        decorations: [
          g.text('headline', 'Costa\nDel Sol', 0.08, 0.05, 0.86, {
            fontFamily: 'Abril Fatface',
            fontSize: 160,
            color: brown,
            align: 'left',
            uppercase: false,
            lineHeight: 0.98,
            shadow: { color: mustard, blur: 0, offsetX: 6, offsetY: 6 },
          }),
          g.text('caption', 'SWIPE ›', 0.72, 0.905, 0.22, {
            fontFamily: 'Montserrat',
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: 4,
            align: 'center',
            color: cream,
            pill: { color: orange, padding: 14 },
          }),
          g.text('handwritten', 'postcards from\nthe good life', 1.68, 0.07, 0.6, {
            fontFamily: 'Pacifico',
            fontSize: 48,
            color: orange,
            align: 'left',
            lineHeight: 1.25,
          }),
          g.text('headline', '100%\nSUNSHINE', 2.3, 0.53, 0.56, {
            fontFamily: 'Abril Fatface',
            fontSize: 90,
            color: orange,
            align: 'left',
            lineHeight: 0.98,
            shadow: { color: brown, blur: 0, offsetX: 4, offsetY: 4 },
          }),
          g.text('handwritten', 'slow mornings,\nlate dinners', 3.52, 0.57, 0.42, {
            fontFamily: 'Pacifico',
            fontSize: 44,
            color: rust,
            align: 'left',
            lineHeight: 1.25,
          }),
          g.text('headline', 'Ciao for\nnow.', 5.14, 0.36, 0.82, {
            fontFamily: 'Abril Fatface',
            fontSize: 160,
            color: brown,
            align: 'left',
            uppercase: false,
            lineHeight: 0.98,
            shadow: { color: cream, blur: 0, offsetX: 6, offsetY: 6 },
          }),
          g.sticker('retro-flower-power', 0.8, 0.6, 0.16, -10),
          g.sticker('retro-daisy', 1.34, 0.82, 0.14, 12),
          g.sticker('retro-smiley', 3.42, 0.8, 0.14, -8),
          g.sticker('fl-1f34a', 4.3, 0.02, 0.12, 10),
          g.sticker('retro-sunburst', 5.12, 0.78, 0.16, 0, cream),
          g.sticker('fl-1f379', 5.7, 0.76, 0.16, -8),
        ],
      }
    },
  ),
)

const islandMode = idea(
  ['vacation/449.jpg', 'vacation/215.jpg', 'vacation/645.jpg', 'vacation/640.jpg', 'food/493.jpg', 'vacation/77.jpg'],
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
      const win = (x: number, y: number, w: number, h: number, bar = pink) => [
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
        circle(g, x + w - 0.13, y + 0.012, 0.022, chrome),
        circle(g, x + w - 0.095, y + 0.012, 0.022, chrome),
        circle(g, x + w - 0.06, y + 0.012, 0.022, ink),
      ]
      const inside = (x: number, y: number, w: number, h: number) => g.slot(x + 0.02, y + TB + 0.012, w - 0.04, h - TB - 0.026, round(8, v))
      const chromeText = {
        fontFamily: 'Anton',
        color: chrome,
        align: 'left' as const,
        stroke: { color: ink, width: 6 },
        shadow: { color: pink, blur: 0, offsetX: 7, offsetY: 7 },
      }
      const W = [
        [0.06, 0.24, 0.88, 0.68],
        [0.86, 0.04, 0.86, 0.5],
        [1.7, 0.46, 0.86, 0.5],
        [2.6, 0.06, 0.82, 0.52],
        [2.6, 0.62, 0.6, 0.34],
        [3.26, 0.5, 0.68, 0.46],
      ] as const
      return {
        background: texture('mesh', ['#C9B6FF', ice, '#FFB8E6', '#B8FFE4'], 4),
        underlay: [...W.flatMap(([x, y, w, h], i) => win(x, y, w, h, i % 2 ? ice : pink)), ...win(1.06, 0.6, 0.56, 0.26, '#FFE45E')],
        slots: W.map(([x, y, w, h]) => inside(x, y, w, h)),
        decorations: [
          g.text('headline', 'ISLAND MODE', 0.07, 0.04, 0.88, {
            ...chromeText,
            fontSize: 170,
            lineHeight: 0.98,
          }),
          g.text('caption', 'NEXT ›', 0.72, 0.925, 0.2, {
            fontFamily: 'Space Mono',
            fontSize: 26,
            fontWeight: 700,
            color: chrome,
            pill: { color: ink, padding: 14 },
          }),
          g.text('caption', 'Are you sure you\nwant to go home?\n\n[ NO ]  [ ALSO NO ]', 1.1, 0.665, 0.5, {
            fontFamily: 'Space Mono',
            fontSize: 25,
            fontWeight: 700,
            color: ink,
            align: 'left',
            lineHeight: 1.3,
          }),
          g.text('headline', 'BRB, IN\nTHE OCEAN', 1.92, 0.08, 0.6, {
            ...chromeText,
            fontSize: 100,
            lineHeight: 1.0,
            shadow: { color: ice, blur: 0, offsetX: 6, offsetY: 6 },
          }),
          g.text('headline', 'SHUT\nDOWN?', 3.48, 0.06, 0.5, {
            ...chromeText,
            fontSize: 150,
            lineHeight: 0.98,
          }),
          g.text('handwritten', 'never.', 3.5, 0.32, 0.46, {
            fontFamily: 'Permanent Marker',
            fontSize: 80,
            color: ink,
            align: 'left',
          }),
          g.sticker('retro-chrome-sparkle', 0.8, 0.16, 0.14, 10),
          g.sticker('retro-y2k-star', 1.58, 0.52, 0.12, -12),
          g.sticker('retro-orb', 2.5, 0.42, 0.12, 0),
          g.sticker('retro-chrome-sparkle', 3.24, 0.62, 0.1, -8),
          g.sticker('fl-1f334', 0.82, 0.8, 0.12, -8),
        ],
      }
    },
  ),
)

const wanderIssue = idea(
  ['vacation/947.jpg', 'vacation/449.jpg', 'vacation/215.jpg', 'vacation/640.jpg', 'food/493.jpg', 'vacation/397.jpg'],
  designed({ id: 'vacation-wander-issue', name: 'Wander issue', tags: ['vacation', 'magazine'], slots: 6, slides: 5 }, (g) => {
    const red = '#E63946'
    const ink = '#141414'
    const paper = '#FAF7F2'
    const v = { filter: 'vivid' as const }
    const serif = { fontFamily: 'Playfair Display', uppercase: false, shadow: null, align: 'left' as const }
    const sans = { fontFamily: 'Montserrat', fontWeight: 700 as const, align: 'left' as const }
    return {
      background: texture('paper', [paper, '#EFE8DA'], 2),
      underlay: [g.shape('rect', 4.3, 0, 0.7, 1, red), g.shape('rect', 1.08, 0.32, 0.52, 0.004, ink), g.shape('rect', 2.08, 0.6, 0.6, 0.004, red)],
      slots: [
        g.slot(0, 0, 1, 1, v),
        g.slot(1.08, 0.4, 0.52, 0.52, v),
        g.slot(1.68, 0.08, 1.0, 0.48, v),
        g.slot(2.76, 0.62, 0.98, 0.32, v),
        g.slot(3.2, 0.08, 1.0, 0.5, v),
        g.slot(4.42, 0.5, 0.5, 0.42, { frame: 'print', borderColor: paper, shadow: SOFT_SHADOW, ...v }, 3),
      ],
      decorations: [
        g.text('headline', 'WANDER', 0.05, 0.02, 0.9, { ...serif, fontWeight: 700, fontSize: 228, color: red, uppercase: true, letterSpacing: -4, lineHeight: 1 }),
        g.text('caption', '37 WAYS TO\nNEVER GO HOME', 0.06, 0.6, 0.52, { ...sans, fontSize: 38, color: paper, lineHeight: 1.15, pill: { color: ink, padding: 18 } }),
        g.shape('rect', 0.8, 0.86, 0.42, 0.07, red),
        g.text('caption', 'TURN THE PAGE →', 0.81, 0.872, 0.4, { ...sans, fontSize: 22, letterSpacing: 2, color: paper, align: 'center' }),
        g.text('caption', "In this issue\n04 · The beach we didn't leave\n11 · Gelato, ranked (again)\n19 · Sunburn: a memoir\n26 · How to miss a flight", 1.08, 0.07, 0.6, { ...serif, fontSize: 36, color: ink, lineHeight: 1.6 }),
        g.text('caption', '“We came for a week.\nWe stayed for\nthe light.”', 2.08, 0.63, 0.66, { ...serif, italic: true, fontSize: 56, color: red, lineHeight: 1.12 }),
        g.text('headline', 'NEXT\nISSUE:\nSomewhere\nnew.', 4.4, 0.07, 0.56, { ...serif, fontWeight: 700, fontSize: 90, color: paper, lineHeight: 1.0 }),
        g.sticker('fl-1f368', 4.06, 0.5, 0.12, -10),
        g.sticker('fl-1f48b', 2.6, 0.84, 0.08, 12),
        g.sticker('labels-postmark', 4.7, 0.34, 0.18, -8, paper),
      ],
    }
  }),
)

const sevenEsses = idea(
  ['vacation/397.jpg', 'summer/64.jpg', 'summer/517.jpg', 'food/835.jpg', 'vacation/449.jpg', 'vacation/100.jpg'],
  designed({ id: 'vacation-seven-esses', name: "Seven S's", tags: ['vacation', 'big type'], slots: 6, slides: 7 }, (g) => {
    const cobalt = '#1C2B9C'
    const m = { filter: 'matte' as const }
    const card = { frame: 'card' as const, borderColor: '#FFF4E4', shadow: { color: 'rgba(28,43,156,0.35)', blur: 0, offsetY: 10 }, ...m }
    const big = (t: string, x: number, y: number, w: number, size: number) => g.text('headline', t, x, y, w, { fontSize: size, color: cobalt, align: 'left', lineHeight: 0.9, shadow: null })
    const note = (t: string, x: number, y: number, w: number) => g.text('handwritten', t, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 56, color: cobalt, align: 'left', lineHeight: 1.0 })
    return {
      background: gradient(0, [0, '#FF4B2B'], [0.5, '#FF8A3D'], [1, '#FFC93C']),
      slots: [
        g.slot(0.08, 0.36, 1.26, 0.6, card, -2),
        g.slot(1.53, 0.33, 0.94, 0.52, card, 3),
        g.slot(2.53, 0.42, 0.94, 0.54, card, -2),
        g.slot(3.53, 0.33, 0.94, 0.52, card, 3),
        g.slot(4.53, 0.42, 0.94, 0.54, card, -2),
        g.slot(5.53, 0.33, 1.4, 0.52, card, 2),
      ],
      decorations: [
        big('SEVEN S’S\nOF SICILY', 0.07, 0.04, 0.86, 180),
        g.sticker('arrow-right', 0.8, 0.17, 0.13, 0, cobalt),
        big('SUN', 1.07, 0.035, 0.6, 400),
        note('factor 50,\napplied once', 1.62, 0.1, 0.36),
        big('SALT', 2.07, 0.035, 0.86, 400),
        big('SPRITZ', 3.06, 0.05, 0.92, 360),
        big('SIESTA', 4.06, 0.05, 0.92, 360),
        note('02:00–05:00,\nnon-negotiable', 4.04, 0.865, 0.46),
        big('SCOOTERS', 5.05, 0.07, 0.92, 250),
        note('nobody fell off.', 5.56, 0.88, 0.4),
        big('SEE YA,\nSICILY.', 6.1, 0.05, 0.86, 170),
        g.sticker('fl-1f34b', 1.26, 0.86, 0.12, 12),
        g.sticker('fl-1f35d', 3.62, 0.86, 0.13, 8),
        g.sticker('fl-1f6f5', 5.86, 0.85, 0.15, -6),
        g.sticker('fl-1f30b', 6.72, 0.08, 0.14, -4),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [coastlineNotes, postcardPile, boardingPass, afterSunset, costaDelSol, islandMode, wanderIssue, sevenEsses]

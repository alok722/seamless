import { readingOrder } from '../../../model/geometry'
import { DEEP_SHADOW, designed, gradient, POLAROID, sky, SOFT_SHADOW, solid, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (photos: string[], meta: Parameters<typeof designed>[0], draw: Parameters<typeof designed>[1]): Idea => {
  const t = designed(meta, draw)
  const order = readingOrder(t.build(meta.slides, 'portrait').slots.map((r, i) => ({ x: r.x, y: r.y, i })))
  return { occasion: 'road-trip', samples: order.map((r) => photos[r.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string, extra = {}) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill, 0, extra)
const segment = (g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width: number, kind: 'line' | 'arrow' = 'line') => {
  const dx = (x2 - x1) * 1080
  const dy = (y2 - y1) * 1350
  const len = Math.hypot(dx, dy) / 1080
  const band = (width * 3) / 1350
  return g.shape(kind, (x1 + x2) / 2 - len / 2, (y1 + y2) / 2 - band / 2, len, band, 'none', (Math.atan2(dy, dx) * 180) / Math.PI, { stroke: { color, width } })
}
const dashes = (g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = i / n
    const b = (i + 0.55) / n
    return segment(g, x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * b, y1 + (y2 - y1) * b, color, width)
  })

const barcode = (g: Grid, x: number, y: number, w: number, h: number, color: string) => {
  const widths = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1]
  const total = widths.reduce((a, b) => a + b, 0) * 2
  let at = x
  return widths.map((k) => {
    const bar = g.shape('rect', at, y, (k / total) * w, h, color)
    at += ((2 * k) / total) * w
    return bar
  })
}

const highway = idea(['road-trip/563.jpg', 'road-trip/183.jpg', 'road-trip/1072.jpg', 'road-trip/551.jpg', 'road-trip/451.jpg', 'road-trip/757.jpg', 'road-trip/655.jpg'], { id: 'road-trip-highway-lines', name: 'Highway lines', tags: ['road-trip', 'bold'], slots: 7, slides: 5 }, (g) => {
    const ASPHALT = '#2B2D42'
    const YELLOW = '#FFD60A'
    const RED = '#EF476F'
    const film = { frame: 'film' as const, filter: 'film' as const, shadow: SOFT_SHADOW }
    const card = { frame: 'card' as const, borderColor: '#F1FAEE', filter: 'film' as const, shadow: SOFT_SHADOW }
    const marker = (label: string, x: number) => g.text('caption', label, x, 0.875, 0.27, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: ASPHALT, letterSpacing: 2, pill: { color: YELLOW, padding: 14 } })
    const note = { fontFamily: 'Permanent Marker', fontSize: 60, color: ASPHALT, align: 'left' as const, lineHeight: 1.1 }
    return {
      background: gradient(90, [0, '#049DC4'], [0.57, '#8EE3F5'], [0.57, ASPHALT], [1, '#1D1E2E']),
      slots: [
        g.slot(0.56, 0.1, 0.76, 0.46, card, 3),
        g.slot(1.42, 0.24, 0.38, 0.27, card, -4),
        g.slot(1.7, 0.46, 0.72, 0.28, film),
        g.slot(2.66, 0.12, 0.7, 0.38, film, 2),
        g.slot(3.42, 0.36, 0.34, 0.25, card, 4),
        g.slot(3.66, 0.45, 0.7, 0.29, film, -2),
        g.slot(4.52, 0.38, 0.4, 0.33, card, 3),
      ],
      underlay: [
        circle(g, 2.84, 0.02, 0.5, YELLOW),
        g.shape('rect', 0, 0.565, 5, 0.012, '#F1FAEE'),
        ...Array.from({ length: 16 }, (_, i) => g.shape('rect', 0.05 + i * 0.32, 0.775, 0.16, 0.016, YELLOW)),
        g.shape('rect', 0, 0.955, 5, 0.01, RED),
      ],
      decorations: [
        g.text('date', 'ROAD\nTRIP', 0.07, 0.04, 0.6, { fontSize: 300, color: ASPHALT, align: 'left', letterSpacing: 4, lineHeight: 0.86 }),
        g.text('caption', 'LA → BIG SUR', 0.07, 0.43, 0.42, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#ffffff', letterSpacing: 2, pill: { color: RED, padding: 16 } }),
        { ...g.sticker('fl-1f697', 0.2, 0.655, 0.18, 0), flipX: true },
        g.sticker('swipe-hint', 0.78, 0.86, 0.14, 0),
        marker('MILE 0', 0.06),
        g.text('caption', 'MILE 142:\nsnack emergency', 1.08, 0.62, 0.6, { ...note, color: '#F1FAEE' }),
        g.sticker('fl-26fd', 1.82, 0.08, 0.15, 8),
        marker('MILE 142', 1.06),
        g.text('caption', 'MILE 310:\nwrong turn,\nright view', 2.08, 0.07, 0.56, note),
        marker('MILE 310', 2.06),
        g.sticker('ph-map-trifold', 2.5, 0.8, 0.12, -8, YELLOW),
        g.text('caption', 'MILE 487:\nwindows down', 3.42, 0.08, 0.56, note),
        marker('MILE 487', 3.06),
        g.text('date', 'ARE WE\nTHERE YET?', 4.07, 0.05, 0.86, { fontSize: 190, color: ASPHALT, align: 'left', letterSpacing: 3, lineHeight: 0.88 }),
        g.text('caption', '812 MILES · 4 PLAYLISTS', 4.08, 0.3, 0.6, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: ASPHALT, align: 'left', letterSpacing: 2 }),
        g.sticker('fl-1f697', 4.18, 0.66, 0.2, 0),
        g.sticker('labels-arrow-flag', 4.66, 0.72, 0.16, -6),
        marker('MILE 812', 4.06),
      ],
    }
  })

const longWay = idea(['road-trip/563.jpg', 'road-trip/451.jpg', 'hiking/287.jpg', 'road-trip/1072.jpg', 'road-trip/655.jpg', 'road-trip/551.jpg'], { id: 'road-trip-long-way-round', name: 'The long way round', tags: ['road-trip', 'editorial'], slots: 6, slides: 5 }, (g) => {
    const TEAL = '#264653'
    const ORANGE = '#E76F51'
    const print = { frame: 'print' as const, borderColor: '#FFFDF7', filter: 'matte' as const, shadow: SOFT_SHADOW }
    const stop = (x: number, y: number) => [circle(g, x - 0.035, y - 0.028, 0.07, '#F5F0E6', { stroke: { color: ORANGE, width: 8 } }), circle(g, x - 0.014, y - 0.011, 0.028, ORANGE)]
    const label = (title: string, line: string, coord: string, x: number, y: number) => [
      g.text('caption', title, x, y, 0.62, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: ORANGE, align: 'left', letterSpacing: 3 }),
      g.text('caption', line, x, y + 0.03, 0.62, { fontFamily: 'Lora', fontSize: 46, italic: true, color: TEAL, align: 'left', lineHeight: 1.15 }),
      g.text('caption', coord, x, y + 0.115, 0.62, { fontFamily: 'Space Mono', fontSize: 22, color: TEAL, align: 'left', letterSpacing: 1 }),
    ]
    const rings = (cx: number, cy: number) => [0.9, 0.7, 0.5, 0.3].map((s) => circle(g, cx - s / 2, cy - (s * 0.4), s, 'none', { stroke: { color: 'rgba(38,70,83,0.12)', width: 3 } }))
    return {
      background: texture('paper', ['#F5F0E6', '#ECE3D0'], 12),
      slots: [
        g.slot(0.3, 0.44, 0.62, 0.42, { ...print }, 0),
        g.slot(0.93, 0.12, 0.56, 0.36, print, -2),
        g.slot(1.76, 0.44, 0.58, 0.34, print, 2),
        g.slot(2.72, 0.1, 0.58, 0.36, print, -1.5),
        g.slot(3.66, 0.46, 0.62, 0.34, print, 2),
        g.slot(4.46, 0.42, 0.44, 0.34, print, -2),
      ],
      underlay: [
        ...rings(0.15, 0.25),
        ...rings(2.4, 0.86),
        ...rings(3.9, 0.15),
        ...dashes(g, 0.16, 0.93, 1.22, 0.62, ORANGE, 6, 9),
        ...dashes(g, 1.22, 0.62, 2.16, 0.3, ORANGE, 6, 8),
        ...dashes(g, 2.16, 0.3, 3.0, 0.62, ORANGE, 6, 7),
        ...dashes(g, 3.0, 0.62, 3.6, 0.32, ORANGE, 6, 5),
        ...dashes(g, 3.6, 0.32, 4.5, 0.9, ORANGE, 6, 8),
      ],
      decorations: [
        g.text('caption', 'ROAD LOG · VOL. 03', 0.08, 0.07, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: TEAL, align: 'left', letterSpacing: 6 }),
        g.text('caption', 'The Long\nWay Round', 0.08, 0.11, 0.86, { fontFamily: 'DM Serif Display', fontSize: 150, color: TEAL, align: 'left', lineHeight: 1.0 }),
        g.text('caption', '1,240 km · 9 days · 1 car', 0.08, 0.345, 0.84, { fontFamily: 'Lora', fontSize: 44, italic: true, color: ORANGE, align: 'left' }),
        g.sticker('ph-compass', 0.8, 0.07, 0.1, 0, TEAL),
        ...stop(0.16, 0.93),
        g.text('caption', 'START', 0.22, 0.915, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: TEAL, align: 'left', letterSpacing: 4 }),
        g.text('caption', 'SWIPE →', 0.74, 0.91, 0.22, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#F5F0E6', letterSpacing: 3, pill: { color: TEAL, padding: 14 } }),
        ...stop(1.22, 0.62),
        ...label('STOP 01', 'first coffee,\nworst coffee', '36.27° N  121.80° W', 1.08, 0.7),
        ...stop(2.16, 0.3),
        ...label('STOP 02', 'the diner with\nthe good pie', '35.66° N  121.25° W', 2.12, 0.08),
        g.sticker('fl-1f967', 2.74, 0.56, 0.1, 10),
        ...stop(3.0, 0.62),
        ...label('STOP 03', 'detour, totally\nworth it', '34.95° N  120.43° W', 2.62, 0.68),
        ...stop(3.6, 0.32),
        ...label('STOP 04', 'no signal,\nno complaints', '34.42° N  119.70° W', 3.36, 0.06),
        g.sticker('mountain', 3.18, 0.86, 0.14, 0),
        g.text('caption', 'Home,\neventually.', 4.08, 0.08, 0.86, { fontFamily: 'DM Serif Display', fontSize: 150, color: TEAL, align: 'left', lineHeight: 1.0 }),
        g.text('caption', 'odometer says 1,240. we say not enough.', 4.08, 0.33, 0.8, { fontFamily: 'Lora', fontSize: 36, italic: true, color: ORANGE, align: 'left' }),
        ...stop(4.5, 0.9),
        g.text('caption', 'HOME', 4.56, 0.885, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: TEAL, align: 'left', letterSpacing: 4 }),
        g.sticker('labels-postmark', 4.7, 0.8, 0.22, -6, TEAL),
      ],
    }
  })

const glovebox = idea(['road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/451.jpg', 'road-trip/563.jpg', 'road-trip/551.jpg', 'road-trip/514.jpg', 'road-trip/183.jpg', 'road-trip/757.jpg', 'road-trip/133.jpg', 'road-trip/1072.jpg'], { id: 'road-trip-glovebox-diaries', name: 'Glovebox diaries', tags: ['road-trip', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const INK = '#3D2C2E'
    const pol = { ...POLAROID, filter: 'warm' as const }
    const tape = { frame: 'tape' as const, filter: 'warm' as const, shadow: SOFT_SHADOW }
    const neg = { frame: 'negative' as const, filter: 'warm' as const, shadow: SOFT_SHADOW }
    const inst = { frame: 'instant' as const, borderColor: '#ffffff', filter: 'warm' as const, shadow: SOFT_SHADOW }
    const hand = (text: string, x: number, y: number, w: number, rot: number, color = INK, size = 64) => rotate(g.text('handwritten', text, x, y, w, { fontSize: size, fontWeight: 700, color, lineHeight: 1.0 }), rot)
    const mono = { fontFamily: 'Space Mono', fontSize: 24, color: INK, align: 'left' as const, lineHeight: 1.45 }
    return {
      background: texture('kraft', ['#E9DCC9', '#D8C3A2', '#8A6A45'], 5),
      slots: [
        g.slot(0.1, 0.37, 0.6, 0.48, pol, -3),
        g.slot(1.28, 0.07, 0.42, 0.36, pol, 5),
        g.slot(1.1, 0.55, 0.38, 0.27, tape, -6),
        g.slot(1.64, 0.5, 0.74, 0.27, neg, -3),
        g.slot(2.36, 0.07, 0.44, 0.42, pol, 4),
        g.slot(2.44, 0.6, 0.36, 0.3, tape, -5),
        g.slot(2.84, 0.1, 0.52, 0.32, inst, 6),
        g.slot(3.42, 0.48, 0.26, 0.42, tape, -4),
        g.slot(3.72, 0.6, 0.56, 0.34, pol, 3),
        g.slot(4.42, 0.1, 0.48, 0.24, tape, -3),
      ],
      underlay: [
        rotate(g.shape('torn-strip', 0.03, 0.06, 0.94, 0.25, '#FFCA3A'), -3),
        rotate(g.shape('paper', 0.75, 0.4, 0.42, 0.42, '#FFFDF6'), 5),
        rotate(g.shape('paper', 3.3, 0.1, 0.56, 0.28, '#BFE3FF'), -4),
        rotate(g.shape('torn-strip', 4.3, 0.38, 0.68, 0.24, '#FFCA3A'), 3),
      ],
      decorations: [
        rotate(g.text('caption', 'ROAD TRIP\nDIARIES', 0.06, 0.08, 0.88, { fontFamily: 'Permanent Marker', fontSize: 120, color: INK, lineHeight: 1.0 }), -3),
        rotate(g.text('caption', 'GAS + SNACKS\n--------------\nFUEL      $48.20\nFRIES      $6.50\nGUM        $2.10\nREGRET     $0.00\n--------------\nTOTAL    $56.80', 0.8, 0.44, 0.34, mono), 5),
        hand('swipe →', 0.6, 0.88, 0.36, -4, '#1982C4', 58),
        g.tape(0.4, 0.37, -8),
        hand('aux cord wars:\n[NAME] won', 1.4, 0.83, 0.58, 3),
        g.sticker('fl-1f35f', 1.04, 0.38, 0.14, -10),
        g.sticker('washi-stripe-navy', 1.2, 0.05, 0.22, -20),
        hand('we sang\nevery word', 3.33, 0.13, 0.56, -4, '#6A4C93', 80),
        g.sticker('ph-music-notes', 3.74, 0.38, 0.1, 10, '#6A4C93'),
        g.sticker('scraps-ticket-stub', 2.86, 0.48, 0.22, -12),
        g.sticker('scribbles-curved-arrow', 2.8, 0.68, 0.14, 60, '#FF595E'),
        g.tape(3.55, 0.48, 6),
        g.sticker('fl-26fd', 3.06, 0.8, 0.14, 8),
        rotate(g.text('caption', 'same car\nnext year?', 4.32, 0.41, 0.64, { fontFamily: 'Permanent Marker', fontSize: 88, color: INK, lineHeight: 1.05 }), 3),
        g.sticker('fl-1f699', 4.6, 0.68, 0.24, -4),
        rotate(g.text('caption', 'MILES 1,240 · SNACKS ∞', 4.32, 0.92, 0.62, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK, letterSpacing: 2 }), -2),
        g.sticker('scraps-paper-clip', 4.74, 0.06, 0.12, 20),
      ],
    }
  })

const vacancy = idea(['road-trip/451.jpg', 'road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/183.jpg', 'road-trip/757.jpg', 'road-trip/133.jpg'], { id: 'road-trip-motel-nights', name: 'Motel nights', tags: ['road-trip', 'neon'], slots: 6, slides: 4 }, (g) => {
  const PINK = '#FF4FD8'
  const CYAN = '#3DF5FF'
  const GOLD = '#FFE45C'
  const glow = (color: string, blur = 26) => ({ color, blur, offsetX: 0, offsetY: 0 })
  const neonPhoto = (color: string) => ({ frame: 'line' as const, borderColor: color, cornerRadius: 24, filter: 'cool' as const, shadow: { color, blur: 34, offsetY: 0 } })
  const script = (text: string, x: number, y: number, w: number, size: number, color = PINK) => g.text('caption', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: '#FFF0FB', align: 'left', lineHeight: 1.12, stroke: { color, width: 5 }, shadow: glow(color, 30) })
  return {
    background: gradient(90, [0, '#0B0624'], [0.55, '#22104A'], [1, '#3A0E47']),
    slots: [
      g.slot(0.5, 0.6, 0.8, 0.33, neonPhoto(CYAN), 0),
      g.slot(1.4, 0.48, 0.34, 0.34, neonPhoto(PINK), -3),
      g.slot(1.8, 0.1, 0.64, 0.34, neonPhoto(GOLD), 0),
      g.slot(2.1, 0.55, 0.36, 0.34, neonPhoto(CYAN), 3),
      g.slot(2.62, 0.5, 0.74, 0.34, neonPhoto(PINK), 0),
      g.slot(3.5, 0.52, 0.42, 0.32, neonPhoto(GOLD), 3),
    ],
    underlay: [
      g.shape('rect', 0, 0.965, 4, 0.006, PINK),
      g.shape('rect', 0, 0.03, 4, 0.004, 'rgba(61,245,255,0.55)'),
    ],
    decorations: [
      script('Motel\nNights', 0.08, 0.05, 0.84, 176),
      g.shape('rect', 0.08, 0.44, 0.56, 0.095, 'none', 0, { stroke: { color: CYAN, width: 6 }, cornerRadius: 26 }),
      g.text('date', 'VACANCY', 0.08, 0.448, 0.56, { fontSize: 92, color: '#E9FEFF', letterSpacing: 18, shadow: glow(CYAN) }),
      g.text('caption', 'ROUTE 66 · EXIT 42 · ROOM [12]', 0.08, 0.56, 0.6, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: GOLD, align: 'left', letterSpacing: 2 }),
      g.shape('arrow', 0.08, 0.89, 0.3, 0.04, 'none', 0, { stroke: { color: GOLD, width: 10 } }),
      g.text('caption', 'THIS WAY', 0.08, 0.835, 0.32, { fontFamily: 'Bebas Neue', fontSize: 54, color: '#FFFBE0', align: 'left', letterSpacing: 6, shadow: glow(GOLD, 20) }),
      g.sticker('fl-1f319', 0.78, 0.06, 0.14, -12),
      g.sticker('twinkle', 0.66, 0.2, 0.04, 0, '#ffffff'),
      g.sticker('twinkle', 1.86, 0.62, 0.05, 0, '#ffffff'),
      g.sticker('twinkle', 3.9, 0.44, 0.04, 0, '#ffffff'),
      script('checked in\nat 2am', 1.08, 0.08, 0.66, 84, PINK),
      g.shape('rect', 2.52, 0.08, 0.42, 0.33, 'none', 0, { stroke: { color: GOLD, width: 6 }, cornerRadius: 22 }),
      g.text('date', 'FREE ICE\nCOLOR TV\nPOOL*', 2.52, 0.1, 0.42, { fontSize: 100, color: '#FFFBE0', letterSpacing: 6, lineHeight: 0.98, shadow: glow(GOLD) }),
      g.text('caption', '*pool was closed', 2.52, 0.42, 0.42, { fontFamily: 'Space Mono', fontSize: 22, color: GOLD, letterSpacing: 1 }),
      script('See you at\nthe next exit', 3.07, 0.08, 0.88, 104, CYAN),
      g.text('caption', 'CHECKOUT 11AM · WE LEFT AT 2PM', 3.08, 0.33, 0.86, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: GOLD, align: 'left', letterSpacing: 2 }),
      g.sticker('fl-1f511', 3.12, 0.86, 0.1, -20),
    ],
  }
})

const seventies = idea(['road-trip/655.jpg', 'road-trip/563.jpg', 'road-trip/1013.jpg', 'road-trip/1072.jpg', 'road-trip/451.jpg', 'road-trip/133.jpg', 'road-trip/551.jpg', 'road-trip/757.jpg', 'road-trip/183.jpg', 'summer/643.jpg', 'road-trip/514.jpg'], { id: 'road-trip-slow-roads', name: 'Slow roads', tags: ['road-trip', 'retro'], slots: 11, slides: 6 }, (g) => {
  const BROWN = '#5A2A0C'
  const RUST = '#B5431B'
  const ORANGE = '#E8702A'
  const MUSTARD = '#F2B134'
  const CREAM = '#FFF4DE'
  const card = { frame: 'card' as const, borderColor: CREAM, filter: 'vintage' as const, shadow: SOFT_SHADOW }
  const arch = { mask: { kind: 'arch' as const }, filter: 'vintage' as const, shadow: SOFT_SHADOW }
  const disc = { mask: { kind: 'ellipse' as const }, filter: 'vintage' as const, shadow: SOFT_SHADOW }
  const accent = (text: string, x: number, y: number, w: number, size = 58, color = RUST) => g.text('caption', text, x, y, w, { fontFamily: 'Dancing Script', fontSize: size, fontWeight: 700, color, align: 'left', lineHeight: 1.05 })
  return {
    background: texture('paper', ['#F7E7C6', '#EFD5A6'], 70),
    slots: [
      g.slot(0.3, 0.46, 0.54, 0.44, arch, 0),
      g.slot(0.8, 0.1, 0.56, 0.28, card, 4),
      g.square(1.1, 0.48, 0.4, disc),
      g.slot(1.64, 0.52, 0.66, 0.34, card, -2),
      g.slot(2.38, 0.08, 0.42, 0.42, arch, 0),
      g.slot(2.42, 0.6, 0.3, 0.26, card, -4),
      g.slot(2.86, 0.1, 0.56, 0.3, card, 3),
      g.slot(3.1, 0.54, 0.36, 0.3, card, 4),
      g.slot(3.62, 0.5, 0.68, 0.36, card, -2),
      g.square(4.38, 0.08, 0.36, disc),
      g.slot(4.84, 0.12, 0.56, 0.32, card, 3),
    ],
    underlay: [
      g.shape('rect', 0, 0.885, 6, 0.022, MUSTARD),
      g.shape('rect', 0, 0.91, 6, 0.022, ORANGE),
      g.shape('rect', 0, 0.935, 6, 0.022, RUST),
      g.shape('rect', 0, 0.96, 6, 0.022, BROWN),
      circle(g, 3.12, 0.2, 0.8, 'rgba(242,177,52,0.35)'),
    ],
    decorations: [
      g.text('caption', 'Slow\nRoads', 0.07, 0.04, 0.86, { fontFamily: 'Abril Fatface', fontSize: 210, color: BROWN, align: 'left', lineHeight: 0.95 }),
      accent('a very groovy road trip', 0.07, 0.355, 0.72),
      g.sticker('retro-sunburst', 0.58, 0.3, 0.2, 0, MUSTARD),
      g.sticker('arrow-curve', 0.84, 0.72, 0.13, 30, BROWN),
      g.sticker('retro-cassette', 1.5, 0.07, 0.26, 8),
      accent('road mix, vol. 2', 1.08, 0.4, 0.6, 54, BROWN),
      accent('pit stop,\npeach pie', 2.06, 0.47, 0.34, 60, BROWN),
      g.sticker('retro-daisy', 2.24, 0.86, 0.1, 12),
      g.text('caption', 'Golden\nhour\nclub', 3.46, 0.08, 0.5, { fontFamily: 'Abril Fatface', fontSize: 104, color: RUST, align: 'left', lineHeight: 0.95 }),
      g.sticker('retro-sunset', 3.08, 0.36, 0.18, -6),
      accent("[NAME] drove,\nI DJ'd", 4.38, 0.48, 0.6, 58),
      g.sticker('retro-flower-power', 4.3, 0.76, 0.14, -10),
      g.text('caption', 'Peace,\nlove &\ngas money', 5.07, 0.5, 0.88, { fontFamily: 'Abril Fatface', fontSize: 140, color: BROWN, align: 'left', lineHeight: 0.95 }),
      g.sticker('retro-smiley', 5.68, 0.82, 0.16, 10),
      g.text('caption', "SUMMER '26 · 1,240 MI", 5.07, 0.455, 0.8, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: RUST, align: 'left', letterSpacing: 3 }),
    ],
  }
})

const windowsDown = idea(['road-trip/563.jpg', 'road-trip/1013.jpg', 'road-trip/757.jpg', 'road-trip/655.jpg', 'vacation/215.jpg'], { id: 'road-trip-windows-down', name: 'Windows down', tags: ['road-trip', 'sky'], slots: 5, slides: 3 }, (g) => {
  const shadow = { color: 'rgba(10,40,80,0.45)', blur: 18, offsetX: 0, offsetY: 6 }
  const card = { frame: 'keyline' as const, borderColor: '#ffffff', filter: 'vivid' as const, shadow: DEEP_SHADOW }
  return {
    background: sky('kloofendal_48d_partly_cloudy_puresky', 0.04),
    slots: [
      g.slot(0.08, 0.52, 0.56, 0.4, card, -3),
      g.slot(0.72, 0.36, 0.6, 0.34, card, 4),
      g.slot(1.4, 0.08, 0.46, 0.44, card, 2),
      g.slot(1.7, 0.6, 0.68, 0.32, card, -3),
      g.slot(2.5, 0.44, 0.42, 0.36, card, 4),
    ],
    decorations: [
      g.text('headline', 'Windows\nDown', 0.07, 0.05, 0.86, { fontSize: 230, align: 'left', lineHeight: 0.98, shadow }),
      g.text('caption', 'DENVER → THE COAST · JULY', 0.07, 0.405, 0.6, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#0A3A66', letterSpacing: 2, pill: { color: '#FFE45C', padding: 16 } }),
      g.sticker('sun', 0.76, 0.27, 0.15, 0),
      g.text('caption', 'SWIPE →', 0.74, 0.93, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: '#0A3A66', padding: 12 } }),
      g.text('handwritten', 'volume up,\nworries out', 1.05, 0.74, 0.62, { fontSize: 84, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 0.95, shadow }),
      g.sticker('fl-1f3b6', 1.88, 0.06, 0.12, 10),
      g.text('headline', 'Same road,\nnext summer', 2.07, 0.06, 0.86, { fontSize: 140, align: 'left', lineHeight: 1.0, shadow }),
      g.text('caption', '1,240 MILES · 3 STATES · 0 REGRETS', 2.08, 0.33, 0.84, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#0A3A66', letterSpacing: 2, pill: { color: '#ffffff', padding: 14 } }),
      g.sticker('fl-1f697', 2.56, 0.82, 0.16, 0),
    ],
  }
})

const receipt = idea(['road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/451.jpg', 'road-trip/551.jpg', 'road-trip/133.jpg', 'road-trip/563.jpg'], { id: 'road-trip-pit-stop-receipt', name: 'Pit stop receipt', tags: ['road-trip', 'receipt'], slots: 6, slides: 4 }, (g) => {
  const INK = '#1B1B1B'
  const PAPER = '#FFFDF7'
  const photo = { filter: 'film' as const, cornerRadius: 6, shadow: SOFT_SHADOW }
  const pinned = { frame: 'print' as const, borderColor: PAPER, filter: 'film' as const, shadow: DEEP_SHADOW }
  const mono = (text: string, x: number, y: number, w: number, size = 26, align: 'left' | 'center' = 'left', bold = false) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: bold ? 700 : 400, color: INK, align, lineHeight: 1.4 })
  const big = (text: string, x: number, y: number, w: number, size: number, color = INK) => g.text('headline', text, x, y, w, { fontSize: size, color, lineHeight: 0.95, shadow: null })
  return {
    background: texture('mesh', ['#FFB703', '#FB5607', '#FF5D8F', '#FFD166', '#8338EC'], 9),
    slots: [
      g.slot(0.2, 0.37, 0.6, 0.33, photo, 0),
      g.slot(0.82, 0.08, 0.46, 0.27, pinned, 6),
      g.slot(1.27, 0.2, 0.46, 0.27, photo, 0),
      g.slot(1.76, 0.58, 0.56, 0.3, pinned, -4),
      g.slot(2.44, 0.46, 0.4, 0.3, pinned, 4),
      g.slot(3.08, 0.33, 0.56, 0.3, photo, 0),
    ],
    underlay: [
      g.shape('paper', 0.1, 0.04, 0.8, 0.92, PAPER),
      g.shape('paper', 1.18, 0.1, 0.64, 0.8, PAPER),
      g.shape('paper', 2.92, 0.05, 0.88, 0.9, PAPER),
    ],
    decorations: [
      mono('★ OPEN ROAD CO. ★\nRECEIPT #0001 · 07/14', 0.12, 0.08, 0.76, 24, 'center', true),
      big('TOTAL:\nWORTH IT', 0.12, 0.155, 0.76, 120),
      mono('QTY 4   FRIENDS\nQTY 1   CAR, BORROWED\nQTY ∞   SNACKS', 0.2, 0.72, 0.62, 26),
      ...barcode(g, 0.2, 0.86, 0.36, 0.05, INK),
      mono('SWIPE →', 0.66, 0.865, 0.2, 24, 'left', true),
      g.tape(1.05, 0.08, 8),
      mono('GAS STATION #42', 1.2, 0.13, 0.6, 26, 'center', true),
      mono('COFFEE (BAD)\nJERKY\nSUNSCREEN\nGAS\nVIBES', 1.27, 0.5, 0.4, 25),
      g.text('caption', '3.00\n7.50\n12.00\n48.20\nFREE', 1.5, 0.5, 0.24, { fontFamily: 'Space Mono', fontSize: 25, color: INK, align: 'right', lineHeight: 1.4 }),
      g.shape('rect', 1.27, 0.695, 0.47, 0.003, INK),
      mono('SUBTOTAL', 1.27, 0.71, 0.3, 25, 'left', true),
      g.text('caption', '70.70', 1.5, 0.71, 0.24, { fontFamily: 'Space Mono', fontSize: 25, fontWeight: 700, color: INK, align: 'right' }),
      big('BUDGET:\nEXCEEDED', 2.07, 0.07, 0.8, 150),
      rotate(g.text('caption', 'no notes.', 2.1, 0.34, 0.34, { fontFamily: 'Permanent Marker', fontSize: 56, color: '#FFD166', pill: { color: INK, padding: 18 } }), -4),
      g.sticker('fl-1f35f', 2.14, 0.8, 0.16, -10),
      g.sticker('scribbles-curved-arrow', 2.76, 0.8, 0.14, 70, INK),
      mono('★ OPEN ROAD CO. ★', 2.96, 0.08, 0.8, 24, 'center', true),
      big('THANK YOU,\nCOME AGAIN', 2.96, 0.13, 0.8, 104),
      mono('CHANGE DUE ....... MEMORIES\nPAID WITH ......... GOOD MUSIC\nNEXT TRIP ............ [DATE]', 3.0, 0.66, 0.74, 22),
      ...barcode(g, 3.1, 0.84, 0.52, 0.055, INK),
      g.sticker('labels-seal-starburst', 3.62, 0.24, 0.16, 12, '#FB5607'),
    ],
  }
})

const numbers = idea(['road-trip/563.jpg', 'road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/451.jpg', 'road-trip/1072.jpg', 'road-trip/183.jpg', 'road-trip/551.jpg', 'road-trip/757.jpg', 'road-trip/133.jpg', 'hiking/685.jpg', 'road-trip/514.jpg', 'hiking/287.jpg'], { id: 'road-trip-by-the-numbers', name: 'By the numbers', tags: ['road-trip', 'big-type'], slots: 12, slides: 7 }, (g) => {
  const INK = '#111111'
  const ORANGE = '#FF4D00'
  const bw = { filter: 'bw' as const }
  const stat = (k: number, num: string, label: string, note: string, size = 300) => [
    g.text('headline', num, k + 0.07, 0.04, 0.6, { fontSize: size, color: INK, align: 'left', lineHeight: 0.9, shadow: null }),
    g.text('caption', label, k + 0.08, 0.06 + (size * 0.9) / 1350, 0.6, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: INK, align: 'left', letterSpacing: 4 }),
    g.text('caption', note, k + 0.08, 0.1 + (size * 0.9) / 1350, 0.6, { fontFamily: 'Playfair Display', fontSize: 50, italic: true, color: ORANGE, align: 'left' }),
  ]
  return {
    background: solid('#F4F1EA'),
    slots: [
      g.slot(0.07, 0.56, 0.55, 0.38, bw),
      g.slot(0.72, 0.62, 0.6, 0.3, bw),
      g.slot(1.42, 0.6, 0.5, 0.34, bw),
      g.slot(1.7, 0.08, 0.6, 0.32, bw),
      g.slot(2.06, 0.6, 0.5, 0.34, bw),
      g.slot(2.7, 0.62, 0.6, 0.3, bw),
      g.slot(3.7, 0.08, 0.6, 0.32, bw),
      g.slot(4.06, 0.6, 0.5, 0.34, bw),
      g.slot(4.7, 0.62, 0.6, 0.3, bw),
      g.slot(5.4, 0.6, 0.5, 0.34, bw),
      g.slot(5.7, 0.08, 0.6, 0.32, bw),
      g.slot(6.44, 0.06, 0.48, 0.36, bw),
    ],
    underlay: [g.shape('rect', 0, 0.47, 7, 0.055, ORANGE)],
    decorations: [
      g.text('caption', "SUMMER '26 · [NAMES]", 0.07, 0.05, 0.86, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: INK, align: 'left', letterSpacing: 6 }),
      g.text('headline', 'BY THE\nNUMBERS', 0.07, 0.09, 0.86, { fontSize: 230, color: INK, align: 'left', lineHeight: 0.9, shadow: null }),
      g.text('caption', 'SWIPE →', 0.7, 0.473, 0.24, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#ffffff', letterSpacing: 3 }),
      g.text('caption', '1,024 km of bad singing', 0.07, 0.473, 0.62, { fontFamily: 'Playfair Display', fontSize: 44, italic: true, color: '#ffffff', align: 'left', lineHeight: 1.0 }),
      ...stat(1, '04', 'FRIENDS · 1 AUX CORD', 'it got heated'),
      ...stat(2.3, '17', 'GAS STATION SNACKS', 'regret: zero'),
      ...stat(3, '03', 'STATES CROSSED', 'and one wrong turn'),
      g.text('headline', 'MILE\nAFTER\nMILE', 3.38, 0.575, 0.56, { fontSize: 170, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 0.9, shadow: null, stroke: { color: INK, width: 4 } }),
      ...stat(4.3, '212', 'SONGS SCREAMED', 'mostly the same one', 260),
      ...stat(5, '01', 'FLAT TIRE', "we don't talk about it"),
      g.text('headline', 'SEE YOU\nAT KM 0', 6.07, 0.58, 0.86, { fontSize: 200, color: INK, align: 'left', lineHeight: 0.9, shadow: null }),
      g.text('caption', 'odometer: reset', 6.08, 0.88, 0.6, { fontFamily: 'Playfair Display', fontSize: 50, italic: true, color: ORANGE, align: 'left' }),
    ],
  }
})

const postcards = idea(['road-trip/563.jpg', 'road-trip/655.jpg', 'road-trip/551.jpg', 'hiking/1043.jpg', 'road-trip/757.jpg'], { id: 'road-trip-wish-you-were-here', name: 'Wish you were here', tags: ['road-trip', 'pastel'], slots: 5, slides: 3 }, (g) => {
  const PLUM = '#3B2E5A'
  const CARD = '#FFFDF8'
  const soft = { filter: 'fade' as const }
  const stamp = { frame: 'stamp' as const, borderColor: CARD, filter: 'fade' as const, shadow: SOFT_SHADOW }
  const script = (text: string, x: number, y: number, w: number, size: number) => g.text('caption', text, x, y, w, { fontFamily: 'Dancing Script', fontSize: size, fontWeight: 700, color: PLUM, align: 'left', lineHeight: 1.05 })
  return {
    background: gradient(20, [0, '#FFD6E8'], [0.5, '#E4D9FF'], [1, '#C9F2E7']),
    slots: [
      g.slot(0.13, 0.5, 0.38, 0.38, soft, 0),
      g.slot(0.8, 0.08, 0.46, 0.32, stamp, 6),
      g.slot(1.28, 0.44, 0.5, 0.42, { ...POLAROID, filter: 'fade' as const }, -3),
      g.slot(1.84, 0.6, 0.42, 0.3, stamp, -5),
      g.slot(2.42, 0.54, 0.48, 0.34, { ...POLAROID, filter: 'fade' as const }, 4),
    ],
    underlay: [
      g.shape('rect', 0.1, 0.47, 0.82, 0.44, CARD, 0, { cornerRadius: 10 }),
      g.shape('rect', 0.715, 0.49, 0.004, 0.4, 'rgba(59,46,90,0.25)'),
      ...[0.76, 0.81, 0.86].map((y) => g.shape('rect', 0.56, y, 0.33, 0.003, 'rgba(59,46,90,0.35)')),
      g.shape('rect', 2.08, 0.06, 0.84, 0.42, CARD, 0, { cornerRadius: 10 }),
    ],
    decorations: [
      script('Wish you\nwere here', 0.07, 0.05, 0.86, 150),
      g.text('caption', 'POSTCARDS FROM THE ROAD', 0.07, 0.355, 0.56, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#FFE4F0', letterSpacing: 3, pill: { color: PLUM, padding: 14 } }),
      g.text('caption', 'Dear [NAME],\nthe car smells like\nfries & sunscreen.', 0.53, 0.53, 0.38, { fontFamily: 'Caveat', fontSize: 40, color: PLUM, align: 'left', lineHeight: 1.1 }),
      g.sticker('labels-stamp-sunset', 0.76, 0.5, 0.13, 6),
      g.sticker('labels-postmark', 0.74, 0.63, 0.14, -8, PLUM),
      g.sticker('swipe-hint', 0.8, 0.92, 0.12, 0),
      script('day 3: lost\nthe map, found\na lake', 1.32, 0.07, 0.6, 60),
      g.sticker('heart-sparkle', 1.82, 0.42, 0.1, 10, '#FF7AB6'),
      g.sticker('labels-airmail-label', 1.12, 0.84, 0.2, -6),
      script('See you\nsoon, xo', 2.14, 0.1, 0.5, 120),
      g.text('caption', 'SENT FROM MILE 1,240', 2.15, 0.39, 0.5, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: PLUM, align: 'left', letterSpacing: 3 }),
      g.sticker('labels-stamp-blank', 2.72, 0.1, 0.16, 8),
      g.sticker('labels-cancel-bars', 2.58, 0.17, 0.16, -4, PLUM),
      g.sticker('sparkle', 2.16, 0.62, 0.08, 0, '#FFFFFF'),
    ],
  }
})

export const IDEAS: Idea[] = [highway, longWay, glovebox, vacancy, seventies, windowsDown, receipt, numbers, postcards]

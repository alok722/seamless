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

const highway = idea(['road-trip/563.jpg', 'road-trip/551.jpg', 'road-trip/1072.jpg', 'road-trip/757.jpg', 'road-trip/655.jpg'], { id: 'road-trip-highway-lines', name: 'Highway lines', tags: ['road-trip', 'bold'], slots: 5, slides: 5 }, (g) => {
    const ASPHALT = '#2B2D42'
    const YELLOW = '#FFD60A'
    const RED = '#EF476F'
    const film = { frame: 'film' as const, filter: 'film' as const, shadow: SOFT_SHADOW }
    const card = { frame: 'card' as const, borderColor: '#F1FAEE', filter: 'film' as const, shadow: SOFT_SHADOW }
    const note = { fontFamily: 'Permanent Marker', fontSize: 58, color: ASPHALT, align: 'left' as const, lineHeight: 1.1 }
    return {
      background: gradient(90, [0, '#049DC4'], [0.57, '#8EE3F5'], [0.57, ASPHALT], [1, '#1D1E2E']),
      slots: [
        g.slot(0.07, 0.27, 0.9, 0.62, card, 2),
        g.slot(1.1, 0.05, 0.96, 0.5, film, -2),
        g.slot(1.98, 0.45, 0.92, 0.46, card, 2),
        g.slot(2.82, 0.05, 0.96, 0.5, film, 2),
        g.slot(3.86, 0.44, 1.04, 0.48, card, -2),
      ],
      underlay: [
        circle(g, 2.16, 0.03, 0.46, YELLOW),
        g.shape('rect', 0, 0.565, 5, 0.012, '#F1FAEE'),
        ...Array.from({ length: 16 }, (_, i) => g.shape('rect', 0.05 + i * 0.32, 0.775, 0.16, 0.016, YELLOW)),
        g.shape('rect', 0, 0.955, 5, 0.01, RED),
      ],
      decorations: [
        g.text('date', 'ROAD TRIP', 0.07, 0.035, 0.86, { fontSize: 230, color: ASPHALT, align: 'left', letterSpacing: 4, lineHeight: 0.86 }),
        g.text('caption', 'LA → BIG SUR', 0.07, 0.205, 0.32, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#ffffff', letterSpacing: 2, pill: { color: RED, padding: 14 } }),
        { ...g.sticker('fl-1f697', 0.86, 0.68, 0.18, 0), flipX: true },
        g.sticker('swipe-hint', 0.7, 0.82, 0.14, 0),
        g.text('caption', 'MILE 142:\nsnack emergency', 1.08, 0.62, 0.86, { ...note, color: '#F1FAEE' }),
        g.text('caption', 'MILE 310:\nwrong turn,\nright view', 2.1, 0.07, 0.7, note),
        g.sticker('fl-26fd', 2.6, 0.32, 0.14, 8),
        g.text('caption', 'MILE 487:\nwindows down', 3.0, 0.62, 0.8, { ...note, color: '#F1FAEE' }),
        g.text('date', 'ARE WE\nTHERE YET?', 4.08, 0.05, 0.86, { fontSize: 170, color: ASPHALT, align: 'left', letterSpacing: 3, lineHeight: 0.88 }),
        g.sticker('ph-map-trifold', 3.84, 0.14, 0.12, -8, YELLOW),
        g.sticker('labels-arrow-flag', 4.7, 0.3, 0.16, -6),
      ],
    }
  })

const longWay = idea(['road-trip/563.jpg', 'road-trip/451.jpg', 'hiking/287.jpg', 'road-trip/1072.jpg', 'road-trip/655.jpg', 'road-trip/551.jpg'], { id: 'road-trip-long-way-round', name: 'The long way round', tags: ['road-trip', 'editorial'], slots: 6, slides: 5 }, (g) => {
    const TEAL = '#264653'
    const ORANGE = '#E76F51'
    const print = { frame: 'print' as const, borderColor: '#FFFDF7', filter: 'matte' as const, shadow: SOFT_SHADOW }
    const stop = (x: number, y: number) => [circle(g, x - 0.035, y - 0.028, 0.07, '#F5F0E6', { stroke: { color: ORANGE, width: 8 } }), circle(g, x - 0.014, y - 0.011, 0.028, ORANGE)]
    const line = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Lora', fontSize: 46, italic: true, color: TEAL, align: 'left', lineHeight: 1.15 })
    const rings = (cx: number, cy: number) => [0.9, 0.7, 0.5, 0.3].map((s) => circle(g, cx - s / 2, cy - (s * 0.4), s, 'none', { stroke: { color: 'rgba(38,70,83,0.12)', width: 3 } }))
    return {
      background: texture('paper', ['#F5F0E6', '#ECE3D0'], 12),
      slots: [
        g.slot(0.07, 0.28, 0.88, 0.62, print, -1.5),
        g.slot(0.94, 0.06, 0.9, 0.5, print, -2),
        g.slot(1.7, 0.44, 0.9, 0.48, print, 2),
        g.slot(2.66, 0.06, 0.9, 0.5, print, -1.5),
        g.slot(3.46, 0.42, 0.9, 0.5, print, 2),
        g.slot(4.42, 0.4, 0.52, 0.48, print, -2),
      ],
      underlay: [
        ...rings(0.15, 0.25),
        ...rings(2.4, 0.86),
        ...rings(3.9, 0.15),
        ...dashes(g, 0.16, 0.95, 1.02, 0.62, ORANGE, 6, 8),
        ...dashes(g, 1.02, 0.62, 2.2, 0.26, ORANGE, 6, 10),
        ...dashes(g, 2.2, 0.26, 3.0, 0.8, ORANGE, 6, 8),
        ...dashes(g, 3.0, 0.8, 3.82, 0.22, ORANGE, 6, 8),
        ...dashes(g, 3.82, 0.22, 4.62, 0.95, ORANGE, 6, 9),
      ],
      decorations: [
        g.text('caption', 'The Long\nWay Round', 0.08, 0.04, 0.8, { fontFamily: 'DM Serif Display', fontSize: 128, color: TEAL, align: 'left', lineHeight: 1.0 }),
        g.sticker('ph-compass', 0.8, 0.07, 0.1, 0, TEAL),
        ...stop(0.16, 0.95),
        g.text('caption', 'SWIPE →', 0.72, 0.91, 0.22, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#F5F0E6', letterSpacing: 3, pill: { color: TEAL, padding: 14 } }),
        ...stop(1.02, 0.62),
        line('first coffee,\nworst coffee', 1.08, 0.66, 0.6),
        ...stop(2.2, 0.26),
        ...stop(3.0, 0.8),
        g.text('caption', 'detour, totally\nworth it', 2.66, 0.6, 0.34, { fontFamily: 'Lora', fontSize: 44, italic: true, color: TEAL, align: 'left', lineHeight: 1.15, pill: { color: '#F5F0E6', padding: 10 } }),
        ...stop(3.82, 0.22),
        g.sticker('mountain', 3.12, 0.84, 0.13, 0),
        g.text('caption', 'Home,\neventually.', 4.08, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 128, color: TEAL, align: 'left', lineHeight: 1.0 }),
        g.text('caption', 'odometer says 1,240.\nwe say not enough.', 4.08, 0.255, 0.8, { fontFamily: 'Lora', fontSize: 40, italic: true, color: ORANGE, align: 'left', lineHeight: 1.15 }),
        ...stop(4.62, 0.95),
        g.sticker('labels-postmark', 4.74, 0.3, 0.2, -6, TEAL),
      ],
    }
  })

const glovebox = idea(['road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/563.jpg', 'road-trip/551.jpg', 'road-trip/514.jpg', 'road-trip/1072.jpg'], { id: 'road-trip-glovebox-diaries', name: 'Glovebox diaries', tags: ['road-trip', 'scrapbook'], slots: 6, slides: 5 }, (g) => {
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
        g.slot(0.06, 0.28, 0.8, 0.66, pol, -3),
        g.slot(1.26, 0.05, 0.78, 0.52, pol, 5),
        g.slot(1.86, 0.58, 1.0, 0.36, neg, -3),
        g.slot(2.24, 0.05, 0.82, 0.5, inst, -4),
        g.slot(3.1, 0.45, 0.86, 0.5, pol, 3),
        g.slot(3.96, 0.06, 0.96, 0.4, tape, -3),
      ],
      underlay: [
        rotate(g.shape('torn-strip', 0.03, 0.04, 0.94, 0.21, '#FFCA3A'), -3),
        rotate(g.shape('paper', 3.2, 0.08, 0.6, 0.3, '#BFE3FF'), -4),
        rotate(g.shape('torn-strip', 4.3, 0.5, 0.66, 0.22, '#FFCA3A'), 3),
      ],
      decorations: [
        rotate(g.text('caption', 'ROAD TRIP\nDIARIES', 0.06, 0.055, 0.88, { fontFamily: 'Permanent Marker', fontSize: 104, color: INK, lineHeight: 1.0 }), -3),
        rotate(g.shape('paper', 0.8, 0.5, 0.42, 0.44, '#FFFDF6'), 5),
        rotate(g.text('caption', 'GAS + SNACKS\n--------------\nFUEL      $48.20\nFRIES      $6.50\nGUM        $2.10\nREGRET     $0.00\n--------------\nTOTAL    $56.80', 0.84, 0.53, 0.34, mono), 5),
        hand('swipe →', 0.5, 0.92, 0.32, -4, '#1982C4', 54),
        g.tape(0.4, 0.27, -8),
        hand('aux cord wars:\n[NAME] won', 1.24, 0.66, 0.58, 3),
        g.sticker('fl-1f35f', 1.08, 0.42, 0.14, -10),
        g.sticker('washi-stripe-navy', 1.2, 0.02, 0.22, -20),
        hand('we sang\nevery word', 3.26, 0.13, 0.52, -4, '#6A4C93', 76),
        g.sticker('ph-music-notes', 3.74, 0.34, 0.1, 10, '#6A4C93'),
        g.sticker('fl-26fd', 2.9, 0.82, 0.13, 8),
        rotate(g.text('caption', 'same car\nnext year?', 4.34, 0.53, 0.62, { fontFamily: 'Permanent Marker', fontSize: 80, color: INK, lineHeight: 1.05 }), 3),
        g.sticker('fl-1f699', 4.62, 0.74, 0.22, -4),
        g.sticker('scraps-paper-clip', 4.76, 0.02, 0.12, 20),
      ],
    }
  })

const vacancy = idea(['road-trip/451.jpg', 'road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/757.jpg', 'road-trip/133.jpg'], { id: 'road-trip-motel-nights', name: 'Motel nights', tags: ['road-trip', 'neon'], slots: 5, slides: 4 }, (g) => {
  const PINK = '#FF4FD8'
  const CYAN = '#3DF5FF'
  const GOLD = '#FFE45C'
  const glow = (color: string, blur = 26) => ({ color, blur, offsetX: 0, offsetY: 0 })
  const neonPhoto = (color: string) => ({ frame: 'line' as const, borderColor: color, cornerRadius: 24, filter: 'cool' as const, shadow: { color, blur: 34, offsetY: 0 } })
  const script = (text: string, x: number, y: number, w: number, size: number, color = PINK) => g.text('caption', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: '#FFF0FB', align: 'left', lineHeight: 1.12, stroke: { color, width: 5 }, shadow: glow(color, 30) })
  return {
    background: gradient(90, [0, '#0B0624'], [0.55, '#22104A'], [1, '#3A0E47']),
    slots: [
      g.slot(0.07, 0.34, 0.96, 0.58, neonPhoto(CYAN), 0),
      g.slot(1.12, 0.32, 0.76, 0.58, neonPhoto(PINK), -3),
      g.slot(1.96, 0.06, 0.9, 0.48, neonPhoto(GOLD), 0),
      g.slot(2.58, 0.6, 0.8, 0.33, neonPhoto(CYAN), 2),
      g.slot(3.44, 0.36, 0.5, 0.56, neonPhoto(PINK), 3),
    ],
    underlay: [
      g.shape('rect', 0, 0.965, 4, 0.006, PINK),
      g.shape('rect', 0, 0.03, 4, 0.004, 'rgba(61,245,255,0.55)'),
    ],
    decorations: [
      script('Motel Nights', 0.08, 0.045, 0.84, 130),
      g.shape('rect', 0.08, 0.2, 0.56, 0.095, 'none', 0, { stroke: { color: CYAN, width: 6 }, cornerRadius: 26 }),
      g.text('date', 'VACANCY', 0.08, 0.208, 0.56, { fontSize: 92, color: '#E9FEFF', letterSpacing: 18, shadow: glow(CYAN) }),
      g.sticker('arrow-right', 0.8, 0.85, 0.13, 0, GOLD),
      g.sticker('fl-1f319', 0.76, 0.17, 0.14, -12),
      script('checked in\nat 2am', 1.12, 0.06, 0.7, 84, PINK),
      g.shape('rect', 2.06, 0.6, 0.44, 0.245, 'none', 0, { stroke: { color: GOLD, width: 6 }, cornerRadius: 22 }),
      g.text('date', 'FREE ICE\nCOLOR TV\nPOOL*', 2.06, 0.615, 0.44, { fontSize: 92, color: '#FFFBE0', letterSpacing: 6, lineHeight: 0.98, shadow: glow(GOLD) }),
      g.text('caption', '*pool was closed', 2.06, 0.87, 0.44, { fontFamily: 'Space Mono', fontSize: 22, color: GOLD, letterSpacing: 1 }),
      script('See you at\nthe next exit', 3.07, 0.06, 0.88, 96, CYAN),
      g.sticker('twinkle', 1.94, 0.6, 0.05, 0, '#ffffff'),
      g.sticker('twinkle', 3.0, 0.5, 0.04, 0, '#ffffff'),
      g.sticker('fl-1f511', 3.86, 0.86, 0.1, -20),
    ],
  }
})

const seventies = idea(['road-trip/655.jpg', 'road-trip/563.jpg', 'road-trip/1072.jpg', 'road-trip/451.jpg', 'road-trip/551.jpg', 'summer/643.jpg', 'road-trip/183.jpg', 'road-trip/514.jpg'], { id: 'road-trip-slow-roads', name: 'Slow roads', tags: ['road-trip', 'retro'], slots: 8, slides: 6 }, (g) => {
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
      g.slot(0.07, 0.24, 0.86, 0.63, arch, 0),
      g.slot(1.0, 0.04, 0.9, 0.46, card, 3),
      g.slot(1.62, 0.44, 0.96, 0.43, card, -2),
      g.slot(2.64, 0.04, 0.66, 0.64, arch, 0),
      g.slot(3.36, 0.42, 0.92, 0.45, card, 2),
      g.square(3.42, 0.03, 0.5, disc),
      g.slot(4.32, 0.05, 0.92, 0.48, card, -3),
      g.slot(5.3, 0.44, 0.64, 0.42, card, 3),
    ],
    underlay: [
      g.shape('rect', 0, 0.885, 6, 0.022, MUSTARD),
      g.shape('rect', 0, 0.91, 6, 0.022, ORANGE),
      g.shape('rect', 0, 0.935, 6, 0.022, RUST),
      g.shape('rect', 0, 0.96, 6, 0.022, BROWN),
      circle(g, 3.12, 0.2, 0.8, 'rgba(242,177,52,0.35)'),
    ],
    decorations: [
      g.text('caption', 'Slow Roads', 0.07, 0.035, 0.86, { fontFamily: 'Abril Fatface', fontSize: 140, color: BROWN, align: 'left', lineHeight: 0.95 }),
      accent('a very groovy road trip', 0.08, 0.15, 0.72, 50),
      g.sticker('retro-sunburst', 0.72, 0.13, 0.18, 0, MUSTARD),
      g.sticker('arrow-curve', 0.9, 0.72, 0.12, 30, BROWN),
      g.sticker('retro-cassette', 1.72, 0.36, 0.22, 8),
      accent('pit stop,\npeach pie', 1.06, 0.6, 0.5, 64, BROWN),
      g.text('caption', 'Golden\nhour\nclub', 2.04, 0.05, 0.56, { fontFamily: 'Abril Fatface', fontSize: 104, color: RUST, align: 'left', lineHeight: 0.95 }),
      g.sticker('retro-sunset', 3.12, 0.64, 0.16, -6),
      accent("[NAME] drove,\nI DJ'd", 4.36, 0.6, 0.6, 62),
      g.text('caption', 'Peace,\nlove &\ngas money', 5.28, 0.06, 0.7, { fontFamily: 'Abril Fatface', fontSize: 118, color: BROWN, align: 'left', lineHeight: 0.95 }),
      g.sticker('retro-flower-power', 5.14, 0.66, 0.12, -10),
      g.sticker('retro-smiley', 5.82, 0.34, 0.14, 10),
    ],
  }
})

const windowsDown = idea(['road-trip/563.jpg', 'road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/757.jpg'], { id: 'road-trip-windows-down', name: 'Windows down', tags: ['road-trip', 'sky'], slots: 4, slides: 3 }, (g) => {
  const shadow = { color: 'rgba(10,40,80,0.45)', blur: 18, offsetX: 0, offsetY: 6 }
  const card = { frame: 'keyline' as const, borderColor: '#ffffff', filter: 'vivid' as const, shadow: DEEP_SHADOW }
  return {
    background: sky('kloofendal_48d_partly_cloudy_puresky', 0.04),
    slots: [
      g.slot(0.07, 0.27, 0.88, 0.66, card, -2),
      g.slot(0.94, 0.05, 0.8, 0.5, card, 3),
      g.slot(1.58, 0.44, 0.88, 0.5, card, -3),
      g.slot(2.5, 0.3, 0.44, 0.62, card, 3),
    ],
    decorations: [
      g.text('headline', 'Windows Down', 0.07, 0.04, 0.9, { fontSize: 148, align: 'left', lineHeight: 0.98, shadow }),
      g.text('caption', 'DENVER → THE COAST · JULY', 0.07, 0.18, 0.6, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#0A3A66', letterSpacing: 2, pill: { color: '#FFE45C', padding: 16 } }),
      g.sticker('sun', 0.74, 0.14, 0.15, 0),
      g.text('caption', 'SWIPE →', 0.68, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: '#0A3A66', padding: 12 } }),
      g.text('handwritten', 'volume up,\nworries out', 1.04, 0.64, 0.52, { fontSize: 80, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 0.95, shadow }),
      g.sticker('fl-1f3b6', 1.8, 0.08, 0.12, 10),
      g.text('headline', 'Same road,\nnext summer', 2.07, 0.05, 0.86, { fontSize: 130, align: 'left', lineHeight: 1.0, shadow }),
      g.sticker('fl-1f697', 2.2, 0.32, 0.16, 0),
    ],
  }
})

const receipt = idea(['road-trip/1013.jpg', 'road-trip/655.jpg', 'road-trip/551.jpg', 'road-trip/133.jpg', 'road-trip/563.jpg'], { id: 'road-trip-pit-stop-receipt', name: 'Pit stop receipt', tags: ['road-trip', 'receipt'], slots: 5, slides: 4 }, (g) => {
  const INK = '#1B1B1B'
  const PAPER = '#FFFDF7'
  const photo = { filter: 'film' as const, cornerRadius: 6, shadow: SOFT_SHADOW }
  const pinned = { frame: 'print' as const, borderColor: PAPER, filter: 'film' as const, shadow: DEEP_SHADOW }
  const mono = (text: string, x: number, y: number, w: number, size = 26, align: 'left' | 'center' = 'left', bold = false) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: bold ? 700 : 400, color: INK, align, lineHeight: 1.4 })
  const big = (text: string, x: number, y: number, w: number, size: number, color = INK) => g.text('headline', text, x, y, w, { fontSize: size, color, lineHeight: 0.95, shadow: null })
  return {
    background: texture('mesh', ['#FFB703', '#FB5607', '#FF5D8F', '#FFD166', '#8338EC'], 9),
    slots: [
      g.slot(0.12, 0.18, 0.76, 0.66, photo, 0),
      g.slot(0.96, 0.05, 0.9, 0.5, pinned, 5),
      g.slot(1.58, 0.5, 0.96, 0.44, pinned, -4),
      g.slot(2.46, 0.38, 0.66, 0.54, pinned, 4),
      g.slot(3.16, 0.27, 0.72, 0.42, photo, 0),
    ],
    underlay: [
      g.shape('paper', 0.07, 0.03, 0.86, 0.94, PAPER),
      g.shape('paper', 3.1, 0.04, 0.84, 0.92, PAPER),
    ],
    decorations: [
      big('TOTAL: WORTH IT', 0.12, 0.065, 0.76, 104),
      ...barcode(g, 0.12, 0.88, 0.4, 0.05, INK),
      mono('SWIPE →', 0.66, 0.885, 0.22, 24, 'left', true),
      g.tape(1.4, 0.06, 8),
      big('BUDGET:\nEXCEEDED', 2.07, 0.06, 0.86, 150),
      rotate(g.text('caption', 'no notes.', 2.1, 0.3, 0.34, { fontFamily: 'Permanent Marker', fontSize: 56, color: '#FFD166', pill: { color: INK, padding: 18 } }), -4),
      g.sticker('fl-1f35f', 1.1, 0.62, 0.16, -10),
      g.sticker('scribbles-curved-arrow', 2.74, 0.27, 0.14, 70, INK),
      big('THANK YOU,\nCOME AGAIN', 3.16, 0.08, 0.72, 96),
      mono('GAS ................ 48.20\nCOFFEE (BAD) ......... 3.00\nVIBES ................ FREE\nCHANGE DUE ....... MEMORIES', 3.16, 0.715, 0.74, 22),
      ...barcode(g, 3.2, 0.87, 0.52, 0.05, INK),
      g.sticker('labels-seal-starburst', 3.72, 0.2, 0.16, 12, '#FB5607'),
    ],
  }
})

const numbers = idea(['road-trip/563.jpg', 'road-trip/451.jpg', 'road-trip/1013.jpg', 'road-trip/551.jpg', 'road-trip/183.jpg', 'road-trip/757.jpg', 'hiking/685.jpg'], { id: 'road-trip-by-the-numbers', name: 'By the numbers', tags: ['road-trip', 'big-type'], slots: 7, slides: 7 }, (g) => {
  const INK = '#111111'
  const ORANGE = '#FF4D00'
  const bw = { filter: 'bw' as const }
  const num = (k: number, n: string, size = 300, y = 0.04) => g.text('headline', n, k, y, 0.44, { fontSize: size, color: INK, align: 'left', lineHeight: 0.9, shadow: null })
  const tally = "SUMMER '26 · [NAMES] · SWIPE → · 1,024 KM OF BAD SINGING · 04 FRIENDS, 1 AUX CORD: IT GOT HEATED · 17 GAS STATION SNACKS: REGRET ZERO · 03 STATES CROSSED, ONE WRONG TURN · 212 SONGS SCREAMED, MOSTLY THE SAME ONE · 01 FLAT TIRE: WE DON'T TALK ABOUT IT · ODOMETER: RESET"
  return {
    background: solid('#F4F1EA'),
    slots: [
      g.slot(0.07, 0.32, 1.41, 0.56, bw),
      g.slot(1.52, 0.04, 0.96, 0.56, bw),
      g.slot(2.52, 0.32, 0.96, 0.56, bw),
      g.slot(3.52, 0.04, 0.96, 0.56, bw),
      g.slot(4.52, 0.32, 0.96, 0.56, bw),
      g.slot(5.52, 0.04, 0.96, 0.56, bw),
      g.slot(6.54, 0.04, 0.39, 0.5, bw),
    ],
    underlay: [g.shape('rect', 0, 0.905, 7, 0.06, ORANGE)],
    decorations: [
      g.text('headline', 'BY THE\nNUMBERS', 0.07, 0.035, 0.86, { fontSize: 170, color: INK, align: 'left', lineHeight: 0.9, shadow: null }),
      g.text('caption', tally, 0.08, 0.914, 6.86, { fontFamily: 'Space Mono', fontSize: 44, fontWeight: 700, color: INK, align: 'left' }),
      num(1.07, '04'),
      num(2.07, '17', 300, 0.64),
      num(3.07, '03'),
      num(4.07, '212', 260, 0.66),
      num(5.07, '01'),
      g.text('headline', 'SEE YOU\nAT KM 0', 6.07, 0.62, 0.86, { fontSize: 170, color: INK, align: 'left', lineHeight: 0.9, shadow: null }),
      g.sticker('arrow-right', 0.66, 0.15, 0.14, 0, ORANGE),
      g.sticker('ph-music-notes', 4.64, 0.08, 0.16, -8, ORANGE),
      g.sticker('ph-map-trifold', 3.66, 0.66, 0.16, 6, ORANGE),
      g.sticker('ph-compass', 5.68, 0.66, 0.14, 0, ORANGE),
    ],
  }
})

const postcards = idea(['road-trip/563.jpg', 'road-trip/655.jpg', 'hiking/1043.jpg', 'road-trip/757.jpg'], { id: 'road-trip-wish-you-were-here', name: 'Wish you were here', tags: ['road-trip', 'pastel'], slots: 4, slides: 3 }, (g) => {
  const PLUM = '#3B2E5A'
  const CARD = '#FFFDF8'
  const stamp = { frame: 'stamp' as const, borderColor: CARD, filter: 'fade' as const, shadow: SOFT_SHADOW }
  const script = (text: string, x: number, y: number, w: number, size: number) => g.text('caption', text, x, y, w, { fontFamily: 'Dancing Script', fontSize: size, fontWeight: 700, color: PLUM, align: 'left', lineHeight: 1.05 })
  return {
    background: gradient(20, [0, '#FFD6E8'], [0.5, '#E4D9FF'], [1, '#C9F2E7']),
    slots: [
      g.slot(0.07, 0.22, 0.86, 0.68, stamp, -2),
      g.slot(0.92, 0.05, 0.74, 0.52, { ...POLAROID, filter: 'fade' as const }, 6),
      g.slot(1.6, 0.44, 0.86, 0.5, stamp, -4),
      g.slot(2.52, 0.42, 0.42, 0.52, { ...POLAROID, filter: 'fade' as const }, 4),
    ],
    underlay: [
      g.shape('rect', 1.02, 0.62, 0.54, 0.3, CARD, 0, { cornerRadius: 10 }),
      ...[0.79, 0.84, 0.89].map((y) => g.shape('rect', 1.06, y, 0.46, 0.003, 'rgba(59,46,90,0.35)')),
      g.shape('rect', 2.06, 0.05, 0.88, 0.34, CARD, 0, { cornerRadius: 10 }),
    ],
    decorations: [
      script('Wish you were here', 0.07, 0.045, 0.9, 112),
      g.text('caption', 'Dear [NAME],\nthe car smells like\nfries & sunscreen.', 1.06, 0.64, 0.46, { fontFamily: 'Caveat', fontSize: 40, color: PLUM, align: 'left', lineHeight: 1.1 }),
      g.sticker('labels-stamp-sunset', 0.72, 0.16, 0.14, 6),
      g.sticker('swipe-hint', 0.74, 0.92, 0.12, 0),
      script('day 3: lost\nthe map, found\na lake', 1.7, 0.07, 0.36, 50),
      g.sticker('heart-sparkle', 2.38, 0.36, 0.1, 10, '#FF7AB6'),
      script('See you\nsoon, xo', 2.12, 0.08, 0.5, 100),
      g.text('caption', 'SENT FROM MILE 1,240', 2.13, 0.32, 0.5, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: PLUM, align: 'left', letterSpacing: 3 }),
      g.sticker('labels-stamp-blank', 2.72, 0.08, 0.16, 8),
      g.sticker('labels-cancel-bars', 2.58, 0.15, 0.16, -4, PLUM),
    ],
  }
})

export const IDEAS: Idea[] = [highway, longWay, glovebox, vacancy, seventies, windowsDown, receipt, numbers, postcards]

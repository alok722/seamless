import { ARCH, designed, ELLIPSE, gradient, HEART, keyline, POLAROID, SOFT_SHADOW, blob, round, sky, texture, torn, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string, extra = {}) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill, 0, extra)
const at = (ox: number, oy: number, dx: number, dy: number, deg: number): [number, number] => {
  const r = (deg * Math.PI) / 180
  const px = dx * 1080
  const py = dy * 1350
  return [ox + (px * Math.cos(r) - py * Math.sin(r)) / 1080, oy + (px * Math.sin(r) + py * Math.cos(r)) / 1350]
}

const edit: Idea = {
  occasion: 'birthday',
  samples: ['food/999.jpg', 'summer/64.jpg', 'friends/390.jpg', 'party/407.jpg', 'summer/777.jpg'],
  ...designed({ id: 'birthday-the-edit', name: 'The birthday edit', tags: ['birthday', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const warm = { filter: 'warm' as const }
    const ink = '#2B1E1A'
    const caramel = '#9C6236'
    return {
      background: texture('paper', ['#F8F1EA', '#EADBCB'], 11),
      slots: [
        g.slot(0.27, 0.47, 0.46, 0.45, { ...ARCH, shadow: SOFT_SHADOW, ...warm }),
        g.slot(1.2, 0.13, 1.62, 0.5, { frame: 'matte', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...warm }),
        g.slot(2.08, 0.7, 0.3, 0.22, { ...keyline('#FFFFFF'), shadow: SOFT_SHADOW, ...warm }, -2),
        g.square(2.85, 0.59, 0.33, { ...ELLIPSE, ...warm }),
        g.slot(3.3, 0.52, 0.42, 0.38, { ...keyline('#FFFFFF'), shadow: SOFT_SHADOW, ...warm }, 2),
      ],
      underlay: [
        g.shape('rect', 1.3, 0.19, 1.62, 0.5, '#E5989B'),
        g.shape('line', 0.73, 0.685, 0.6, 0.01, 'none', 0, { stroke: { color: '#D4A373', width: 3 } }),
        circle(g, 2.815, 0.565, 0.4, 'none', { stroke: { color: '#E5989B', width: 4 } }),
        g.shape('rect', 3.38, 0.57, 0.42, 0.38, '#E5989B', 2),
      ],
      decorations: [
        g.text('handwritten', 'a birthday edit', 0.08, 0.045, 0.84, { fontFamily: 'Dancing Script', fontSize: 66, color: caramel }),
        g.text('headline', 'THIRTY\n& THRIVING', 0.06, 0.12, 0.88, { fontFamily: 'Abril Fatface', fontSize: 148, color: ink, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'VOL. 30  ·  JUNE 14', 0.08, 0.38, 0.84, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 8, color: ink }),
        g.text('caption', 'SWIPE  →', 0.76, 0.925, 0.18, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.text('caption', 'Exhibit A: the cake', 1.2, 0.69, 0.8, { fontFamily: 'Playfair Display', italic: true, fontSize: 58, color: ink, align: 'left' }),
        g.text('caption', 'FIG. 01 — THE MAIN EVENT', 1.2, 0.77, 0.6, { fontFamily: 'Montserrat', fontSize: 20, fontWeight: 700, letterSpacing: 6, color: caramel, align: 'left' }),
        g.text('handwritten', 'surrounded by\nmy favourite\npeople', 2.4, 0.71, 0.4, { fontFamily: 'Dancing Script', fontSize: 46, color: caramel, align: 'left', lineHeight: 1.1 }),
        g.text('headline', "Here's to the\nnext chapter.", 3.06, 0.12, 0.88, { fontFamily: 'Abril Fatface', fontSize: 98, color: ink, uppercase: false, lineHeight: 1.08, shadow: null }),
        g.text('caption', '06 · 14 · 2026', 3.08, 0.36, 0.84, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, letterSpacing: 10, color: caramel }),
        g.sticker('twinkle', 0.84, 0.06, 0.07, 0, '#D4A373'),
        g.sticker('twinkle', 0.12, 0.42, 0.05, 0, '#D4A373'),
        g.sticker('ph-cake', 3.8, 0.44, 0.12, 8, caramel),
        g.sticker('heart-outline', 3.16, 0.8, 0.1, -10, '#C9737A'),
      ],
    }
  }),
}

const sprinkle: Idea = {
  occasion: 'birthday',
  samples: ['party/407.jpg', 'food/1080.jpg', 'new-year/660.jpg', 'food/493.jpg', 'food/835.jpg', 'summer/824.jpg', 'friends/390.jpg', 'summer/64.jpg', 'party/56.jpg', 'food/999.jpg'],
  ...designed({ id: 'birthday-sprinkle-overload', name: 'Sprinkle overload', tags: ['birthday', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const v = { filter: 'vivid' as const }
    const pink = '#E0115F'
    const grape = '#5A1FA8'
    const shout = { color: grape, blur: 0, offsetX: 6, offsetY: 6 }
    return {
      background: texture('terrazzo', ['#FFE5EC', '#FF5D8F', '#00BBF9', '#FEE440', '#9B5DE5'], 7),
      slots: [
        g.slot(0.1, 0.43, 0.6, 0.44, { ...POLAROID, ...v }, -3),
        g.square(0.8, 0.53, 0.4, { ...HEART, shadow: SOFT_SHADOW, ...v }),
        g.slot(1.3, 0.38, 0.56, 0.46, { frame: 'instant', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }, 5),
        g.slot(2.1, 0.42, 0.4, 0.26, { ...torn(3), ...v }, -4),
        g.slot(2.5, 0.1, 0.36, 0.28, { frame: 'stamp', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }, 5),
        g.square(2.3, 0.68, 0.3, { ...blob(4), ...v }),
        g.slot(2.8, 0.5, 0.58, 0.4, { ...POLAROID, ...v }, -6),
        g.slot(3.52, 0.08, 0.42, 0.44, { frame: 'corners', borderColor: '#FFFFFF', ...v }, 3),
        g.slot(3.8, 0.62, 0.46, 0.3, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }, 4),
        g.slot(4.36, 0.4, 0.5, 0.3, { frame: 'card', borderColor: '#FFFFFF', ...v }, -3),
      ],
      underlay: [rotate(g.shape('paper', 1.84, 0.17, 0.4, 0.14, '#FEE440'), 8)],
      decorations: [
        rotate(g.text('handwritten', "It's my\nbirthday!", 0.05, 0.1, 0.9, { fontFamily: 'Pacifico', fontSize: 158, color: pink, lineHeight: 1.1, stroke: { color: '#FFFFFF', width: 10 }, shadow: shout }), -5),
        g.sticker('party-hat', 0.58, 0.36, 0.17, 18),
        g.tape(1.0, 0.535, -8),
        g.text('caption', 'swipe for cake →', 0.62, 0.925, 0.32, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#FFFFFF', pill: { color: grape, padding: 14 } }),
        g.sticker('bubbles-round', 1.26, 0.04, 0.4, 0, '#FFFFFF'),
        g.text('handwritten', 'make a\nwish!!', 1.3, 0.11, 0.32, { fontFamily: 'Caveat', fontSize: 72, fontWeight: 700, color: pink, lineHeight: 1 }),
        rotate(g.text('handwritten', 'cake count: 2', 1.88, 0.195, 0.36, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: '#2B2D42' }), 8),
        g.sticker('streamer', 1.86, 0.33, 0.2, -10, '#9B5DE5'),
        g.tape(2.68, 0.09, 6),
        g.sticker('fl-1f9c1', 2.66, 0.38, 0.14, 10),
        g.text('handwritten', 'the gift was\nme showing up', 3.38, 0.6, 0.4, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: '#2B2D42', lineHeight: 1.05, pill: { color: '#FFFFFF', padding: 14 } }),
        g.sticker('washi-confetti', 3.56, 0.04, 0.2, -8),
        g.text('handwritten', 'thanks for all\nthe love xx', 4.05, 0.06, 0.9, { fontFamily: 'Pacifico', fontSize: 112, color: pink, lineHeight: 1.15, stroke: { color: '#FFFFFF', width: 8 }, shadow: shout }),
        g.sticker('scraps-envelope', 4.5, 0.74, 0.24, -6),
        g.sticker('fl-1f381', 4.78, 0.7, 0.14, 10),
        g.sticker('balloon', 4.12, 0.66, 0.2, -8),
      ],
    }
  }),
}

const neon: Idea = {
  occasion: 'birthday',
  samples: ['party/351.jpg', 'party/223.jpg', 'new-year/274.jpg', 'party/395.jpg', 'new-year/579.jpg', 'party/195.jpg', 'new-year/959.jpg'],
  ...designed({ id: 'birthday-neon-cake', name: 'Neon cake', tags: ['birthday', 'neon'], slots: 7, slides: 4 }, (g) => {
    const f = { filter: 'film' as const }
    const pink = '#FF2BD6'
    const cyan = '#22E4FF'
    const glowPink = { frame: 'keyline' as const, borderColor: pink, shadow: { color: pink, blur: 36, offsetY: 0 }, ...f }
    const glowCyan = { frame: 'keyline' as const, borderColor: cyan, shadow: { color: cyan, blur: 36, offsetY: 0 }, ...f }
    const neonText = (color: string) => ({ color: '#FFFFFF', shadow: { color, blur: 28, offsetX: 0, offsetY: 0 } })
    return {
      background: texture('bokeh', ['#0B0620', '#1C0838', '#FF2BD6', '#22E4FF'], 21),
      slots: [
        g.slot(0.1, 0.5, 0.64, 0.4, glowPink, -3),
        g.slot(0.78, 0.13, 0.64, 0.25, glowCyan, 2),
        g.slot(1.16, 0.5, 0.44, 0.4, glowCyan, 4),
        g.slot(1.68, 0.6, 0.6, 0.3, glowPink, -2),
        g.square(2.36, 0.1, 0.3, { ...ELLIPSE, shadow: { color: cyan, blur: 36, offsetY: 0 }, ...f }),
        g.slot(2.72, 0.42, 0.56, 0.36, glowCyan, -3),
        g.slot(3.34, 0.55, 0.5, 0.36, glowPink, 3),
      ],
      underlay: [g.shape('rect', 0.72, 0.08, 0.78, 0.36, 'none', 0, { stroke: { color: pink, width: 5 }, cornerRadius: 40 })],
      decorations: [
        g.text('date', 'BIRTHDAY\nMODE: ON', 0.06, 0.06, 0.66, { fontSize: 190, lineHeight: 0.92, letterSpacing: 4, align: 'left', ...neonText(pink) }),
        g.text('caption', '25 & glowing', 0.08, 0.39, 0.6, { fontFamily: 'Permanent Marker', fontSize: 58, align: 'left', ...neonText(cyan) }),
        g.sticker('arrow-right', 0.82, 0.88, 0.12, 0, cyan),
        g.text('caption', 'SWIPE', 0.78, 0.84, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, letterSpacing: 6, ...neonText(cyan) }),
        g.text('caption', 'blow it out,\nbestie', 1.54, 0.12, 0.44, { fontFamily: 'Permanent Marker', fontSize: 68, lineHeight: 1.1, ...neonText(pink) }),
        g.text('caption', 'CANDLES: TOO MANY', 1.12, 0.925, 0.52, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0620', pill: { color: cyan, padding: 12 } }),
        g.text('date', 'DANCE FLOOR\nCERTIFIED', 2.06, 0.8, 0.9, { fontSize: 96, lineHeight: 0.95, letterSpacing: 3, ...neonText(cyan) }),
        g.text('date', 'SAME TIME\nNEXT YEAR?', 3.06, 0.08, 0.88, { fontSize: 180, lineHeight: 0.92, letterSpacing: 4, ...neonText(pink) }),
        g.sticker('retro-disco-ball', 3.04, 0.6, 0.24, -8),
        g.sticker('fl-1f382', 3.74, 0.42, 0.18, 8),
        g.sticker('retro-chrome-sparkle', 2.66, 0.08, 0.14, 10),
        g.sticker('ph-music-notes', 1.66, 0.36, 0.1, -12, pink),
        g.sticker('sparkle', 0.66, 0.42, 0.06, 0, cyan),
      ],
    }
  }),
}

const farOut: Idea = {
  occasion: 'birthday',
  samples: ['summer/517.jpg', 'party/548.jpg', 'summer/778.jpg', 'summer/64.jpg', 'friends/695.jpg', 'friends/469.jpg', 'summer/824.jpg', 'food/1080.jpg'],
  ...designed({ id: 'birthday-far-out', name: 'Far out', tags: ['birthday', 'retro'], slots: 8, slides: 5 }, (g) => {
    const vin = { filter: 'vintage' as const }
    const plum = '#5B3758'
    const cream = '#FFF8EC'
    const snap = { frame: 'print' as const, borderColor: cream, shadow: SOFT_SHADOW, ...vin }
    const groove = { color: '#F4A259', blur: 0, offsetX: 7, offsetY: 7 }
    return {
      background: gradient(90, [0, '#FFF1D6'], [0.64, '#FFF1D6'], [0.64, '#F4A259'], [0.73, '#F4A259'], [0.73, '#E76F51'], [0.82, '#E76F51'], [0.82, '#BC4B51'], [0.91, '#BC4B51'], [0.91, plum], [1, plum]),
      slots: [
        g.slot(0.12, 0.44, 0.52, 0.48, { ...ARCH, shadow: SOFT_SHADOW, ...vin }),
        g.slot(1.14, 0.1, 0.5, 0.34, snap, -4),
        g.slot(1.52, 0.5, 0.66, 0.4, snap, 3),
        g.square(2.24, 0.5, 0.4, { ...ELLIPSE, shadow: SOFT_SHADOW, ...vin }),
        g.slot(2.7, 0.08, 0.6, 0.36, snap, 3),
        g.slot(3.4, 0.1, 0.46, 0.34, snap, -4),
        g.slot(3.8, 0.52, 0.56, 0.38, snap, -2),
        g.slot(4.46, 0.5, 0.42, 0.34, snap, 4),
      ],
      underlay: [g.sticker('retro-sunburst', 0.44, 0.0, 0.56, 0, '#F4A259')],
      decorations: [
        g.text('headline', "FAR OUT,\nI'M 30", 0.06, 0.07, 0.88, { fontFamily: 'Abril Fatface', fontSize: 150, color: plum, align: 'left', lineHeight: 1.0, shadow: groove }),
        g.text('handwritten', 'birthday edition', 0.08, 0.33, 0.6, { fontFamily: 'Pacifico', fontSize: 56, color: '#C2452D', align: 'left' }),
        rotate(g.sticker('retro-rainbow-wave', 0.72, 0.34, 0.46), -6),
        g.sticker('retro-daisy', 0.6, 0.8, 0.16, 10),
        g.text('caption', 'SWIPE  →', 0.74, 0.925, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: plum, pill: { color: '#FFF1D6', padding: 12 } }),
        g.sticker('retro-flower-power', 1.72, 0.06, 0.2, -8),
        g.text('caption', 'VIBE CHECK:\nPASSED', 1.66, 0.25, 0.32, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, letterSpacing: 3, color: plum, lineHeight: 1.2 }),
        g.text('headline', "groovy\nsince\n'96", 2.08, 0.08, 0.56, { fontFamily: 'Abril Fatface', fontSize: 92, color: plum, uppercase: false, align: 'left', lineHeight: 0.98, shadow: groove }),
        g.sticker('retro-smiley', 2.6, 0.44, 0.13, 12),
        g.text('handwritten', 'peace, love\n& cake', 3.06, 0.46, 0.7, { fontFamily: 'Pacifico', fontSize: 84, color: plum, lineHeight: 1.15, align: 'left' }),
        g.sticker('retro-lava-lamp', 3.12, 0.7, 0.2, -6),
        g.text('headline', 'STAY\nGROOVY', 4.06, 0.06, 0.88, { fontFamily: 'Abril Fatface', fontSize: 160, color: plum, lineHeight: 0.98, shadow: groove }),
        g.text('handwritten', 'thanks for the love', 4.06, 0.37, 0.88, { fontFamily: 'Pacifico', fontSize: 54, color: '#C2452D' }),
        g.sticker('retro-flower-stack', 4.8, 0.3, 0.14, 12),
      ],
    }
  }),
}

const windowFrame = (g: Grid, x: number, y: number, w: number, h: number, ink: string) => [
  g.shape('rect', x - 0.02, y - 0.06, w + 0.04, h + 0.08, '#FFFFFF', 0, { stroke: { color: ink, width: 5 }, cornerRadius: 22 }),
  g.shape('rect', x - 0.02, y - 0.06, w + 0.04, 0.045, ink, 0, { cornerRadius: 18 }),
  circle(g, x + w - 0.11, y - 0.05, 0.025, '#FF4FB4'),
  circle(g, x + w - 0.075, y - 0.05, 0.025, '#FFE36E'),
  circle(g, x + w - 0.04, y - 0.05, 0.025, '#7CF2D6'),
]

const levelUp: Idea = {
  occasion: 'birthday',
  samples: ['friends/390.jpg', 'new-year/959.jpg', 'party/223.jpg', 'party/56.jpg', 'party/407.jpg', 'new-year/660.jpg', 'summer/64.jpg', 'food/493.jpg', 'new-year/828.jpg', 'friends/596.jpg'],
  ...designed({ id: 'birthday-level-up', name: 'Level up', tags: ['birthday', 'y2k'], slots: 10, slides: 6 }, (g) => {
    const cool = { filter: 'cool' as const }
    const ink = '#2A1F7A'
    const hot = '#FF4FB4'
    const chrome = { color: hot, blur: 0, offsetX: 7, offsetY: 7 }
    const mono = (size: number, extra = {}) => ({ fontFamily: 'Space Mono', fontSize: size, fontWeight: 700 as const, color: ink, ...extra })
    const wins: [number, number, number, number, string][] = [
      [0.12, 0.58, 0.62, 0.32, 'me_at_27.jpg'],
      [0.84, 0.14, 0.46, 0.28, 'the_crew.png'],
      [1.8, 0.62, 0.48, 0.28, 'cake_cam.mov'],
      [2.8, 0.14, 0.5, 0.3, 'dance_floor.gif'],
      [3.78, 0.6, 0.5, 0.3, 'besties_v2.jpg'],
      [4.8, 0.14, 0.48, 0.3, 'final_FINAL.png'],
    ]
    return {
      background: texture('mesh', ['#C9C6FF', '#E8F0FF', '#FFC8EE', '#B8F2FF'], 5),
      slots: [
        ...wins.map(([x, y, w, h]) => g.slot(x, y, w, h, { cornerRadius: 10, ...cool })),
        g.square(1.42, 0.08, 0.4, { ...ELLIPSE, shadow: SOFT_SHADOW, ...cool }),
        g.slot(2.34, 0.48, 0.38, 0.34, { frame: 'card', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...cool }, 3),
        g.slot(3.34, 0.54, 0.38, 0.34, { frame: 'card', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...cool }, -3),
        g.slot(4.32, 0.52, 0.4, 0.38, { ...round(80), shadow: SOFT_SHADOW, ...cool }),
      ],
      underlay: [
        ...wins.flatMap(([x, y, w, h]) => windowFrame(g, x, y, w, h, ink)),
        g.shape('rect', 0.08, 0.4, 0.62, 0.04, '#FFFFFF', 0, { stroke: { color: ink, width: 4 }, cornerRadius: 24 }),
        g.shape('rect', 0.09, 0.408, 0.56, 0.024, hot, 0, { cornerRadius: 16 }),
        g.shape('rect', 2.3, 0.06, 0.44, 0.34, '#FFFFFF', -2, { stroke: { color: ink, width: 4 }, cornerRadius: 22 }),
      ],
      decorations: [
        ...wins.map(([x, y, w], i) => g.text('caption', wins[i][4], x, y - 0.054, w * 0.7, mono(20, { color: '#FFFFFF', align: 'left' }))),
        g.text('headline', 'LEVEL 27\nUNLOCKED', 0.06, 0.04, 0.88, { fontSize: 196, color: ink, align: 'left', lineHeight: 1.0, shadow: chrome }),
        g.text('caption', 'LOADING BIRTHDAY... 99%', 0.08, 0.455, 0.7, mono(22, { align: 'left' })),
        g.sticker('retro-chrome-sparkle', 0.72, 0.36, 0.14, 8),
        g.text('caption', 'NEXT ▶', 0.8, 0.93, 0.16, mono(22, { color: '#FFFFFF', pill: { color: ink, padding: 12 } })),
        g.text('caption', 'status:\nthriving', 1.36, 0.47, 0.5, mono(46, { lineHeight: 1.1 })),
        g.sticker('retro-orb-ring', 1.74, 0.34, 0.16, -10),
        g.text('caption', 'WISH.LIST\n[x] cake\n[x] chaos\n[x] cute fit\n[ ] sleep', 2.34, 0.085, 0.4, mono(36, { align: 'left', lineHeight: 1.3 })),
        g.text('headline', 'MAIN\nCHARACTER\nENERGY', 3.4, 0.08, 0.58, { fontSize: 120, color: ink, align: 'left', lineHeight: 1.0, shadow: chrome }),
        g.sticker('retro-y2k-star', 3.86, 0.4, 0.12, 12),
        g.text('caption', '1 new memory\nsaved ✦', 4.06, 0.12, 0.66, mono(48, { align: 'left', lineHeight: 1.15 })),
        g.sticker('retro-orb', 4.6, 0.88, 0.1, 0),
        g.text('headline', 'SEE YOU\nAT 28', 5.06, 0.5, 0.88, { fontSize: 200, color: ink, lineHeight: 1.0, shadow: chrome }),
        g.text('caption', 'thanks for the love, besties', 5.12, 0.84, 0.76, mono(26, { color: '#FFFFFF', pill: { color: hot, padding: 14 } })),
        g.sticker('retro-chrome-sparkle', 5.72, 0.36, 0.16, -8),
        g.sticker('retro-y2k-star', 2.18, 0.86, 0.1, -12),
        g.sticker('ph-star-four', 5.14, 0.42, 0.08, 0, hot),
      ],
    }
  }),
}

const barcode = (g: Grid, x: number, y: number, w: number, h: number, ink: string) =>
  [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 4, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2].reduce<{ at: number; items: ReturnType<Grid['shape']>[] }>(
    (acc, n, i) => ({ at: acc.at + n + 1, items: i % 2 ? acc.items : [...acc.items, g.shape('rect', x + (acc.at / 70) * w, y, (n / 70) * w, h, ink)] }),
    { at: 0, items: [] },
  ).items

const receipt: Idea = {
  occasion: 'birthday',
  samples: ['new-year/660.jpg', 'food/999.jpg', 'party/195.jpg', 'party/395.jpg'],
  ...designed({ id: 'birthday-receipt', name: 'Birthday receipt', tags: ['birthday', 'stationery'], slots: 4, slides: 3 }, (g) => {
    const f = { filter: 'film' as const }
    const ink = '#1F3A34'
    const coral = '#FF6B57'
    const snap = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...f }
    const tilt = -2
    const rx = 0.1
    const ry = 0.05
    const on = (dx: number, dy: number) => at(rx, ry, dx, dy, tilt)
    const mono = (size: number, extra = {}) => ({ fontFamily: 'Space Mono', fontSize: size, color: ink, ...extra })
    const line = (dy: number, text: string, size: number, extra = {}) => rotate(g.text('caption', text, ...on(0.05, dy), 0.5, mono(size, extra)), tilt)
    const tx = 1.36
    const ty = 0.58
    const onTicket = (dx: number, dy: number) => at(tx, ty, dx, dy, -4)
    return {
      background: texture('linen', ['#CDEBDD', '#B5DCCB'], 3),
      slots: [
        g.slot(0.66, 0.5, 0.58, 0.38, snap, 5),
        g.slot(1.3, 0.06, 0.56, 0.42, snap, -3),
        g.slot(2.68, 0.08, 0.22, 0.52, { frame: 'filmstrip', ...f }, 4),
        g.slot(2.12, 0.1, 0.48, 0.38, snap, -4),
      ],
      underlay: [
        rotate(g.shape('paper', rx, ry, 0.6, 0.86, '#FFFFFF'), tilt),
        rotate(g.shape('rect', tx, ty, 0.82, 0.22, coral, 0, { cornerRadius: 18 }), -4),
        circle(g, ...onTicket(-0.035, 0.08), 0.07, '#C4E4D5'),
        circle(g, ...onTicket(0.785, 0.08), 0.07, '#C4E4D5'),
      ],
      decorations: [
        line(0.035, '★ PARTY & CO. ★  NO. 0029', 22),
        rotate(g.text('headline', 'THE\nBIRTHDAY\nRECEIPT', ...on(0.03, 0.07), 0.54, { fontSize: 128, color: ink, lineHeight: 0.95, shadow: null }), tilt),
        line(0.375, '- - - - - - - - - - - - - - -', 26),
        line(0.41, 'CAKE (CHOC) ......... 1\nCANDLES ............ 29\nHUGS .............. LOTS\nBAD DECISIONS ....... 3\nNAPS TAKEN .......... 0', 26, { align: 'left', lineHeight: 1.45 }),
        line(0.62, '- - - - - - - - - - - - - - -', 26),
        line(0.65, 'TOTAL:  1 GREAT YEAR', 32, { fontWeight: 700 }),
        ...barcode(g, ...on(0.12, 0.72), 0.36, 0.06, ink).map((b) => rotate(b, tilt)),
        line(0.8, 'THANK YOU, COME AGAIN', 22, { letterSpacing: 2 }),
        g.tape(0.95, 0.5, -6),
        g.sticker('arrow-curve', 0.78, 0.36, 0.14, 20, coral),
        g.text('caption', 'SWIPE', 0.76, 0.32, 0.2, mono(24, { fontWeight: 700, letterSpacing: 6 })),
        g.tape(1.58, 0.06, 4),
        rotate(g.text('headline', 'ADMIT ONE', ...onTicket(0.05, 0.03), 0.72, { fontSize: 110, color: '#FFF6E9', lineHeight: 1.0, shadow: null }), -4),
        rotate(g.text('caption', 'THE BIRTHDAY PARTY · SAT · 8PM', ...onTicket(0.05, 0.145), 0.72, mono(24, { fontWeight: 700, color: '#FFF6E9', letterSpacing: 2 })), -4),
        g.text('headline', 'NO REFUNDS.\nNO REGRETS.', 2.08, 0.66, 0.86, { fontSize: 116, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'TIP: 100%  ·  SEE YOU AT 30', 2.08, 0.86, 0.62, mono(24, { fontWeight: 700, align: 'left', color: '#FFFFFF', pill: { color: coral, padding: 12 } })),
        g.sticker('scraps-ticket-stub', 2.04, 0.48, 0.16, -10),
        g.sticker('fl-1f382', 2.78, 0.62, 0.14, 8),
      ],
    }
  }),
}

const coverStory: Idea = {
  occasion: 'birthday',
  samples: ['summer/64.jpg', 'party/407.jpg', 'friends/390.jpg', 'party/395.jpg', 'new-year/660.jpg', 'friends/695.jpg'],
  ...designed({ id: 'birthday-cover-story', name: 'Cover story', tags: ['birthday', 'magazine'], slots: 6, slides: 4 }, (g) => {
    const bw = { filter: 'bw' as const }
    const red = '#D7261E'
    const ink = '#141414'
    const lift = { color: 'rgba(0,0,0,0.55)', blur: 18, offsetX: 0, offsetY: 4 }
    return {
      background: texture('paper', ['#F4F1EA', '#E4DED2'], 9),
      slots: [
        g.slot(0.06, 0.06, 1.16, 0.88, bw),
        g.slot(1.3, 0.56, 0.48, 0.34, bw),
        g.slot(1.92, 0.14, 0.42, 0.4, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...bw }, 3),
        g.slot(2.42, 0.56, 0.4, 0.32, bw),
        g.slot(2.88, 0.42, 0.36, 0.48, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...bw }, -3),
        g.slot(3.32, 0.52, 0.52, 0.38, bw),
      ],
      underlay: [g.shape('rect', 1.86, 0, 0.52, 1, red), g.shape('rect', 1.3, 0.215, 0.5, 0.006, red)],
      decorations: [
        g.text('headline', 'BIRTHDAY', 0.06, 0.02, 0.88, { fontFamily: 'DM Serif Display', fontSize: 196, color: red, lineHeight: 1.0, uppercase: true, shadow: { color: 'rgba(0,0,0,0.25)', blur: 12, offsetX: 0, offsetY: 4 } }),
        g.text('caption', 'THE 29 ISSUE', 0.1, 0.2, 0.3, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF', pill: { color: red, padding: 12 } }),
        g.text('caption', 'EXCLUSIVE', 0.1, 0.56, 0.5, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 8, color: '#FFFFFF', align: 'left', shadow: lift }),
        g.text('caption', 'she finally\nblew them out', 0.1, 0.6, 0.6, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 72, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: lift }),
        g.text('caption', 'PLUS: the cake, ranked', 0.1, 0.78, 0.6, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'left', shadow: lift }),
        g.text('caption', 'SWIPE TO READ →', 0.66, 0.925, 0.28, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: ink, pill: { color: '#FFFFFF', padding: 12 } }),
        g.text('headline', 'Inside', 1.28, 0.07, 0.6, { fontFamily: 'DM Serif Display', fontSize: 130, color: ink, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('caption', '02   The cake\n04   The crew\n07   The afterparty', 1.3, 0.25, 0.56, { fontFamily: 'Playfair Display', fontSize: 40, color: ink, align: 'left', lineHeight: 1.6 }),
        g.text('caption', 'FIG. A — THE CROWD GOES MILD', 1.3, 0.915, 0.56, { fontFamily: 'Space Mono', fontSize: 18, color: ink, align: 'left' }),
        g.text('caption', 'BEHIND THE CANDLES', 1.9, 0.6, 0.44, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF' }),
        g.text('headline', '“', 2.38, 0.0, 0.3, { fontFamily: 'DM Serif Display', fontSize: 260, color: red, align: 'left', shadow: null }),
        g.text('caption', 'Twenty-nine is\njust twenty-eight\nwith better taste.', 2.42, 0.2, 0.56, { fontFamily: 'Playfair Display', italic: true, fontSize: 60, color: ink, align: 'left', lineHeight: 1.15 }),
        g.text('caption', '— THE BIRTHDAY GIRL, P. 07', 2.42, 0.46, 0.5, { fontFamily: 'Space Mono', fontSize: 18, color: red, fontWeight: 700, align: 'left' }),
        g.text('headline', 'NEXT ISSUE:\nTHIRTY', 3.06, 0.08, 0.88, { fontFamily: 'DM Serif Display', fontSize: 132, color: red, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'SUBSCRIBE FOR CAKE UPDATES', 3.06, 0.38, 0.88, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, letterSpacing: 5, color: ink }),
        g.text('caption', '№ 29  ·  JUNE 2026', 3.32, 0.925, 0.52, { fontFamily: 'Space Mono', fontSize: 20, color: ink, align: 'left' }),
      ],
    }
  }),
}

const wishes: Idea = {
  occasion: 'birthday',
  samples: ['summer/777.jpg', 'summer/643.jpg', 'food/835.jpg', 'summer/778.jpg', 'summer/900.jpg', 'summer/845.jpg', 'friends/469.jpg', 'summer/646.jpg', 'friends/695.jpg', 'food/999.jpg', 'friends/390.jpg', 'friends/596.jpg'],
  ...designed({ id: 'birthday-seven-wishes', name: 'Seven wishes', tags: ['birthday', 'sky'], slots: 12, slides: 7 }, (g) => {
    const fade = { filter: 'fade' as const }
    const pol = { ...POLAROID, ...fade }
    const glow = { color: 'rgba(60,20,60,0.45)', blur: 16, offsetX: 0, offsetY: 4 }
    const photos: [number, number, number, number, number][] = [
      [0.16, 0.44, 0.6, 0.38, -3],
      [1.1, 0.44, 0.4, 0.34, 4],
      [1.56, 0.46, 0.36, 0.3, -5],
      [2.06, 0.46, 0.44, 0.36, -3],
      [2.7, 0.44, 0.48, 0.36, 5],
      [3.3, 0.46, 0.36, 0.32, -4],
      [3.7, 0.44, 0.42, 0.36, 3],
      [4.12, 0.44, 0.62, 0.42, -2],
      [4.78, 0.44, 0.32, 0.26, 6],
      [5.18, 0.46, 0.36, 0.3, -4],
      [5.58, 0.44, 0.38, 0.36, 4],
      [6.26, 0.44, 0.48, 0.26, 3],
    ]
    const list = ['more road\ntrips', 'cake for\nbreakfast', 'say yes\nmore often', 'finally learn\nto surf', 'keep these\nones close']
    return {
      background: sky('belfast_sunset_puresky', 0.12),
      slots: photos.map(([x, y, w, h, r]) => g.slot(x, y, w, h, pol, r)),
      underlay: [g.shape('line', 0, 0.395, 7, 0.01, 'none', 0, { stroke: { color: 'rgba(255,255,255,0.85)', width: 3 } })],
      decorations: [
        ...photos.map(([x, , w], i) => g.sticker('scraps-paper-clip', x + w / 2 - 0.025, 0.37, 0.08, i % 2 ? 8 : -8, '#FFFFFF')),
        g.text('headline', 'SEVEN\nWISHES', 0.06, 0.02, 0.88, { fontSize: 236, color: '#FFFFFF', lineHeight: 0.84, shadow: glow }),
        g.text('handwritten', 'for my 24th lap around the sun', 0.04, 0.325, 0.92, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 58, color: '#FFFFFF', shadow: glow }),
        g.sticker('swipe-hint', 0.8, 0.84, 0.14, 0),
        ...list.flatMap((wish, i) => [
          g.text('date', `WISH NO. ${i + 1}`, i + 1.08, 0.05, 0.84, { fontSize: 54, letterSpacing: 10, shadow: glow }),
          g.text('handwritten', wish, i + 1.06, 0.11, 0.88, { fontFamily: 'Pacifico', fontSize: 90, color: '#FFFFFF', lineHeight: 1.05, shadow: glow }),
        ]),
        g.sticker('fl-1f388', 1.92, 0.8, 0.16, -8),
        g.sticker('fl-1f388', 3.94, 0.82, 0.14, 10),
        g.sticker('fl-1f388', 5.9, 0.8, 0.16, -6),
        g.sticker('fl-1f382', 2.42, 0.84, 0.14, 6),
        g.sticker('sparkles', 4.7, 0.08, 0.1, 0),
        g.text('date', 'WISHES 6 & 7', 6.08, 0.05, 0.84, { fontSize: 54, letterSpacing: 10, shadow: glow }),
        g.text('handwritten', 'those stay\na secret', 6.06, 0.11, 0.88, { fontFamily: 'Pacifico', fontSize: 90, color: '#FFFFFF', lineHeight: 1.05, shadow: glow }),
        g.text('headline', 'SEE YOU\nAT 25', 6.06, 0.79, 0.88, { fontSize: 96, lineHeight: 0.95, color: '#FFFFFF', shadow: glow }),
      ],
    }
  }),
}

export const IDEAS: Idea[] = [edit, sprinkle, neon, farOut, levelUp, receipt, coverStory, wishes]

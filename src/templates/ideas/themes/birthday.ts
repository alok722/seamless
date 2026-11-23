import { ARCH, designed, ELLIPSE, gradient, HEART, keyline, POLAROID, SOFT_SHADOW, round, sky, texture, torn, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string, extra = {}) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill, 0, extra)
const at = (ox: number, oy: number, dx: number, dy: number, deg: number): [number, number] => {
  const r = (deg * Math.PI) / 180
  const px = dx * 1080
  const py = dy * 1350
  return [ox + (px * Math.cos(r) - py * Math.sin(r)) / 1080, oy + (px * Math.sin(r) + py * Math.cos(r)) / 1350]
}

const edit = idea(
  'birthday',
  ['summer/64.jpg', 'summer/777.jpg', 'food/999.jpg', 'friends/390.jpg', 'party/407.jpg'],
  designed({ id: 'birthday-the-edit', name: 'The birthday edit', tags: ['birthday', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const warm = { filter: 'warm' as const }
    const ink = '#2B1E1A'
    const caramel = '#9C6236'
    return {
      background: texture('paper', ['#F8F1EA', '#EADBCB'], 11),
      slots: [
        g.slot(0.07, 0.3, 0.78, 0.66, { ...ARCH, shadow: SOFT_SHADOW, ...warm }),
        g.slot(0.92, 0.63, 0.62, 0.32, { ...keyline('#FFFFFF'), shadow: SOFT_SHADOW, ...warm }, -3),
        g.slot(1.1, 0.07, 1.5, 0.5, { frame: 'matte', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...warm }),
        g.square(2.6, 0.5, 0.54, { ...ELLIPSE, ...warm }),
        g.slot(3.3, 0.42, 0.62, 0.52, { ...keyline('#FFFFFF'), shadow: SOFT_SHADOW, ...warm }, 2),
      ],
      underlay: [
        g.shape('rect', 1.18, 0.13, 1.5, 0.5, '#E5989B'),
        circle(g, 2.57, 0.476, 0.6, 'none', { stroke: { color: '#E5989B', width: 4 } }),
        g.shape('rect', 3.37, 0.47, 0.6, 0.5, '#E5989B', 2),
      ],
      decorations: [
        g.text('headline', 'THIRTY\n& THRIVING', 0.06, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 140, color: ink, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'SWIPE  →', 0.68, 0.925, 0.18, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.text('caption', 'Exhibit A: the cake', 1.62, 0.64, 0.6, { fontFamily: 'Playfair Display', italic: true, fontSize: 56, color: ink, align: 'left' }),
        g.text('handwritten', 'surrounded by\nmy favourite\npeople', 2.16, 0.7, 0.42, { fontFamily: 'Dancing Script', fontSize: 56, color: caramel, align: 'left', lineHeight: 1.1 }),
        g.text('headline', "Here's to the\nnext chapter.", 3.06, 0.1, 0.88, { fontFamily: 'Abril Fatface', fontSize: 98, color: ink, uppercase: false, lineHeight: 1.08, shadow: null }),
        g.sticker('twinkle', 0.86, 0.04, 0.07, 0, '#D4A373'),
        g.sticker('twinkle', 3.88, 0.3, 0.06, 0, '#D4A373'),
        g.sticker('ph-cake', 3.06, 0.32, 0.12, -8, caramel),
        g.sticker('heart-outline', 3.1, 0.84, 0.1, -10, '#C9737A'),
      ],
    }
  }),
)

const sprinkle = idea(
  'birthday',
  ['new-year/660.jpg', 'summer/64.jpg', 'food/493.jpg', 'food/835.jpg', 'friends/390.jpg', 'food/1080.jpg', 'food/999.jpg', 'summer/824.jpg'],
  designed({ id: 'birthday-sprinkle-overload', name: 'Sprinkle overload', tags: ['birthday', 'scrapbook'], slots: 8, slides: 5 }, (g) => {
    const v = { filter: 'vivid' as const }
    const pink = '#E0115F'
    const grape = '#5A1FA8'
    const shout = { color: grape, blur: 0, offsetX: 6, offsetY: 6 }
    return {
      background: texture('terrazzo', ['#FFE5EC', '#FF5D8F', '#00BBF9', '#FEE440', '#9B5DE5'], 7),
      slots: [
        g.slot(0.07, 0.35, 0.86, 0.62, { ...POLAROID, ...v }, -3),
        g.square(0.86, 0.05, 0.5, { ...HEART, shadow: SOFT_SHADOW, ...v }),
        g.slot(1.06, 0.5, 0.72, 0.46, { ...POLAROID, ...v }, 4),
        g.slot(1.84, 0.1, 0.64, 0.42, { ...torn(3), ...v }, -4),
        g.slot(2.14, 0.54, 0.76, 0.42, { ...POLAROID, ...v }, -5),
        g.slot(2.9, 0.07, 0.54, 0.44, { frame: 'stamp', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }, 5),
        g.slot(3.46, 0.48, 0.7, 0.46, { frame: 'instant', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }, 3),
        g.slot(4.28, 0.44, 0.66, 0.5, { frame: 'card', borderColor: '#FFFFFF', ...v }, -3),
      ],
      underlay: [rotate(g.shape('paper', 2.46, 0.16, 0.4, 0.14, '#FEE440'), 8)],
      decorations: [
        rotate(g.text('handwritten', "It's my\nbirthday!", 0.05, 0.04, 0.78, { fontFamily: 'Pacifico', fontSize: 140, color: pink, lineHeight: 1.1, stroke: { color: '#FFFFFF', width: 10 }, shadow: shout }), -5),
        g.sticker('party-hat', 0.8, 0.28, 0.17, 18),
        g.tape(1.42, 0.49, -8),
        g.text('caption', 'swipe for cake →', 0.6, 0.925, 0.32, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#FFFFFF', pill: { color: grape, padding: 14 } }),
        g.sticker('bubbles-round', 1.4, 0.04, 0.4, 0, '#FFFFFF'),
        g.text('handwritten', 'make a\nwish!!', 1.44, 0.11, 0.32, { fontFamily: 'Caveat', fontSize: 72, fontWeight: 700, color: pink, lineHeight: 1 }),
        rotate(g.text('handwritten', 'cake count: 2', 2.48, 0.185, 0.36, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: '#2B2D42' }), 8),
        g.tape(3.16, 0.06, 6),
        g.sticker('fl-1f9c1', 2.84, 0.46, 0.14, 10),
        g.text('handwritten', 'the gift was\nme showing up', 3.5, 0.2, 0.4, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: '#2B2D42', lineHeight: 1.05, pill: { color: '#FFFFFF', padding: 14 } }),
        g.text('handwritten', 'thanks for all\nthe love xx', 4.05, 0.06, 0.9, { fontFamily: 'Pacifico', fontSize: 112, color: pink, lineHeight: 1.15, stroke: { color: '#FFFFFF', width: 8 }, shadow: shout }),
        g.sticker('fl-1f381', 4.8, 0.36, 0.14, 10),
        g.sticker('balloon', 4.04, 0.28, 0.18, -8),
      ],
    }
  }),
)

const neon = idea(
  'birthday',
  ['party/395.jpg', 'new-year/274.jpg', 'party/195.jpg', 'new-year/959.jpg', 'new-year/579.jpg', 'party/351.jpg'],
  designed({ id: 'birthday-neon-cake', name: 'Neon cake', tags: ['birthday', 'neon'], slots: 6, slides: 4 }, (g) => {
    const f = { filter: 'film' as const }
    const pink = '#FF2BD6'
    const cyan = '#22E4FF'
    const glowPink = { frame: 'keyline' as const, borderColor: pink, shadow: { color: pink, blur: 36, offsetY: 0 }, ...f }
    const glowCyan = { frame: 'keyline' as const, borderColor: cyan, shadow: { color: cyan, blur: 36, offsetY: 0 }, ...f }
    const neonText = (color: string) => ({ color: '#FFFFFF', shadow: { color, blur: 28, offsetX: 0, offsetY: 0 } })
    return {
      background: texture('bokeh', ['#0B0620', '#1C0838', '#FF2BD6', '#22E4FF'], 21),
      slots: [
        g.slot(0.06, 0.35, 0.84, 0.6, glowPink, -2),
        g.slot(0.86, 0.05, 0.7, 0.28, glowCyan, 2),
        g.slot(1.08, 0.4, 0.44, 0.54, glowCyan, 3),
        g.slot(1.6, 0.5, 0.84, 0.44, glowPink, -2),
        g.slot(2.5, 0.08, 0.9, 0.44, glowCyan, 2),
        g.slot(3.2, 0.46, 0.7, 0.5, glowPink, 3),
      ],
      decorations: [
        g.text('date', 'BIRTHDAY\nMODE: ON', 0.06, 0.04, 0.72, { fontSize: 170, lineHeight: 0.92, letterSpacing: 4, align: 'left', ...neonText(pink) }),
        g.text('caption', 'SWIPE →', 0.7, 0.915, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0620', pill: { color: cyan, padding: 12 } }),
        g.text('caption', 'blow it out,\nbestie', 1.6, 0.06, 0.4, { fontFamily: 'Permanent Marker', fontSize: 64, lineHeight: 1.1, ...neonText(pink) }),
        g.text('caption', 'CANDLES: TOO MANY', 1.6, 0.3, 0.4, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#0B0620', pill: { color: cyan, padding: 12 } }),
        g.text('date', 'DANCE FLOOR\nCERTIFIED', 2.46, 0.62, 0.62, { fontSize: 96, lineHeight: 0.95, letterSpacing: 3, ...neonText(cyan) }),
        g.text('date', 'SAME TIME\nNEXT YEAR?', 3.42, 0.08, 0.54, { fontSize: 118, lineHeight: 0.92, letterSpacing: 3, ...neonText(pink) }),
        g.sticker('retro-disco-ball', 2.96, 0.68, 0.22, -8),
        g.sticker('fl-1f382', 3.78, 0.36, 0.16, 8),
        g.sticker('retro-chrome-sparkle', 2.38, 0.02, 0.14, 10),
        g.sticker('ph-music-notes', 1.46, 0.38, 0.1, -12, pink),
      ],
    }
  }),
)

const farOut = idea(
  'birthday',
  ['summer/64.jpg', 'summer/517.jpg', 'friends/695.jpg', 'friends/469.jpg', 'party/548.jpg', 'summer/778.jpg', 'summer/824.jpg'],
  designed({ id: 'birthday-far-out', name: 'Far out', tags: ['birthday', 'retro'], slots: 7, slides: 5 }, (g) => {
    const vin = { filter: 'vintage' as const }
    const plum = '#5B3758'
    const cream = '#FFF8EC'
    const snap = { frame: 'print' as const, borderColor: cream, shadow: SOFT_SHADOW, ...vin }
    const groove = { color: '#F4A259', blur: 0, offsetX: 7, offsetY: 7 }
    return {
      background: gradient(90, [0, '#FFF1D6'], [0.64, '#FFF1D6'], [0.64, '#F4A259'], [0.73, '#F4A259'], [0.73, '#E76F51'], [0.82, '#E76F51'], [0.82, '#BC4B51'], [0.91, '#BC4B51'], [0.91, plum], [1, plum]),
      slots: [
        g.slot(0.07, 0.33, 0.84, 0.64, { ...ARCH, shadow: SOFT_SHADOW, ...vin }),
        g.slot(0.86, 0.05, 0.66, 0.42, snap, -4),
        g.slot(1.48, 0.5, 0.84, 0.44, snap, 3),
        g.square(2.66, 0.05, 0.6, { ...ELLIPSE, shadow: SOFT_SHADOW, ...vin }),
        g.slot(2.38, 0.56, 0.68, 0.4, snap, -3),
        g.slot(3.3, 0.36, 0.82, 0.56, snap, -2),
        g.slot(4.3, 0.38, 0.62, 0.54, snap, 4),
      ],
      underlay: [g.sticker('retro-sunburst', 0.44, 0.0, 0.56, 0, '#F4A259')],
      decorations: [
        g.text('headline', "FAR OUT,\nI'M 30", 0.06, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 150, color: plum, align: 'left', lineHeight: 1.0, shadow: groove }),
        g.sticker('retro-daisy', 0.02, 0.84, 0.16, 10),
        g.text('caption', 'SWIPE  →', 0.66, 0.93, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: plum, pill: { color: '#FFF1D6', padding: 12 } }),
        g.text('headline', "groovy\nsince '96", 1.6, 0.06, 0.6, { fontFamily: 'Abril Fatface', fontSize: 100, color: plum, uppercase: false, align: 'left', lineHeight: 0.98, shadow: groove }),
        g.text('caption', 'VIBE CHECK: PASSED', 1.62, 0.3, 0.5, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, letterSpacing: 3, color: plum, align: 'left' }),
        g.sticker('retro-flower-power', 2.2, 0.22, 0.18, -8),
        g.sticker('retro-smiley', 3.16, 0.44, 0.13, 12),
        g.text('handwritten', 'peace, love\n& cake', 3.3, 0.06, 0.7, { fontFamily: 'Pacifico', fontSize: 84, color: plum, lineHeight: 1.15, align: 'left' }),
        g.sticker('retro-lava-lamp', 4.1, 0.74, 0.2, -6),
        g.text('headline', 'STAY\nGROOVY', 4.06, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 150, color: plum, lineHeight: 0.98, shadow: groove }),
      ],
    }
  }),
)

const windowFrame = (g: Grid, x: number, y: number, w: number, h: number, ink: string) => [
  g.shape('rect', x - 0.02, y - 0.06, w + 0.04, h + 0.08, '#FFFFFF', 0, { stroke: { color: ink, width: 5 }, cornerRadius: 22 }),
  g.shape('rect', x - 0.02, y - 0.06, w + 0.04, 0.045, ink, 0, { cornerRadius: 18 }),
  circle(g, x + w - 0.11, y - 0.05, 0.025, '#FF4FB4'),
  circle(g, x + w - 0.075, y - 0.05, 0.025, '#FFE36E'),
  circle(g, x + w - 0.04, y - 0.05, 0.025, '#7CF2D6'),
]

const levelUp = idea(
  'birthday',
  ['new-year/660.jpg', 'friends/390.jpg', 'party/407.jpg', 'new-year/828.jpg', 'friends/596.jpg', 'summer/64.jpg', 'party/223.jpg'],
  designed({ id: 'birthday-level-up', name: 'Level up', tags: ['birthday', 'y2k'], slots: 7, slides: 6 }, (g) => {
    const cool = { filter: 'cool' as const }
    const ink = '#2A1F7A'
    const hot = '#FF4FB4'
    const chrome = { color: hot, blur: 0, offsetX: 7, offsetY: 7 }
    const mono = (size: number, extra = {}) => ({ fontFamily: 'Space Mono', fontSize: size, fontWeight: 700 as const, color: ink, ...extra })
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...cool }
    const wins: [number, number, number, number][] = [
      [0.06, 0.34, 0.86, 0.6],
      [1.12, 0.1, 0.86, 0.5],
      [2.46, 0.1, 0.9, 0.46],
      [4.5, 0.1, 1.08, 0.5],
    ]
    const win = (i: number) => g.slot(...wins[i], { cornerRadius: 10, ...cool })
    return {
      background: texture('mesh', ['#C9C6FF', '#E8F0FF', '#FFC8EE', '#B8F2FF'], 5),
      slots: [
        win(0),
        win(1),
        g.slot(1.56, 0.58, 0.8, 0.38, card, 3),
        win(2),
        g.slot(3.46, 0.56, 0.86, 0.4, card, -3),
        win(3),
        g.slot(4.42, 0.64, 0.6, 0.33, { ...round(60), shadow: SOFT_SHADOW, ...cool }, 2),
      ],
      underlay: [
        ...wins.flatMap(([x, y, w, h]) => windowFrame(g, x, y, w, h, ink)),
        g.shape('rect', 3.48, 0.06, 0.46, 0.4, '#FFFFFF', -2, { stroke: { color: ink, width: 4 }, cornerRadius: 22 }),
      ],
      decorations: [
        g.text('headline', 'LEVEL 27\nUNLOCKED', 0.06, 0.02, 0.88, { fontSize: 160, color: ink, align: 'left', lineHeight: 1.0, shadow: chrome }),
        g.sticker('retro-chrome-sparkle', 0.9, 0.22, 0.16, 8),
        g.text('caption', 'NEXT ▶', 0.74, 0.92, 0.16, mono(22, { color: '#FFFFFF', pill: { color: hot, padding: 12 } })),
        g.text('caption', 'status:\nthriving', 1.1, 0.64, 0.44, mono(44, { align: 'left', lineHeight: 1.1 })),
        g.text('headline', 'MAIN\nCHARACTER\nENERGY', 2.44, 0.62, 0.56, { fontSize: 104, color: ink, align: 'left', lineHeight: 1.0, shadow: chrome }),
        g.text('caption', 'WISH.LIST\n[x] cake\n[x] chaos\n[x] cute fit\n[ ] sleep', 3.52, 0.09, 0.4, mono(36, { align: 'left', lineHeight: 1.3 })),
        g.sticker('retro-y2k-star', 3.3, 0.5, 0.12, 12),
        g.text('headline', 'SEE YOU\nAT 28', 5.06, 0.6, 0.88, { fontSize: 190, color: ink, lineHeight: 1.0, shadow: chrome }),
        g.sticker('retro-orb', 5.7, 0.2, 0.14, 0),
        g.sticker('ph-star-four', 4.96, 0.58, 0.08, 0, hot),
      ],
    }
  }),
)

const barcode = (g: Grid, x: number, y: number, w: number, h: number, ink: string) =>
  [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 4, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2].reduce<{ at: number; items: ReturnType<Grid['shape']>[] }>(
    (acc, n, i) => ({ at: acc.at + n + 1, items: i % 2 ? acc.items : [...acc.items, g.shape('rect', x + (acc.at / 70) * w, y, (n / 70) * w, h, ink)] }),
    { at: 0, items: [] },
  ).items

const receipt = idea(
  'birthday',
  ['party/395.jpg', 'food/999.jpg', 'new-year/660.jpg', 'party/195.jpg'],
  designed({ id: 'birthday-receipt', name: 'Birthday receipt', tags: ['birthday', 'stationery'], slots: 4, slides: 3 }, (g) => {
    const f = { filter: 'film' as const }
    const ink = '#1F3A34'
    const coral = '#FF6B57'
    const snap = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...f }
    const tilt = -2
    const rx = 1.14
    const ry = 0.08
    const on = (dx: number, dy: number) => at(rx, ry, dx, dy, tilt)
    const mono = (size: number, extra = {}) => ({ fontFamily: 'Space Mono', fontSize: size, color: ink, ...extra })
    return {
      background: texture('linen', ['#CDEBDD', '#B5DCCB'], 3),
      slots: [
        g.slot(0.06, 0.27, 1.02, 0.66, snap, -2),
        g.slot(1.76, 0.05, 0.78, 0.52, snap, -3),
        g.slot(1.72, 0.6, 0.66, 0.36, snap, 4),
        g.slot(2.62, 0.06, 0.32, 0.6, { frame: 'filmstrip', ...f }, 4),
      ],
      underlay: [rotate(g.shape('paper', rx, ry, 0.56, 0.6, '#FFFFFF'), tilt)],
      decorations: [
        g.text('headline', 'THE BIRTHDAY\nRECEIPT', 0.06, 0.035, 0.88, { fontSize: 112, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'SWIPE →', 0.74, 0.895, 0.2, mono(24, { fontWeight: 700, color: '#FFFFFF', pill: { color: coral, padding: 12 } })),
        rotate(g.text('caption', '★ PARTY & CO. ★ NO. 0029\n- - - - - - - - - - - - -\nCAKE (CHOC) ......... 1\nCANDLES ............ 29\nHUGS .............. LOTS\nBAD DECISIONS ....... 3\nNAPS TAKEN .......... 0\n- - - - - - - - - - - - -\nTOTAL: 1 GREAT YEAR', ...on(0.04, 0.05), 0.48, mono(30, { align: 'left', lineHeight: 1.5 })), tilt),
        ...barcode(g, ...on(0.1, 0.42), 0.36, 0.07, ink).map((b) => rotate(b, tilt)),
        g.tape(1.42, 0.06, 4),
        g.tape(2.05, 0.58, -6),
        g.text('headline', 'NO REFUNDS.\nNO REGRETS.', 2.42, 0.7, 0.56, { fontSize: 92, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'TIP: 100% · SEE YOU AT 30', 2.42, 0.86, 0.54, mono(22, { fontWeight: 700, align: 'left', color: '#FFFFFF', pill: { color: coral, padding: 12 } })),
        g.sticker('scraps-ticket-stub', 1.2, 0.72, 0.22, -10),
        g.sticker('fl-1f382', 2.84, 0.6, 0.14, 8),
        g.sticker('fl-1f389', 0.86, 0.06, 0.14, 10),
      ],
    }
  }),
)

const coverStory = idea(
  'birthday',
  ['summer/64.jpg', 'party/395.jpg', 'friends/390.jpg', 'new-year/660.jpg', 'friends/695.jpg'],
  designed({ id: 'birthday-cover-story', name: 'Cover story', tags: ['birthday', 'magazine'], slots: 5, slides: 4 }, (g) => {
    const bw = { filter: 'bw' as const }
    const red = '#D7261E'
    const ink = '#141414'
    const lift = { color: 'rgba(0,0,0,0.55)', blur: 18, offsetX: 0, offsetY: 4 }
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...bw }
    return {
      background: texture('paper', ['#F4F1EA', '#E4DED2'], 9),
      slots: [
        g.slot(0.06, 0.06, 1.16, 0.88, bw),
        g.slot(1.28, 0.44, 0.62, 0.5, bw),
        g.slot(1.9, 0.08, 0.62, 0.46, print, 3),
        g.slot(2.44, 0.52, 0.7, 0.44, bw),
        g.slot(3.22, 0.42, 0.72, 0.52, print, -3),
      ],
      underlay: [g.shape('rect', 1.86, 0, 0.52, 1, red), g.shape('rect', 1.3, 0.37, 0.5, 0.006, red)],
      decorations: [
        g.text('headline', 'BIRTHDAY', 0.06, 0.02, 0.88, { fontFamily: 'DM Serif Display', fontSize: 196, color: red, lineHeight: 1.0, uppercase: true, shadow: { color: 'rgba(0,0,0,0.25)', blur: 12, offsetX: 0, offsetY: 4 } }),
        g.text('caption', 'she finally\nblew them out', 0.1, 0.62, 0.6, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 76, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: lift }),
        g.text('caption', 'SWIPE TO READ →', 0.66, 0.9, 0.28, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: ink, pill: { color: '#FFFFFF', padding: 12 } }),
        g.text('caption', 'Inside\n02 The cake\n04 The crew\n07 The afterparty', 1.3, 0.07, 0.54, { fontFamily: 'Playfair Display', fontSize: 46, color: ink, align: 'left', lineHeight: 1.5 }),
        g.text('headline', '“', 2.52, 0.0, 0.3, { fontFamily: 'DM Serif Display', fontSize: 260, color: red, align: 'left', shadow: null }),
        g.text('caption', 'Twenty-nine is\njust twenty-eight\nwith better taste.', 2.58, 0.2, 0.42, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: ink, align: 'left', lineHeight: 1.15 }),
        g.text('headline', 'NEXT ISSUE:\nTHIRTY', 3.06, 0.06, 0.88, { fontFamily: 'DM Serif Display', fontSize: 132, color: red, lineHeight: 1.0, shadow: null }),
        g.sticker('retro-sparkle-burst', 1.1, 0.82, 0.16, 0, red),
        g.sticker('scribbles-heart', 3.02, 0.44, 0.13, 10, red),
        g.sticker('scribbles-underline', 3.3, 0.16, 0.4, -2, red),
      ],
    }
  }),
)

const wishes = idea(
  'birthday',
  ['summer/777.jpg', 'summer/643.jpg', 'food/835.jpg', 'summer/778.jpg', 'summer/900.jpg', 'friends/469.jpg', 'summer/845.jpg', 'friends/390.jpg', 'friends/695.jpg'],
  designed({ id: 'birthday-seven-wishes', name: 'Seven wishes', tags: ['birthday', 'sky'], slots: 9, slides: 7 }, (g) => {
    const fade = { filter: 'fade' as const }
    const pol = { ...POLAROID, ...fade }
    const glow = { color: 'rgba(60,20,60,0.5)', blur: 16, offsetX: 0, offsetY: 4 }
    const photos: [number, number, number, number, number][] = [
      [0.08, 0.3, 0.82, 0.66, -2],
      [0.94, 0.36, 0.7, 0.5, 4],
      [1.7, 0.3, 0.64, 0.56, -4],
      [2.42, 0.34, 0.74, 0.6, 3],
      [3.24, 0.3, 0.64, 0.52, -3],
      [3.94, 0.36, 0.78, 0.58, 2],
      [4.78, 0.3, 0.62, 0.52, -4],
      [5.46, 0.36, 0.72, 0.58, 3],
      [6.24, 0.3, 0.66, 0.46, -2],
    ]
    const wish = (text: string, x: number) => g.text('handwritten', text, x, 0.06, 0.88, { fontFamily: 'Pacifico', fontSize: 80, color: '#FFFFFF', lineHeight: 1.05, shadow: glow })
    return {
      background: sky('belfast_sunset_puresky', 0.12),
      slots: photos.map(([x, y, w, h, r]) => g.slot(x, y, w, h, pol, r)),
      underlay: [g.shape('line', 0, 0.26, 7, 0.01, 'none', 0, { stroke: { color: 'rgba(255,255,255,0.85)', width: 3 } })],
      decorations: [
        ...photos.map(([x, y, w]) => g.shape('rect', x + w / 2 - 0.012, 0.25, 0.024, y - 0.22, '#F3E3C8', 0, { cornerRadius: 6, stroke: { color: '#B9A27E', width: 2 } })),
        g.text('headline', 'SEVEN WISHES', 0.06, 0.05, 0.88, { fontSize: 170, color: '#FFFFFF', lineHeight: 1, shadow: glow }),
        g.sticker('swipe-hint', 0.78, 0.86, 0.14, 0),
        wish('1. more road trips', 1.06),
        wish('2. cake for breakfast', 2.06),
        wish('3. finally learn to surf', 4.06),
        wish('4–7: those stay a secret', 6.06),
        g.text('headline', 'SEE YOU AT 25', 6.08, 0.8, 0.84, { fontSize: 110, lineHeight: 1, color: '#FFFFFF', shadow: glow }),
        g.sticker('fl-1f388', 1.56, 0.84, 0.14, -8),
        g.sticker('fl-1f382', 3.3, 0.84, 0.13, 6),
        g.sticker('fl-1f388', 5.3, 0.84, 0.14, 10),
        g.sticker('sparkles', 3.44, 0.08, 0.1, 0),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [edit, sprinkle, neon, farOut, levelUp, receipt, coverStory, wishes]

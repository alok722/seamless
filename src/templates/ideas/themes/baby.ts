import { ARCH, designed, ELLIPSE, gradient, HEART, POLAROID, SOFT_SHADOW, blob, round, sky, solid, texture, torn, type Grid } from '../../designed/dsl'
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

const helloTiny = idea(
  'baby',
  ['baby/1066.jpg', 'baby/1001.jpg', 'valentines/696.jpg', 'baby/822.jpg', 'baby/146.jpg', 'baby/838.jpg'],
  designed({ id: 'baby-hello-tiny', name: 'Hello, tiny', tags: ['baby', 'bold'], slots: 6, slides: 4 }, (g) => {
    const v = { filter: 'vivid' as const }
    const ink = '#2E3A59'
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const cx = 1.1
    const cy = 0.58
    const on = (dx: number, dy: number) => at(cx, cy, dx, dy, -3)
    return {
      background: gradient(0, [0, '#FFD6E0'], [0.175, '#FFD6E0'], [0.175, '#C1F0DC'], [0.475, '#C1F0DC'], [0.475, '#FFEF9F'], [0.825, '#FFEF9F'], [0.825, '#A0C4FF'], [1, '#A0C4FF']),
      slots: [
        g.slot(0.05, 0.42, 1.0, 0.56, { ...blob(5), shadow: SOFT_SHADOW, ...v }),
        g.slot(0.94, 0.06, 0.82, 0.46, card, 3),
        g.square(1.94, 0.06, 0.6, { ...ELLIPSE, shadow: SOFT_SHADOW, ...v }),
        g.square(1.8, 0.54, 0.5, { ...HEART, ...v }),
        g.slot(2.4, 0.56, 0.78, 0.4, card, -4),
        g.slot(3.1, 0.06, 0.82, 0.44, card, -3),
      ],
      underlay: [
        circle(g, 2.56, 0.04, 0.36, 'rgba(255,255,255,0.35)'),
        circle(g, 3.5, 0.66, 0.4, 'rgba(255,255,255,0.35)'),
        rotate(g.shape('rect', cx, cy, 0.62, 0.32, '#FFFFFF', 0, { cornerRadius: 28 }), -3),
      ],
      decorations: [
        g.text('headline', 'HELLO\nWORLD', 0.07, 0.05, 0.88, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 196, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('handwritten', 'meet Ava', 0.08, 0.335, 0.7, { fontFamily: 'Pacifico', fontSize: 72, color: '#FFFFFF', align: 'left', shadow: { color: ink, blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('caption', 'say hi  →', 0.74, 0.93, 0.2, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        rotate(g.text('caption', 'June 14, 2026', ...on(0.02, 0.05), 0.58, { fontFamily: 'Poppins', fontSize: 62, fontWeight: 700, color: ink }), -3),
        rotate(g.text('caption', '7:42 AM  ·  7 LB 2 OZ\n20 INCHES OF CUTE', ...on(0.02, 0.15), 0.58, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, letterSpacing: 2, color: '#E5537A', lineHeight: 1.4 }), -3),
        g.sticker('heart', 2.3, 0.5, 0.12, -12, '#FF7FA3'),
        g.sticker('retro-flower-power', 2.66, 0.1, 0.2, 10),
        g.text('headline', 'OUR WHOLE\nHEART', 3.2, 0.54, 0.74, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 116, color: ink, lineHeight: 1.0, shadow: null }),
        g.sticker('fl-1f37c', 3.3, 0.8, 0.14, -12),
        g.sticker('fl-1f9f8', 3.54, 0.76, 0.18, 6),
        g.sticker('hearts-trio', 3.76, 0.8, 0.14, 8, '#FF7FA3'),
      ],
    }
  }),
)

const introducing = idea(
  'baby',
  ['baby/838.jpg', 'baby/1001.jpg', 'valentines/365.jpg', 'baby/1066.jpg'],
  designed({ id: 'baby-introducing', name: 'Introducing', tags: ['baby', 'editorial'], slots: 4, slides: 3 }, (g) => {
    const f = { filter: 'fade' as const }
    const slate = '#4A4E69'
    const rose = '#8C6F6A'
    return {
      background: texture('linen', ['#FAF6F1', '#EFE6DC'], 4),
      slots: [
        g.slot(0.1, 0.3, 0.8, 0.63, { ...ARCH, shadow: SOFT_SHADOW, ...f }),
        g.slot(0.96, 0.06, 0.9, 0.56, { frame: 'matte', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...f }, 2),
        g.square(1.8, 0.58, 0.48, { ...ELLIPSE, ...f }),
        g.slot(2.36, 0.4, 0.58, 0.54, { frame: 'line', borderColor: slate, ...f }),
      ],
      underlay: [
        circle(g, 1.776, 0.561, 0.528, 'none', { stroke: { color: '#C9ADA7', width: 3 } }),
        g.shape('line', 0.36, 0.265, 0.28, 0.01, 'none', 0, { stroke: { color: '#C9ADA7', width: 2 } }),
      ],
      decorations: [
        g.text('handwritten', 'introducing', 0.08, 0.04, 0.84, { fontFamily: 'Dancing Script', fontSize: 70, color: rose }),
        g.text('headline', 'Olive Mae', 0.06, 0.12, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 140, color: slate, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.sticker('twinkle', 0.475, 0.25, 0.05, 0, '#C9ADA7'),
        g.text('caption', 'swipe gently  →', 0.5, 0.945, 0.44, { fontFamily: 'Lora', italic: true, fontSize: 28, color: slate, align: 'right' }),
        g.text('caption', 'JUNE 14, 2026  ·  7:42 AM\nPORTLAND, OREGON', 1.04, 0.68, 0.7, { fontFamily: 'Lora', fontSize: 24, letterSpacing: 4, color: slate, lineHeight: 1.6 }),
        g.text('handwritten', 'ten fingers,\nten toes, all heart', 1.04, 0.79, 0.7, { fontFamily: 'Dancing Script', fontSize: 52, color: rose, lineHeight: 1.1 }),
        g.text('handwritten', "and just like that,\nwe're three", 2.08, 0.08, 0.84, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 84, color: slate, lineHeight: 1.1 }),
        g.sticker('ph-moon-stars', 2.1, 0.3, 0.11, -8, '#9A8C98'),
        g.sticker('heart-outline', 2.2, 0.5, 0.1, 0, '#C9ADA7'),
        g.sticker('ph-baby', 2.8, 0.29, 0.09, 0, '#9A8C98'),
      ],
    }
  }),
)

const weekOne = idea(
  'baby',
  ['baby/1066.jpg', 'valentines/365.jpg', 'photo-dump/691.jpg', 'anniversary/129.jpg', 'baby/822.jpg', 'baby/1001.jpg', 'baby/838.jpg'],
  designed({ id: 'baby-week-one', name: 'Week one diary', tags: ['baby', 'scrapbook'], slots: 7, slides: 5 }, (g) => {
    const w = { filter: 'warm' as const }
    const ink = '#5E548E'
    const pol = { ...POLAROID, ...w }
    const note = (text: string, x: number, y: number, width: number, rot: number, size = 50) => rotate(g.text('handwritten', text, x, y, width, { fontFamily: 'Caveat', fontWeight: 700, fontSize: size, color: ink, lineHeight: 1.05 }), rot)
    return {
      background: texture('paper', ['#FFF9F0', '#F3E6D3'], 13),
      slots: [
        g.slot(0.08, 0.3, 0.98, 0.6, pol, 3),
        g.slot(1.6, 0.06, 0.72, 0.48, { frame: 'corners', borderColor: '#FFFFFF', ...w }, 4),
        g.slot(1.14, 0.52, 0.7, 0.42, pol, -3),
        g.slot(1.9, 0.6, 0.66, 0.36, { ...torn(6), ...w }, -4),
        g.slot(2.62, 0.5, 0.78, 0.46, pol, 5),
        g.slot(3.3, 0.06, 0.76, 0.48, pol, -4),
        g.slot(4.14, 0.44, 0.78, 0.5, pol, -3),
      ],
      underlay: [rotate(g.shape('paper', 0.08, 0.04, 0.84, 0.2, '#FFB5A7'), -2), rotate(g.shape('torn-strip', 4.12, 0.06, 0.82, 0.3, '#B8E0D2'), 2)],
      decorations: [
        rotate(g.text('headline', 'Week One', ...at(0.08, 0.04, 0.02, 0.025, -2), 0.8, { fontFamily: 'Abril Fatface', fontSize: 168, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }), -2),
        g.tape(0.56, 0.3, -4),
        g.text('caption', 'SWIPE →', 0.74, 0.935, 0.2, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, letterSpacing: 3, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.sticker('scraps-sticky-yellow', 1.12, 0.05, 0.42, -4),
        note('Day 1: perfect\nDay 2: grandparents\nDay 3: who needs\nsleep?', 1.16, 0.1, 0.34, -4, 42),
        g.tape(1.48, 0.52, 3),
        note('Day 4: first bath (chaos)\nDay 5: 37 photos of one foot\nDay 6: dad mastered\nthe swaddle', 2.38, 0.08, 0.58, 3, 46),
        g.sticker('fl-1f986', 2.4, 0.4, 0.12, 10),
        g.tape(3.0, 0.5, -6),
        g.tape(3.68, 0.06, 5),
        g.sticker('scraps-sticky-mint', 3.46, 0.6, 0.32, 4),
        note('hours slept:\n9 (total)', 3.5, 0.66, 0.28, 4, 48),
        g.text('headline', 'best week\never', 4.12, 0.09, 0.82, { fontFamily: 'Abril Fatface', fontSize: 120, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.tape(4.5, 0.44, -5),
        g.sticker('hearts-trio', 4.78, 0.86, 0.14, 10, '#FF8C7A'),
        g.sticker('fl-1f9f8', 3.98, 0.86, 0.12, -8),
      ],
    }
  }),
)

const goodnight = idea(
  'baby',
  ['baby/1066.jpg', 'valentines/365.jpg', 'photo-dump/691.jpg', 'holidays/232.jpg', 'anniversary/1004.jpg', 'pets/1062.jpg'],
  designed({ id: 'baby-goodnight-moon', name: 'Goodnight, moon', tags: ['baby', 'night'], slots: 6, slides: 4 }, (g) => {
    const m = { filter: 'matte' as const }
    const cream = '#FFF4D6'
    const lilac = '#C8B6FF'
    const moonGlow = { color: 'rgba(255,226,154,0.55)', blur: 40, offsetY: 0 }
    const soft = { shadow: moonGlow, ...m }
    return {
      background: sky('qwantani_night_puresky', 0.22),
      slots: [
        g.slot(0.06, 0.36, 0.9, 0.6, { ...ELLIPSE, ...soft }),
        g.slot(1.16, 0.06, 0.58, 0.62, { ...ARCH, ...soft }),
        g.slot(1.7, 0.56, 0.76, 0.4, { ...round(40), ...soft }),
        g.slot(2.4, 0.08, 0.8, 0.42, { ...round(40), ...soft }),
        g.slot(2.52, 0.54, 0.62, 0.42, { ...round(40), ...soft }),
        g.square(3.4, 0.06, 0.5, { ...ELLIPSE, ...soft }),
      ],
      underlay: [g.shape('ellipse', 0.04, 0.344, 0.94, 0.632, 'none', 0, { stroke: { color: '#FFE29A', width: 3 } }), circle(g, 3.37, 0.036, 0.56, 'none', { stroke: { color: '#FFE29A', width: 3 } })],
      decorations: [
        g.text('headline', 'Goodnight,\nlittle moon', 0.07, 0.04, 0.88, { fontFamily: 'DM Serif Display', fontSize: 130, color: cream, uppercase: false, align: 'left', lineHeight: 1.0, shadow: { color: 'rgba(0,0,0,0.4)', blur: 18, offsetX: 0, offsetY: 4 } }),
        g.text('handwritten', "Ava's first night home", 0.08, 0.255, 0.84, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 56, color: lilac, align: 'left' }),
        g.sticker('fl-1f319', 0.82, 0.24, 0.28, -12),
        g.sticker('arrow-right', 0.84, 0.88, 0.1, 0, cream),
        g.text('handwritten', '3am feeds &\nquiet stars', 1.12, 0.74, 0.5, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: cream, lineHeight: 1.05 }),
        g.text('handwritten', 'counting tiny\ntoes, not sheep', 1.8, 0.12, 0.56, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 62, color: cream, align: 'left', lineHeight: 1.05 }),
        g.sticker('fl-2b50', 1.82, 0.36, 0.08, 12),
        g.sticker('fl-1f4a4', 2.24, 0.34, 0.12, 8),
        g.text('headline', 'sweet dreams,\nlittle one', 3.06, 0.56, 0.88, { fontFamily: 'DM Serif Display', fontSize: 104, color: cream, uppercase: false, lineHeight: 1.05, shadow: { color: 'rgba(0,0,0,0.4)', blur: 18, offsetX: 0, offsetY: 4 } }),
        g.text('caption', '06 · 14 · 2026', 3.06, 0.84, 0.88, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 10, color: lilac }),
        g.sticker('ph-moon-stars', 3.22, 0.4, 0.1, -10, '#FFE29A'),
        g.sticker('fl-2601-fe0f', 3.74, 0.42, 0.14, 0),
      ],
    }
  }),
)

const nowArriving = idea(
  'baby',
  ['baby/1066.jpg', 'baby/838.jpg', 'vacation/364.jpg'],
  designed({ id: 'baby-now-arriving', name: 'Now arriving', tags: ['baby', 'stationery'], slots: 3, slides: 3 }, (g) => {
    const c = { filter: 'cool' as const }
    const navy = '#1D2B53'
    const sun = '#FFC93C'
    const mono = (size: number, extra = {}) => ({ fontFamily: 'Space Mono', fontSize: size, fontWeight: 700 as const, color: navy, align: 'left' as const, ...extra })
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...c }
    const pass = { x: 1.06, y: 0.56, w: 0.96, h: 0.33 }
    return {
      background: gradient(90, [0, '#BFE0FF'], [1, '#EEF6FF']),
      slots: [
        g.slot(0.06, 0.34, 0.9, 0.62, { ...round(18), shadow: SOFT_SHADOW, ...c }),
        g.slot(0.9, 0.05, 0.9, 0.44, print, -2),
        g.slot(1.88, 0.05, 1.02, 0.5, print, 3),
      ],
      underlay: [
        g.shape('rect', pass.x, pass.y, pass.w, pass.h, '#FFFFFF', 0, { cornerRadius: 30 }),
        g.shape('rect', pass.x, pass.y, pass.w, 0.075, navy, 0, { cornerRadius: 30 }),
        g.shape('rect', pass.x, pass.y + 0.04, pass.w, 0.035, navy),
        circle(g, pass.x + pass.w - 0.035, pass.y + 0.16, 0.07, '#D6EAFF'),
      ],
      decorations: [
        g.text('date', 'NOW\nARRIVING', 0.07, 0.04, 0.88, { fontSize: 200, color: navy, align: 'left', lineHeight: 0.86, letterSpacing: 4, shadow: null }),
        g.sticker('labels-luggage-tag', 0.74, 0.07, 0.16, 12),
        g.text('caption', 'SWIPE TO BOARD →', 0.56, 0.925, 0.36, mono(20, { color: '#FFFFFF', align: 'center', pill: { color: navy, padding: 12 } })),
        g.text('caption', 'BOARDING PASS · FLIGHT BB-01', pass.x + 0.05, pass.y + 0.022, 0.7, mono(22, { color: '#FFFFFF', letterSpacing: 3 })),
        g.sticker('plane', pass.x + pass.w - 0.12, pass.y + 0.006, 0.08, 0),
        g.text('caption', 'PASSENGER: OLIVE MAE HART\nFROM: THE STORK · TO: OUR ARMS\nDATE: 14 JUN 26 · GATE: L&D 4\nSEAT: FRONT ROW, FOREVER\nARRIVED 7:42 AM · ON TIME', pass.x + 0.05, pass.y + 0.11, 0.8, mono(24, { lineHeight: 1.75 })),
        g.text('date', 'WELCOME\nABOARD', 2.06, 0.6, 0.88, { fontSize: 170, color: navy, lineHeight: 0.86, letterSpacing: 4, shadow: null }),
        g.text('caption', 'duration: forever · no layovers', 2.17, 0.85, 0.66, mono(22, { color: navy, align: 'center', pill: { color: sun, padding: 14 } })),
        g.sticker('cloud', 1.1, 0.88, 0.14, 0),
        g.sticker('fl-1f37c', 2.1, 0.9, 0.09, -12),
        g.sticker('fl-1f9f8', 2.8, 0.52, 0.12, 8),
      ],
    }
  }),
)

const cloudNine = idea(
  'baby',
  ['baby/1066.jpg', 'baby/838.jpg', 'baby/1001.jpg', 'valentines/82.jpg', 'valentines/365.jpg', 'baby/822.jpg', 'valentines/696.jpg'],
  designed({ id: 'baby-cloud-nine', name: 'Cloud nine', tags: ['baby', 'pastel'], slots: 7, slides: 5 }, (g) => {
    const f = { filter: 'film' as const }
    const ink = '#3B2F6B'
    const pill = { frame: 'polaroid' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...f }
    const puff = { ...round(60), shadow: SOFT_SHADOW, ...f }
    const say = (text: string, x: number, y: number, w: number, size: number, extra = {}) => g.text('handwritten', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: ink, align: 'left', lineHeight: 1.1, ...extra })
    return {
      background: texture('clouds', ['#AFCBFF', '#FFD3E6', '#FFFFFF', '#FFF6FB'], 12),
      slots: [
        g.slot(0.05, 0.38, 1.0, 0.58, { ...blob(9), shadow: SOFT_SHADOW, ...f }),
        g.slot(0.96, 0.06, 0.74, 0.48, pill, -4),
        g.slot(1.74, 0.54, 0.8, 0.42, puff),
        g.slot(2.3, 0.06, 0.78, 0.44, pill, 5),
        g.slot(2.6, 0.5, 0.6, 0.46, { ...blob(14), shadow: SOFT_SHADOW, ...f }),
        g.slot(3.3, 0.06, 0.8, 0.46, pill, -3),
        g.slot(4.2, 0.5, 0.64, 0.42, puff),
      ],
      decorations: [
        say('on cloud\nnine', 0.06, 0.02, 0.88, 140, { lineHeight: 1.05 }),
        g.text('caption', 'BABY BOY  ·  JUNE 2026', 0.08, 0.3, 0.46, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 5, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.sticker('arrow-curve', 0.66, 0.18, 0.14, 10, ink),
        say('9 lbs of\npure sunshine', 1.1, 0.64, 0.62, 66),
        g.sticker('ph-rainbow-cloud', 1.96, 0.16, 0.16, -8, '#FF7EB3'),
        g.sticker('fl-1f37c', 2.52, 0.86, 0.1, 12),
        say('softest\nlittle human', 3.3, 0.62, 0.7, 76),
        say('forever on\ncloud nine', 4.08, 0.07, 0.84, 104, { align: 'center' }),
        g.text('caption', 'THANK YOU FOR ALL THE LOVE', 4.2, 0.36, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.sticker('fl-1f308', 4.68, 0.78, 0.24, -6),
        g.sticker('heart', 1.66, 0.46, 0.08, -10, '#FF7EB3'),
      ],
    }
  }),
)

const littleBloom = idea(
  'baby',
  ['baby/838.jpg', 'valentines/82.jpg', 'baby/1066.jpg', 'baby/822.jpg', 'baby/146.jpg', 'summer/517.jpg', 'anniversary/1012.jpg', 'valentines/696.jpg', 'baby/1001.jpg'],
  designed({ id: 'baby-little-bloom', name: 'Little bloom', tags: ['baby', 'retro'], slots: 9, slides: 6 }, (g) => {
    const vin = { filter: 'vintage' as const }
    const forest = '#2F5D50'
    const coral = '#D9472F'
    const snap = { frame: 'print' as const, borderColor: '#FFF8EC', shadow: SOFT_SHADOW, ...vin }
    const pop = { color: '#FFC145', blur: 0, offsetX: 6, offsetY: 6 }
    return {
      background: texture('plaster', ['#FFF3E2', '#F8E2C6'], 6),
      slots: [
        g.slot(0.06, 0.34, 0.9, 0.62, { ...ARCH, shadow: SOFT_SHADOW, ...vin }),
        g.slot(0.98, 0.06, 0.72, 0.46, snap, 4),
        g.slot(1.4, 0.54, 0.76, 0.42, snap, -3),
        g.square(2.22, 0.06, 0.56, { ...ELLIPSE, shadow: SOFT_SHADOW, ...vin }),
        g.slot(2.76, 0.5, 0.8, 0.46, snap, -4),
        g.slot(3.36, 0.06, 0.8, 0.44, snap, 3),
        g.slot(3.7, 0.54, 0.76, 0.42, snap, 3),
        g.slot(4.3, 0.08, 0.76, 0.46, snap, -3),
        g.slot(4.7, 0.56, 0.76, 0.4, snap, 3),
      ],
      underlay: [
        circle(g, 0.62, 0.42, 0.72, '#FF8FB1'),
        circle(g, 2.56, 0.06, 0.8, '#FFC145'),
        circle(g, 4.5, 0.3, 0.84, '#FF6F59'),
        circle(g, 5.62, 0.04, 0.3, '#FF8FB1'),
      ],
      decorations: [
        g.text('headline', 'OUR LITTLE\nBLOOM', 0.06, 0.04, 0.88, { fontFamily: 'Abril Fatface', fontSize: 120, color: forest, align: 'left', lineHeight: 1.0, shadow: pop }),
        g.text('handwritten', 'Daisy Rae · est. 2026', 0.08, 0.235, 0.8, { fontFamily: 'Pacifico', fontSize: 50, color: coral, align: 'left' }),
        g.sticker('retro-flower-stack', 0.8, 0.28, 0.18, 12),
        g.text('caption', 'SWIPE  →', 0.74, 0.93, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#FFF3E2', pill: { color: forest, padding: 12 } }),
        g.text('handwritten', 'sunshine\non tiny\ntoes', 2.2, 0.6, 0.5, { fontFamily: 'Pacifico', fontSize: 60, color: forest, align: 'left', lineHeight: 1.1 }),
        g.sticker('retro-smiley-flower', 2.86, 0.3, 0.14, 8),
        g.sticker('retro-bloom', 4.18, 0.48, 0.14, 0),
        g.text('headline', 'STAY\nLITTLE', 5.06, 0.08, 0.88, { fontFamily: 'Abril Fatface', fontSize: 180, color: forest, lineHeight: 0.98, shadow: pop }),
        g.text('handwritten', 'love, mum & dad', 5.06, 0.42, 0.88, { fontFamily: 'Pacifico', fontSize: 58, color: coral }),
        g.sticker('retro-rainbow', 5.56, 0.6, 0.32, 0),
        g.sticker('retro-daisy', 0.04, 0.86, 0.1, -8),
      ],
    }
  }),
)

const smallHuman = idea(
  'baby',
  ['baby/1066.jpg', 'baby/838.jpg', 'valentines/365.jpg', 'baby/146.jpg', 'baby/822.jpg', 'baby/1001.jpg'],
  designed({ id: 'baby-small-human', name: 'Small human, big deal', tags: ['baby', 'big type'], slots: 6, slides: 4 }, (g) => {
    const bw = { filter: 'bw' as const }
    const ink = '#111111'
    const tang = '#FF5A1F'
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...bw }
    return {
      background: solid('#F2EFEA'),
      slots: [
        g.slot(0.05, 0.38, 0.96, 0.58, bw),
        g.slot(1.1, 0.48, 0.78, 0.46, print, 3),
        g.slot(1.94, 0.3, 0.76, 0.44, bw),
        g.slot(2.72, 0.48, 0.66, 0.5, print, -3),
        g.slot(3.4, 0.52, 0.56, 0.44, bw),
        g.slot(0.7, 0.04, 0.46, 0.34, print, 3),
      ],
      underlay: [g.shape('rect', 0.74, 0, 0.44, 0.44, tang), g.shape('rect', 3.72, 0.5, 0.28, 0.5, tang)],
      decorations: [
        g.text('headline', 'SMALL\nHUMAN', 0.05, 0.01, 0.9, { fontSize: 250, color: ink, align: 'left', lineHeight: 0.88, shadow: null }),
        g.sticker('arrow-right', 0.84, 0.86, 0.12, 0, tang),
        g.text('headline', 'BIG', 1.2, 0.02, 0.9, { fontSize: 560, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 0.9, shadow: null, stroke: { color: ink, width: 6 } }),
        g.text('headline', 'DEAL.', 2.05, 0.02, 0.92, { fontSize: 300, color: tang, align: 'left', lineHeight: 0.9, shadow: null }),
        g.text('caption', "the smallest\nboss we've had", 1.96, 0.78, 0.6, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: ink, align: 'left', lineHeight: 1.1 }),
        g.text('headline', 'HELLO,\nLITTLE\nLEGEND', 3.06, 0.03, 0.9, { fontSize: 170, color: ink, align: 'left', lineHeight: 0.9, shadow: null }),
        g.text('caption', 'est. 06.14.26', 3.08, 0.42, 0.66, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 56, color: tang, align: 'left' }),
        g.sticker('scribbles-asterisk', 0.56, 0.33, 0.1, 0, tang),
        g.sticker('scribbles-heart', 3.62, 0.36, 0.12, -8, tang),
        g.sticker('scribbles-underline', 2.08, 0.09, 0.4, 0, ink),
      ],
    }
  }),
)

const monthByMonth = idea(
  'baby',
  ['baby/1066.jpg', 'valentines/696.jpg', 'food/493.jpg', 'baby/838.jpg', 'valentines/429.jpg', 'summer/824.jpg', 'baby/822.jpg', 'year-recap/639.jpg', 'baby/146.jpg', 'valentines/82.jpg', 'baby/1001.jpg', 'food/835.jpg'],
  designed({ id: 'baby-month-by-month', name: 'Month by month', tags: ['baby', 'milestones'], slots: 12, slides: 9 }, (g) => {
    const v = { filter: 'vivid' as const }
    const ink = '#33415C'
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const months: [number, boolean, number][] = [
      [0.92, true, 3],
      [1.4, false, -2],
      [2.06, true, -3],
      [2.7, false, 2],
      [3.36, true, 2],
      [4.02, false, -3],
      [4.7, true, 3],
      [5.3, false, -2],
      [6.02, true, -2],
      [6.7, false, 3],
      [7.3, true, 2],
    ]
    const W = 0.96
    const centres = [0.88, ...months.map(([x]) => x + W / 2)]
    const note = (text: string, x: number, y: number, w: number) => g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 72, color: ink, align: 'left', lineHeight: 1.0 })
    return {
      background: texture('watercolor', ['#FFFDF8', '#FFC9B9', '#D7C8FF', '#BDEBD9', '#FFE0A3'], 23),
      slots: [
        g.slot(0.06, 0.26, 0.82, 0.68, card, -2),
        ...months.map(([x, up, r]) => g.slot(x, up ? 0.07 : 0.54, W, 0.39, card, r)),
      ],
      underlay: [g.shape('line', 0.05, 0.495, 8.9, 0.01, 'none', 0, { stroke: { color: ink, width: 3 } })],
      decorations: [
        ...centres.flatMap((c, i) => [
          circle(g, c - 0.06, 0.452, 0.12, ink),
          g.text('date', String(i + 1).padStart(2, '0'), c - 0.06, 0.478, 0.12, { fontSize: 60, letterSpacing: 2, lineHeight: 1.0, shadow: null }),
        ]),
        g.text('headline', 'Year\nOne', 0.07, 0.03, 0.7, { fontFamily: 'DM Serif Display', fontSize: 170, color: ink, align: 'left', uppercase: false, lineHeight: 0.88, shadow: null }),
        g.text('handwritten', '12 months of you, Leo', 0.42, 0.14, 0.48, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 58, color: '#D0567A', align: 'left' }),
        g.sticker('scribbles-curved-arrow', 0.86, 0.8, 0.12, -20, ink),
        note('rolled over\n(once)', 2.41, 0.6, 0.28),
        note('first steps\n(ish)', 7.72, 0.6, 0.26),
        g.text('headline', 'Happy first\nbirthday, Leo', 8.06, 0.6, 0.88, { fontFamily: 'DM Serif Display', fontSize: 118, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.sticker('fl-1f382', 8.42, 0.1, 0.34, 4),
        g.sticker('fl-1f388', 8.76, 0.05, 0.18, 10),
        g.sticker('party-hat', 8.32, 0.1, 0.12, -14),
        g.sticker('twinkle', 0.36, 0.22, 0.06, 0, ink),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [helloTiny, introducing, weekOne, goodnight, nowArriving, cloudNine, littleBloom, smallHuman, monthByMonth]

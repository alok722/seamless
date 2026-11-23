import { ARCH, designed, ELLIPSE, gradient, HEART, POLAROID, SOFT_SHADOW, blob, round, sky, solid, texture, torn, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string, extra = {}) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill, 0, extra)
const at = (ox: number, oy: number, dx: number, dy: number, deg: number): [number, number] => {
  const r = (deg * Math.PI) / 180
  const px = dx * 1080
  const py = dy * 1350
  return [ox + (px * Math.cos(r) - py * Math.sin(r)) / 1080, oy + (px * Math.sin(r) + py * Math.cos(r)) / 1350]
}

const helloTiny: Idea = {
  occasion: 'baby',
  samples: ['valentines/696.jpg', 'baby/1001.jpg', 'baby/838.jpg', 'baby/822.jpg', 'baby/1066.jpg', 'baby/146.jpg'],
  ...designed({ id: 'baby-hello-tiny', name: 'Hello, tiny', tags: ['baby', 'bold'], slots: 6, slides: 4 }, (g) => {
    const v = { filter: 'vivid' as const }
    const ink = '#2E3A59'
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const cx = 1.2
    const cy = 0.56
    const on = (dx: number, dy: number) => at(cx, cy, dx, dy, -3)
    return {
      background: gradient(0, [0, '#FFD6E0'], [0.175, '#FFD6E0'], [0.175, '#C1F0DC'], [0.475, '#C1F0DC'], [0.475, '#FFEF9F'], [0.825, '#FFEF9F'], [0.825, '#A0C4FF'], [1, '#A0C4FF']),
      slots: [
        g.slot(0.1, 0.48, 0.62, 0.44, { ...blob(5), shadow: SOFT_SHADOW, ...v }),
        g.slot(0.8, 0.1, 0.54, 0.34, card, 3),
        g.square(1.72, 0.06, 0.58, { ...ELLIPSE, shadow: SOFT_SHADOW, ...v }),
        g.square(2.5, 0.42, 0.42, { ...HEART, ...v }),
        g.slot(2.1, 0.62, 0.38, 0.3, card, -4),
        g.slot(2.84, 0.08, 0.48, 0.3, card, -3),
      ],
      underlay: [
        circle(g, 1.0, 0.62, 0.5, 'rgba(255,255,255,0.35)'),
        circle(g, 3.4, 0.06, 0.36, 'rgba(255,255,255,0.35)'),
        circle(g, 2.3, 0.0, 0.3, 'rgba(255,255,255,0.35)'),
        rotate(g.shape('rect', cx, cy, 0.64, 0.34, '#FFFFFF', 0, { cornerRadius: 28 }), -3),
      ],
      decorations: [
        g.text('headline', 'HELLO\nWORLD', 0.07, 0.05, 0.88, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 196, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('handwritten', 'meet Ava', 0.08, 0.34, 0.7, { fontFamily: 'Pacifico', fontSize: 84, color: '#FFFFFF', align: 'left', shadow: { color: ink, blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('caption', 'say hi  →', 0.74, 0.93, 0.2, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        rotate(g.text('caption', 'BORN', ...on(0.05, 0.035), 0.54, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, letterSpacing: 8, color: '#E5537A' }), -3),
        rotate(g.text('caption', 'June 14, 2026', ...on(0.03, 0.075), 0.58, { fontFamily: 'Poppins', fontSize: 62, fontWeight: 700, color: ink }), -3),
        rotate(g.text('caption', '7:42 AM  ·  7 LB 2 OZ\n20 INCHES OF CUTE', ...on(0.03, 0.17), 0.58, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, letterSpacing: 2, color: ink, lineHeight: 1.4 }), -3),
        g.sticker('labels-tag-round', 1.62, 0.5, 0.15, 16, '#E5537A'),
        g.text('caption', 'NEW', 1.66, 0.545, 0.1, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#FFFFFF' }),
        g.sticker('heart', 2.06, 0.5, 0.12, -12, '#FF7FA3'),
        g.sticker('twinkle', 1.6, 0.1, 0.07, 0, '#FFFFFF'),
        g.sticker('retro-flower-power', 3.5, 0.14, 0.18, 10),
        g.text('headline', 'OUR WHOLE\nHEART', 3.06, 0.46, 0.9, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 132, color: ink, lineHeight: 1.0, shadow: null }),
        g.sticker('fl-1f37c', 3.18, 0.8, 0.14, -12),
        g.sticker('fl-1f9f8', 3.44, 0.76, 0.18, 6),
        g.sticker('hearts-trio', 3.72, 0.78, 0.16, 8, '#FF7FA3'),
      ],
    }
  }),
}

const introducing: Idea = {
  occasion: 'baby',
  samples: ['baby/1066.jpg', 'baby/838.jpg', 'valentines/365.jpg', 'baby/1001.jpg'],
  ...designed({ id: 'baby-introducing', name: 'Introducing', tags: ['baby', 'editorial'], slots: 4, slides: 3 }, (g) => {
    const f = { filter: 'fade' as const }
    const slate = '#4A4E69'
    const rose = '#8C6F6A'
    return {
      background: texture('linen', ['#FAF6F1', '#EFE6DC'], 4),
      slots: [
        g.slot(0.28, 0.45, 0.44, 0.45, { ...ARCH, shadow: SOFT_SHADOW, ...f }),
        g.square(0.82, 0.6, 0.42, { ...ELLIPSE, ...f }),
        g.slot(1.24, 0.07, 0.56, 0.46, { frame: 'matte', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...f }),
        g.slot(1.74, 0.6, 0.62, 0.3, { frame: 'line', borderColor: slate, ...f }),
      ],
      underlay: [
        circle(g, 0.795, 0.58, 0.474, 'none', { stroke: { color: '#C9ADA7', width: 3 } }),
        g.shape('line', 0.36, 0.385, 0.28, 0.01, 'none', 0, { stroke: { color: '#C9ADA7', width: 2 } }),
      ],
      decorations: [
        g.text('handwritten', 'introducing', 0.08, 0.06, 0.84, { fontFamily: 'Dancing Script', fontSize: 78, color: rose }),
        g.text('headline', 'Olive Mae', 0.06, 0.15, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 150, color: slate, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'HARTLEY', 0.08, 0.29, 0.84, { fontFamily: 'Lora', fontSize: 36, letterSpacing: 22, color: slate }),
        g.sticker('twinkle', 0.475, 0.37, 0.05, 0, '#C9ADA7'),
        g.text('caption', 'swipe gently  →', 0.06, 0.93, 0.3, { fontFamily: 'Lora', italic: true, fontSize: 28, color: slate, align: 'left' }),
        g.text('caption', 'JUNE 14, 2026  ·  7:42 AM\nPORTLAND, OREGON', 1.2, 0.58, 0.64, { fontFamily: 'Lora', fontSize: 26, letterSpacing: 5, color: slate, lineHeight: 1.6 }),
        g.text('handwritten', 'ten fingers,\nten toes,\nall heart', 1.27, 0.69, 0.44, { fontFamily: 'Dancing Script', fontSize: 52, color: rose, lineHeight: 1.1 }),
        g.sticker('ph-moon-stars', 1.86, 0.12, 0.11, -8, '#9A8C98'),
        g.text('handwritten', "and just like that,\nwe're three", 2.08, 0.3, 0.84, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 92, color: slate, lineHeight: 1.1 }),
        g.text('caption', 'WELCOME HOME, LITTLE ONE', 2.1, 0.58, 0.8, { fontFamily: 'Lora', fontSize: 24, letterSpacing: 8, color: rose }),
        g.sticker('heart-outline', 2.45, 0.66, 0.1, 0, '#C9ADA7'),
        g.sticker('ph-baby', 2.45, 0.12, 0.1, 0, '#9A8C98'),
        g.sticker('twinkle', 2.8, 0.82, 0.06, 0, '#C9ADA7'),
        g.sticker('twinkle', 2.16, 0.86, 0.04, 0, '#C9ADA7'),
      ],
    }
  }),
}

const weekOne: Idea = {
  occasion: 'baby',
  samples: ['valentines/365.jpg', 'baby/1001.jpg', 'baby/1066.jpg', 'anniversary/129.jpg', 'photo-dump/691.jpg', 'baby/838.jpg', 'baby/822.jpg', 'holidays/755.jpg', 'pets/1062.jpg'],
  ...designed({ id: 'baby-week-one', name: 'Week one diary', tags: ['baby', 'scrapbook'], slots: 9, slides: 5 }, (g) => {
    const w = { filter: 'warm' as const }
    const ink = '#5E548E'
    const pol = { ...POLAROID, ...w }
    const snap = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...w }
    const note = (text: string, x: number, y: number, width: number, rot: number) => rotate(g.text('handwritten', text, x, y, width, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 50, color: ink, lineHeight: 1.05 }), rot)
    return {
      background: texture('paper', ['#FFF9F0', '#F3E6D3'], 13),
      slots: [
        g.slot(0.16, 0.36, 0.6, 0.42, pol, 3),
        g.slot(0.84, 0.6, 0.42, 0.3, snap, -5),
        g.slot(1.3, 0.44, 0.44, 0.34, pol, -3),
        g.slot(1.78, 0.08, 0.5, 0.32, { frame: 'corners', borderColor: '#FFFFFF', ...w }, 4),
        g.slot(2.32, 0.56, 0.34, 0.26, { ...torn(6), ...w }, -4),
        g.slot(2.76, 0.48, 0.5, 0.34, pol, 5),
        g.slot(3.64, 0.08, 0.48, 0.32, pol, -4),
        g.slot(3.4, 0.6, 0.38, 0.28, snap, 3),
        g.slot(4.3, 0.48, 0.5, 0.34, pol, -3),
      ],
      underlay: [rotate(g.shape('paper', 0.08, 0.05, 0.84, 0.25, '#FFB5A7'), -2), rotate(g.shape('torn-strip', 4.16, 0.07, 0.8, 0.3, '#B8E0D2'), 2)],
      decorations: [
        rotate(g.text('headline', 'Week One', ...at(0.08, 0.05, 0.02, 0.03, -2), 0.8, { fontFamily: 'Abril Fatface', fontSize: 168, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }), -2),
        note('a very sleepy diary', 0.12, 0.2, 0.7, -2),
        note('Day 1: perfect', 0.22, 0.82, 0.5, 3),
        g.tape(0.46, 0.36, -4),
        g.tape(1.04, 0.6, 6),
        g.text('caption', 'SWIPE →', 0.74, 0.935, 0.2, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, letterSpacing: 3, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.sticker('scraps-sticky-yellow', 1.28, 0.06, 0.32, -4),
        note('Day 2: the\ngrandparents\narrived', 1.31, 0.1, 0.3, -4),
        note('Day 3: who\nneeds sleep', 1.82, 0.43, 0.44, 3),
        g.tape(1.52, 0.44, 3),
        note('Day 4: first\nbath (chaos)', 2.26, 0.16, 0.46, -3),
        g.sticker('fl-1f986', 2.5, 0.32, 0.13, 10),
        note('Day 5: 37\nphotos of\none foot', 2.72, 0.12, 0.42, 4),
        g.tape(3.0, 0.48, -6),
        g.sticker('scraps-sticky-mint', 3.3, 0.14, 0.3, 4),
        note('hours slept:\n9 (total)', 3.34, 0.2, 0.28, 4),
        g.tape(3.88, 0.08, 5),
        note('Day 6: dad\nmastered\nthe swaddle', 3.82, 0.6, 0.44, -3),
        g.text('headline', 'best week\never', 4.16, 0.1, 0.8, { fontFamily: 'Abril Fatface', fontSize: 120, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }),
        note('(so far)', 4.42, 0.33, 0.3, -4),
        note('Day 7: still\nstaring at you', 4.3, 0.84, 0.5, -3),
        g.sticker('hearts-trio', 4.76, 0.36, 0.16, 10, '#FF8C7A'),
        g.sticker('heart-scribble', 4.82, 0.76, 0.12, -8, '#FF8C7A'),
        g.sticker('fl-1f9f8', 2.58, 0.84, 0.12, -8),
        g.sticker('twinkle', 0.86, 0.36, 0.06, 0, '#E8A33D'),
      ],
    }
  }),
}

const goodnight: Idea = {
  occasion: 'baby',
  samples: ['holidays/232.jpg', 'pets/1062.jpg', 'valentines/365.jpg', 'baby/1066.jpg', 'photo-dump/691.jpg', 'anniversary/1004.jpg'],
  ...designed({ id: 'baby-goodnight-moon', name: 'Goodnight, moon', tags: ['baby', 'night'], slots: 6, slides: 4 }, (g) => {
    const m = { filter: 'matte' as const }
    const cream = '#FFF4D6'
    const lilac = '#C8B6FF'
    const moonGlow = { color: 'rgba(255,226,154,0.55)', blur: 40, offsetY: 0 }
    const soft = { shadow: moonGlow, ...m }
    return {
      background: sky('qwantani_night_puresky', 0.22),
      slots: [
        g.square(0.2, 0.44, 0.6, { ...ELLIPSE, ...soft }),
        g.slot(1.18, 0.18, 0.44, 0.5, { ...ARCH, ...soft }),
        g.slot(1.7, 0.58, 0.6, 0.32, { ...round(40), ...soft }),
        g.slot(2.4, 0.56, 0.4, 0.32, { ...round(40), ...soft }),
        g.slot(2.82, 0.1, 0.5, 0.36, { ...round(40), ...soft }),
        g.square(3.6, 0.1, 0.3, { ...ELLIPSE, ...soft }),
      ],
      underlay: [circle(g, 0.17, 0.416, 0.66, 'none', { stroke: { color: '#FFE29A', width: 3 } }), circle(g, 3.57, 0.076, 0.36, 'none', { stroke: { color: '#FFE29A', width: 3 } })],
      decorations: [
        g.text('headline', 'Goodnight,\nlittle moon', 0.07, 0.06, 0.88, { fontFamily: 'DM Serif Display', fontSize: 140, color: cream, uppercase: false, align: 'left', lineHeight: 1.0, shadow: { color: 'rgba(0,0,0,0.4)', blur: 18, offsetX: 0, offsetY: 4 } }),
        g.text('handwritten', "Ava's first night home", 0.08, 0.31, 0.84, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 60, color: lilac, align: 'left' }),
        g.sticker('fl-1f319', 0.84, 0.3, 0.3, -12),
        g.sticker('arrow-right', 0.82, 0.9, 0.1, 0, cream),
        g.text('handwritten', '3am feeds &\nquiet stars', 1.14, 0.72, 0.52, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: cream, lineHeight: 1.05 }),
        g.sticker('fl-2b50', 1.7, 0.1, 0.08, 12),
        g.sticker('twinkle', 1.86, 0.3, 0.06, 0, '#FFE29A'),
        g.text('handwritten', 'counting tiny\ntoes, not sheep', 2.06, 0.12, 0.7, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 66, color: cream, align: 'left', lineHeight: 1.05 }),
        g.sticker('fl-1f4a4', 2.62, 0.38, 0.12, 8),
        g.text('headline', 'sweet dreams,\nlittle one', 3.06, 0.56, 0.88, { fontFamily: 'DM Serif Display', fontSize: 112, color: cream, uppercase: false, lineHeight: 1.05, shadow: { color: 'rgba(0,0,0,0.4)', blur: 18, offsetX: 0, offsetY: 4 } }),
        g.text('caption', '06 · 14 · 2026', 3.06, 0.84, 0.88, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 10, color: lilac }),
        g.sticker('ph-moon-stars', 3.3, 0.36, 0.1, -10, '#FFE29A'),
        g.sticker('fl-2601-fe0f', 3.74, 0.4, 0.14, 0),
        g.sticker('sparkle', 2.2, 0.48, 0.05, 0, '#FFE29A'),
      ],
    }
  }),
}

const nowArriving: Idea = {
  occasion: 'baby',
  samples: ['baby/838.jpg', 'year-recap/401.jpg', 'vacation/364.jpg', 'baby/1066.jpg', 'baby/1001.jpg'],
  ...designed({ id: 'baby-now-arriving', name: 'Now arriving', tags: ['baby', 'stationery'], slots: 5, slides: 3 }, (g) => {
    const c = { filter: 'cool' as const }
    const navy = '#1D2B53'
    const sun = '#FFC93C'
    const mono = (size: number, extra = {}) => ({ fontFamily: 'Space Mono', fontSize: size, fontWeight: 700 as const, color: navy, align: 'left' as const, ...extra })
    const field = (label: string, value: string, x: number, y: number, w: number) => [
      g.text('caption', label, x, y, w, mono(18, { color: '#7A86A8', letterSpacing: 3 })),
      g.text('caption', value, x, y + 0.025, w, mono(30)),
    ]
    return {
      background: gradient(90, [0, '#BFE0FF'], [1, '#EEF6FF']),
      slots: [
        g.slot(0.12, 0.53, 0.42, 0.35, { ...round(18), ...c }),
        g.square(1.3, 0.6, 0.27, { frame: 'stamp', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...c }),
        g.slot(1.14, 0.06, 0.58, 0.3, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...c }, -2),
        g.slot(1.78, 0.1, 0.48, 0.32, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...c }, 4),
        g.slot(2.4, 0.06, 0.5, 0.36, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...c }, -3),
      ],
      underlay: [
        g.shape('rect', 0.07, 0.42, 1.6, 0.5, '#FFFFFF', 0, { cornerRadius: 36 }),
        g.shape('rect', 0.07, 0.42, 1.6, 0.075, navy, 0, { cornerRadius: 36 }),
        g.shape('rect', 0.07, 0.46, 1.6, 0.035, navy),
        circle(g, 1.17, 0.4, 0.07, '#CFE6FF'),
        circle(g, 1.17, 0.885, 0.07, '#E4F0FF'),
        rotate(g.shape('line', 0.98, 0.677, 0.45, 0.006, 'none', 0, { stroke: { color: '#AEB8D0', width: 3 } }), 90),
      ],
      decorations: [
        g.text('date', 'NOW\nARRIVING', 0.07, 0.04, 0.88, { fontSize: 220, color: navy, align: 'left', lineHeight: 0.86, letterSpacing: 4, shadow: null }),
        g.text('caption', 'BOARDING PASS  ·  FLIGHT BB-01', 0.12, 0.437, 1.0, mono(24, { color: '#FFFFFF', letterSpacing: 3 })),
        g.sticker('plane', 1.4, 0.425, 0.08, 0),
        ...field('PASSENGER', 'OLIVE MAE HART', 0.6, 0.53, 0.56),
        ...field('FROM', 'THE STORK', 0.6, 0.62, 0.28),
        ...field('TO', 'OUR ARMS', 0.88, 0.62, 0.28),
        ...field('DATE', '14 JUN 26', 0.6, 0.71, 0.28),
        ...field('GATE', 'L&D 4', 0.88, 0.71, 0.28),
        ...field('SEAT', 'FRONT ROW, FOREVER', 0.6, 0.8, 0.56),
        g.text('date', 'BB-01', 1.24, 0.53, 0.4, { fontSize: 64, color: navy, align: 'left', letterSpacing: 4, shadow: null }),
        g.text('caption', 'ARRIVED 7:42 AM\nON TIME', 1.24, 0.82, 0.42, mono(18, { lineHeight: 1.3 })),
        g.sticker('labels-luggage-tag', 0.86, 0.06, 0.16, 12),
        g.text('caption', 'SWIPE TO BOARD →', 0.62, 0.945, 0.34, mono(20, { color: navy, align: 'center' })),
        g.text('date', 'WELCOME\nABOARD', 2.06, 0.48, 0.88, { fontSize: 190, color: navy, lineHeight: 0.86, letterSpacing: 4, shadow: null }),
        g.text('caption', 'duration: forever · no layovers', 2.17, 0.79, 0.66, mono(22, { color: navy, align: 'center', pill: { color: sun, padding: 14 } })),
        g.sticker('cloud', 2.02, 0.36, 0.18, 0),
        g.sticker('cloud', 2.76, 0.88, 0.14, 0),
        g.sticker('fl-1f37c', 2.08, 0.86, 0.1, -12),
        g.sticker('fl-1f9f8', 2.82, 0.4, 0.12, 8),
      ],
    }
  }),
}

const cloudNine: Idea = {
  occasion: 'baby',
  samples: ['year-recap/639.jpg', 'baby/838.jpg', 'valentines/82.jpg', 'baby/822.jpg', 'baby/1066.jpg', 'valentines/365.jpg', 'baby/1001.jpg', 'valentines/696.jpg'],
  ...designed({ id: 'baby-cloud-nine', name: 'Cloud nine', tags: ['baby', 'pastel'], slots: 8, slides: 5 }, (g) => {
    const f = { filter: 'film' as const }
    const ink = '#3B2F6B'
    const pill = { frame: 'polaroid' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...f }
    const puff = { ...round(60), shadow: SOFT_SHADOW, ...f }
    const say = (text: string, x: number, y: number, w: number, size: number, extra = {}) => g.text('handwritten', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: ink, align: 'left', lineHeight: 1.1, ...extra })
    return {
      background: texture('clouds', ['#AFCBFF', '#FFD3E6', '#FFFFFF', '#FFF6FB'], 12),
      slots: [
        g.slot(0.14, 0.46, 0.64, 0.44, { ...blob(9), shadow: SOFT_SHADOW, ...f }),
        g.slot(0.8, 0.12, 0.46, 0.3, puff),
        g.slot(1.3, 0.08, 0.46, 0.36, pill, -4),
        g.slot(1.74, 0.54, 0.54, 0.36, puff),
        g.square(2.32, 0.48, 0.4, { ...blob(14), shadow: SOFT_SHADOW, ...f }),
        g.slot(2.76, 0.1, 0.5, 0.34, pill, 5),
        g.slot(3.38, 0.12, 0.42, 0.34, pill, -3),
        g.slot(3.76, 0.56, 0.54, 0.34, puff),
      ],
      decorations: [
        say('on cloud\nnine', 0.06, 0.03, 0.88, 150, { lineHeight: 1.05 }),
        g.text('caption', 'BABY BOY  ·  JUNE 2026', 0.08, 0.34, 0.46, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 5, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.sticker('arrow-curve', 0.8, 0.82, 0.14, 10, ink),
        say('9 lbs of\npure sunshine', 1.06, 0.64, 0.66, 76),
        g.sticker('ph-rainbow-cloud', 1.82, 0.3, 0.14, -8, '#FF7EB3'),
        say('dreamy days,\nmilky nights', 2.27, 0.1, 0.5, 70),
        g.sticker('fl-1f37c', 2.6, 0.84, 0.12, 12),
        say('softest\nlittle human', 3.06, 0.58, 0.68, 76),
        g.sticker('cloud', 3.06, 0.86, 0.16, 0),
        say('forever on\ncloud nine', 4.06, 0.07, 0.88, 112, { align: 'center' }),
        g.text('caption', 'THANK YOU FOR ALL THE LOVE', 4.2, 0.4, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.sticker('fl-1f308', 4.42, 0.52, 0.42, -6),
        g.sticker('ph-baby-carriage', 4.72, 0.86, 0.1, 0, ink),
        g.sticker('sparkle', 0.74, 0.06, 0.07, 0, '#FFFFFF'),
        g.sticker('sparkle', 2.9, 0.5, 0.06, 0, '#FFFFFF'),
        g.sticker('heart', 1.66, 0.44, 0.08, -10, '#FF7EB3'),
      ],
    }
  }),
}

const littleBloom: Idea = {
  occasion: 'baby',
  samples: ['valentines/82.jpg', 'baby/822.jpg', 'valentines/696.jpg', 'summer/517.jpg', 'anniversary/1012.jpg', 'baby/1066.jpg', 'baby/838.jpg', 'baby/146.jpg', 'baby/1001.jpg', 'summer/646.jpg'],
  ...designed({ id: 'baby-little-bloom', name: 'Little bloom', tags: ['baby', 'retro'], slots: 10, slides: 6 }, (g) => {
    const vin = { filter: 'vintage' as const }
    const forest = '#2F5D50'
    const coral = '#D9472F'
    const snap = { frame: 'print' as const, borderColor: '#FFF8EC', shadow: SOFT_SHADOW, ...vin }
    const pop = { color: '#FFC145', blur: 0, offsetX: 6, offsetY: 6 }
    return {
      background: texture('plaster', ['#FFF3E2', '#F8E2C6'], 6),
      slots: [
        g.slot(0.14, 0.46, 0.54, 0.46, { ...ARCH, shadow: SOFT_SHADOW, ...vin }),
        g.slot(0.84, 0.1, 0.44, 0.32, snap, 4),
        g.slot(1.22, 0.44, 0.46, 0.42, snap, -3),
        g.slot(1.78, 0.56, 0.5, 0.34, snap, 3),
        g.square(2.22, 0.08, 0.36, { ...ELLIPSE, shadow: SOFT_SHADOW, ...vin }),
        g.slot(2.72, 0.2, 0.52, 0.36, snap, -4),
        g.slot(3.32, 0.6, 0.42, 0.32, snap, 3),
        g.slot(3.78, 0.1, 0.48, 0.36, snap, -3),
        g.slot(4.36, 0.08, 0.38, 0.32, snap, 4),
        g.slot(4.78, 0.56, 0.5, 0.36, snap, 3),
      ],
      underlay: [
        circle(g, 0.62, 0.42, 0.72, '#FF8FB1'),
        circle(g, 2.56, 0.06, 0.8, '#FFC145'),
        circle(g, 4.5, 0.3, 0.84, '#FF6F59'),
        circle(g, 5.62, 0.04, 0.3, '#FF8FB1'),
      ],
      decorations: [
        g.text('headline', 'OUR LITTLE\nBLOOM', 0.06, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 132, color: forest, align: 'left', lineHeight: 1.0, shadow: pop }),
        g.text('handwritten', 'Daisy Rae · est. 2026', 0.08, 0.29, 0.8, { fontFamily: 'Pacifico', fontSize: 54, color: coral, align: 'left' }),
        g.sticker('retro-flower-stack', 0.58, 0.36, 0.2, 12),
        g.text('caption', 'SWIPE  →', 0.74, 0.93, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 4, color: '#FFF3E2', pill: { color: forest, padding: 12 } }),
        g.text('handwritten', 'grown with\nso much love', 1.3, 0.09, 0.66, { fontFamily: 'Pacifico', fontSize: 70, color: forest, lineHeight: 1.1 }),
        g.sticker('retro-daisy', 1.66, 0.36, 0.14, -10),
        g.text('headline', '10 tiny\npetals', 2.32, 0.62, 0.56, { fontFamily: 'Abril Fatface', fontSize: 96, color: forest, align: 'left', uppercase: false, lineHeight: 1.0, shadow: pop }),
        g.sticker('retro-smiley-flower', 2.62, 0.48, 0.14, 8),
        g.text('handwritten', 'sunshine\non tiny\ntoes', 3.28, 0.12, 0.5, { fontFamily: 'Pacifico', fontSize: 60, color: forest, align: 'left', lineHeight: 1.1 }),
        g.sticker('retro-bloom', 3.84, 0.5, 0.16, 0),
        g.text('headline', 'fresh as\na daisy', 4.06, 0.5, 0.66, { fontFamily: 'Abril Fatface', fontSize: 86, color: forest, align: 'left', uppercase: false, lineHeight: 1.0, shadow: pop }),
        g.text('headline', 'STAY\nLITTLE', 5.06, 0.08, 0.88, { fontFamily: 'Abril Fatface', fontSize: 180, color: forest, lineHeight: 0.98, shadow: pop }),
        g.text('handwritten', 'love, mum & dad', 5.06, 0.42, 0.88, { fontFamily: 'Pacifico', fontSize: 58, color: coral }),
        g.sticker('retro-rainbow', 5.5, 0.58, 0.36, 0),
        g.sticker('retro-flower-power', 4.86, 0.34, 0.14, 10),
        g.sticker('retro-daisy', 0.1, 0.86, 0.1, -8),
      ],
    }
  }),
}

const smallHuman: Idea = {
  occasion: 'baby',
  samples: ['baby/1001.jpg', 'baby/146.jpg', 'anniversary/129.jpg', 'baby/1066.jpg', 'baby/838.jpg', 'baby/822.jpg', 'valentines/365.jpg'],
  ...designed({ id: 'baby-small-human', name: 'Small human, big deal', tags: ['baby', 'big type'], slots: 7, slides: 4 }, (g) => {
    const bw = { filter: 'bw' as const }
    const ink = '#111111'
    const tang = '#FF5A1F'
    return {
      background: solid('#F2EFEA'),
      slots: [
        g.slot(0.1, 0.56, 0.66, 0.38, bw),
        g.slot(0.78, 0.08, 0.34, 0.34, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...bw }, 3),
        g.slot(1.3, 0.58, 0.48, 0.34, bw),
        g.slot(1.86, 0.6, 0.4, 0.3, bw),
        g.slot(2.42, 0.44, 0.36, 0.28, bw),
        g.slot(2.84, 0.36, 0.4, 0.36, { frame: 'print', borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...bw }, -3),
        g.slot(3.4, 0.56, 0.5, 0.36, bw),
      ],
      underlay: [g.shape('rect', 0.74, 0, 0.44, 0.5, tang), g.shape('rect', 3.72, 0.5, 0.28, 0.5, tang)],
      decorations: [
        g.text('headline', 'SMALL\nHUMAN', 0.05, 0.01, 0.9, { fontSize: 290, color: ink, align: 'left', lineHeight: 0.88, shadow: null }),
        g.text('caption', 'big deal.', 0.06, 0.4, 0.7, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 100, color: tang, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.78, 0.93, 0.18, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.text('headline', 'BIG', 1.17, 0.02, 0.9, { fontSize: 620, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 0.9, shadow: null, stroke: { color: ink, width: 6 } }),
        g.text('caption', '7 LB 2 OZ OF\nPURE CHAOS', 1.3, 0.47, 0.6, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, letterSpacing: 6, color: ink, align: 'left', lineHeight: 1.3 }),
        g.text('headline', 'DEAL.', 2.05, 0.03, 0.92, { fontSize: 330, color: tang, align: 'left', lineHeight: 0.9, shadow: null }),
        g.text('caption', "the smallest\nboss we've had", 2.4, 0.76, 0.56, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: ink, align: 'left', lineHeight: 1.1 }),
        g.text('headline', 'HELLO,\nLITTLE\nLEGEND', 3.06, 0.03, 0.9, { fontSize: 186, color: ink, align: 'left', lineHeight: 0.9, shadow: null }),
        g.text('caption', 'est. 06.14.26', 3.28, 0.44, 0.66, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 60, color: tang, align: 'left' }),
        g.sticker('scribbles-asterisk', 0.62, 0.42, 0.12, 0, tang),
      ],
    }
  }),
}

const monthByMonth: Idea = {
  occasion: 'baby',
  samples: ['valentines/696.jpg', 'baby/838.jpg', 'summer/824.jpg', 'baby/822.jpg', 'valentines/82.jpg', 'baby/1001.jpg', 'baby/1066.jpg', 'food/493.jpg', 'valentines/429.jpg', 'year-recap/639.jpg', 'baby/146.jpg', 'food/835.jpg'],
  ...designed({ id: 'baby-month-by-month', name: 'Month by month', tags: ['baby', 'milestones'], slots: 12, slides: 7 }, (g) => {
    const v = { filter: 'vivid' as const }
    const ink = '#33415C'
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const months: [number, number, number, number, number][] = [
      [0.12, 0.5, 0.58, 0.42, -2],
      [0.76, 0.1, 0.5, 0.32, 4],
      [1.36, 0.08, 0.42, 0.32, -3],
      [1.66, 0.56, 0.6, 0.34, 2],
      [2.3, 0.56, 0.4, 0.34, -4],
      [2.62, 0.08, 0.6, 0.34, 3],
      [3.34, 0.1, 0.42, 0.32, -3],
      [3.66, 0.56, 0.6, 0.34, -2],
      [4.32, 0.56, 0.4, 0.34, 4],
      [4.64, 0.08, 0.58, 0.34, -3],
      [5.34, 0.1, 0.42, 0.32, 3],
      [5.62, 0.56, 0.6, 0.34, 2],
    ]
    const note = (text: string, x: number, y: number, w: number) => g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: ink, align: 'left', lineHeight: 1.0 })
    return {
      background: texture('watercolor', ['#FFFDF8', '#FFC9B9', '#D7C8FF', '#BDEBD9', '#FFE0A3'], 23),
      slots: months.map(([x, y, w, h, r]) => g.slot(x, y, w, h, card, r)),
      underlay: [g.shape('line', 0.05, 0.483, 6.9, 0.01, 'none', 0, { stroke: { color: ink, width: 3 } })],
      decorations: [
        ...months.flatMap(([x, y], i) => [
          circle(g, x - 0.035, y - 0.035, 0.1, ink),
          g.text('date', String(i + 1).padStart(2, '0'), x - 0.035, y - 0.035 + 0.016, 0.1, { fontSize: 52, letterSpacing: 2, lineHeight: 1.0, shadow: null }),
        ]),
        g.text('headline', 'Year\nOne', 0.07, 0.03, 0.7, { fontFamily: 'DM Serif Display', fontSize: 230, color: ink, align: 'left', uppercase: false, lineHeight: 0.88, shadow: null }),
        g.text('handwritten', '12 months of you, Leo', 0.08, 0.39, 0.84, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 62, color: '#D0567A', align: 'left' }),
        g.sticker('scribbles-curved-arrow', 0.8, 0.8, 0.14, -20, ink),
        note('first real\nsmile', 1.08, 0.52, 0.5),
        note('rolled over\n(once)', 2.06, 0.3, 0.5),
        note('first tooth!', 3.06, 0.52, 0.5),
        note('crawling =\nchaos', 4.08, 0.3, 0.5),
        note('first steps\n(ish)', 5.06, 0.52, 0.5),
        g.text('headline', 'Happy first\nbirthday, Leo', 6.06, 0.08, 0.88, { fontFamily: 'DM Serif Display', fontSize: 120, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('handwritten', 'same time next year?', 6.06, 0.33, 0.88, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 62, color: '#D0567A' }),
        g.sticker('fl-1f382', 6.4, 0.56, 0.32, 4),
        g.sticker('fl-1f388', 6.74, 0.5, 0.18, 10),
        g.sticker('party-hat', 6.32, 0.52, 0.12, -14),
        g.sticker('twinkle', 1.0, 0.04, 0.06, 0, ink),
      ],
    }
  }),
}

export const IDEAS: Idea[] = [helloTiny, introducing, weekOne, goodnight, nowArriving, cloudNine, littleBloom, smallHuman, monthByMonth]

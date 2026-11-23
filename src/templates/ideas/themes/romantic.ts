import { readingOrder } from '../../../model/geometry'
import type { TextStyle } from '../../../model/types'
import { ARCH, designed, gradient, POLAROID, SOFT_SHADOW, sky, solid, texture, type Design, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

type Meta = Omit<DesignedTemplate, 'build'>

const idea = (photos: string[], meta: Meta, draw: (g: Grid) => Design): Idea => {
  const t = designed(meta, draw)
  const slots = t.build(meta.slides, 'portrait').slots
  const order = readingOrder(slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion: 'romantic', samples: order.map((o) => photos[o.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const type = (g: Grid, text: string, x: number, y: number, w: number, style: Partial<TextStyle>) => g.text('caption', text, x, y, w, { align: 'left', ...style })

const softLaunch = (() => {
  const PLUM = '#2A1240'
  const CORAL = '#FF4D3D'
  const MIST = '#F6F0FF'
  const look = { filter: 'film' as const }
  const print = { frame: 'print' as const, borderColor: MIST, shadow: SOFT_SHADOW, ...look }
  const exhibit = (g: Grid, text: string, x: number, y: number, w: number) =>
    type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: MIST, align: 'center', letterSpacing: 2, pill: { color: PLUM, padding: 12 } })
  const field = (g: Grid, label: string, y: number, bar: number) => [
    type(g, label, 1.24, y, 0.18, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: PLUM, letterSpacing: 2 }),
    g.shape('rect', 1.42, y + 0.004, bar, 0.026, PLUM),
  ]
  return idea(
    ['valentines/815.jpg', 'hiking/455.jpg', 'valentines/1027.jpg', 'food/1060.jpg', 'friends/469.jpg', 'summer/845.jpg'],
    { id: 'romantic-soft-launch', name: 'Soft launch', tags: ['romantic', 'editorial'], slots: 6, slides: 4 },
    (g) => ({
      background: sky('qwantani_dusk_2_puresky', 0, 0),
      slots: [
        g.slot(0.08, 0.47, 0.54, 0.47, { ...ARCH, shadow: SOFT_SHADOW, ...look }),
        g.slot(0.7, 0.6, 0.44, 0.3, print, 4),
        g.slot(1.3, 0.07, 0.48, 0.54, print),
        g.slot(1.78, 0.6, 0.44, 0.3, print, -3),
        g.slot(2.3, 0.08, 0.62, 0.42, print, 2),
        g.slot(3.42, 0.07, 0.5, 0.5, { ...ARCH, shadow: SOFT_SHADOW, ...look }),
      ],
      decorations: [
        type(g, 'soft\nlaunch', 0.07, 0.03, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 220, color: PLUM, lineHeight: 0.92 }),
        type(g, "a hand. a shadow. half a face.\nthat's all you're getting.", 0.08, 0.355, 0.8, { fontFamily: 'Inter', fontSize: 32, color: PLUM, lineHeight: 1.3 }),
        exhibit(g, 'EXHIBIT A — HANDS', 0.13, 0.885, 0.3),
        exhibit(g, 'EXHIBIT B — SAME PACE', 0.7, 0.53, 0.36),
        type(g, 'MORE CLUES →', 0.7, 0.94, 0.26, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: PLUM, align: 'center', pill: { color: CORAL, padding: 14 } }),
        g.shape('rect', 1.27, 0.257, 0.54, 0.054, PLUM),
        type(g, 'REDACTED', 1.27, 0.266, 0.54, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: MIST, align: 'center', letterSpacing: 10 }),
        exhibit(g, 'EXHIBIT C — HALF A FACE', 1.33, 0.635, 0.42),
        ...field(g, 'NAME', 0.72, 0.3),
        ...field(g, 'MET', 0.78, 0.2),
        ...field(g, 'SIGN', 0.84, 0.12),
        type(g, 'status: smitten', 1.24, 0.885, 0.5, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: CORAL }),
        exhibit(g, 'EXHIBIT D — THE ORDER', 1.82, 0.535, 0.38),
        exhibit(g, 'EXHIBIT E — SAME BOAT', 2.42, 0.475, 0.38),
        type(g, 'no names.\nno tags.\nno notes.', 2.3, 0.59, 0.66, { fontFamily: 'Playfair Display', italic: true, fontSize: 96, color: PLUM, lineHeight: 1 }),
        type(g, '(the group chat is not ok)', 2.3, 0.82, 0.66, { fontFamily: 'Inter', fontSize: 30, color: PLUM }),
        rotate(g.shape('torn-strip', 2.64, 0.885, 0.74, 0.08, CORAL), -4),
        rotate(type(g, 'CLASSIFIED · CLASSIFIED', 2.64, 0.909, 0.74, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: MIST, align: 'center', letterSpacing: 3 }), -4),
        exhibit(g, 'EXHIBIT F — A SILHOUETTE', 3.44, 0.535, 0.46),
        type(g, 'full reveal\nat 1k likes', 3.07, 0.6, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 128, color: PLUM, lineHeight: 0.95 }),
        type(g, 'jk. maybe.', 3.5, 0.79, 0.4, { fontFamily: 'Caveat', fontSize: 64, fontWeight: 700, color: CORAL, align: 'right' }),
        g.sticker('fl-1f92b', 3.08, 0.08, 0.22, -8),
        g.sticker('scribbles-heart', 0.66, 0.03, 0.16, 10, CORAL),
        g.sticker('sparkle', 2.86, 0.03, 0.08, 0, MIST),
        g.sticker('sparkle', 3.92, 0.6, 0.06, 0, MIST),
      ],
    }),
  )
})()

const hardLaunch = (() => {
  const COBALT = '#2438F5'
  const VERM = '#E8380D'
  const CREAM = '#FFF1E0'
  const INK = '#120C2E'
  const card = { frame: 'card' as const, borderColor: CREAM, shadow: SOFT_SHADOW, filter: 'vivid' as const }
  return idea(
    ['anniversary/129.jpg', 'anniversary/1004.jpg', 'food/674.jpg', 'friends/469.jpg', 'friends/596.jpg'],
    { id: 'romantic-hard-launch', name: 'Hard launch', tags: ['romantic', 'bold'], slots: 5, slides: 3 },
    (g) => ({
      background: gradient(0, [0, COBALT], [0.37, COBALT], [0.37, VERM], [1, VERM]),
      slots: [
        g.slot(0.07, 0.49, 0.86, 0.44, card, -2),
        g.slot(1.18, 0.06, 0.54, 0.44, card, 3),
        g.slot(1.66, 0.6, 0.5, 0.32, card, -4),
        g.slot(1.12, 0.7, 0.42, 0.24, card, 3),
        g.slot(2.3, 0.36, 0.6, 0.38, card, -3),
      ],
      decorations: [
        type(g, "IT'S\nOFFICIAL", 0.06, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 240, color: CREAM, lineHeight: 0.9, shadow: { color: INK, blur: 0, offsetX: 8, offsetY: 8 } }),
        rotate(type(g, '(finally)', 0.6, 0.08, 0.34, { fontFamily: 'Caveat', fontSize: 84, fontWeight: 700, color: CREAM, align: 'center' }), -8),
        rotate(g.shape('torn-strip', 0.66, 0.385, 0.7, 0.085, CREAM), -5),
        rotate(type(g, 'YES, THAT ONE →', 0.66, 0.41, 0.7, { fontFamily: 'Poppins', fontSize: 38, fontWeight: 700, color: VERM, align: 'center', letterSpacing: 2 }), -5),
        type(g, '[ALEX] + [SAM]', 0.24, 0.875, 0.5, { fontFamily: 'Permanent Marker', fontSize: 40, color: INK, align: 'center', pill: { color: CREAM, padding: 14 } }),
        type(g, 'the reason I keep\nsmiling at my phone', 1.15, 0.545, 0.5, { fontFamily: 'Poppins', fontSize: 46, fontWeight: 700, color: CREAM, lineHeight: 1.15 }),
        type(g, 'TAKEN.', 2.06, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 260, color: CREAM, shadow: { color: INK, blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'thanks for asking', 2.2, 0.77, 0.76, { fontFamily: 'Permanent Marker', fontSize: 70, color: INK, align: 'center' }),
        type(g, 'COMMENTS OPEN · BE NICE', 2.3, 0.88, 0.62, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: CREAM, align: 'center', letterSpacing: 4 }),
        g.sticker('fl-1f497', 2.76, 0.27, 0.18, 12),
        g.sticker('fl-1f48b', 1.62, 0.44, 0.13, -14),
        g.sticker('scribbles-heart', 2.18, 0.3, 0.16, -10, CREAM),
        g.sticker('retro-sparkle-burst', 0.78, 0.86, 0.16, 0, CREAM),
      ],
    }),
  )
})()

const usLately = (() => {
  const TERRA = '#B8492A'
  const SAGE = '#8FA68A'
  const INK = '#3B2A22'
  const polaroid = { ...POLAROID, filter: 'fade' as const }
  const note = (g: Grid, text: string, x: number, y: number, w: number, color = INK) => type(g, text, x, y, w, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color })
  const stamp = (g: Grid, text: string, x: number, y: number) => type(g, text, x, y, 0.2, { fontFamily: 'Space Mono', fontSize: 22, color: TERRA, letterSpacing: 3 })
  return idea(
    [
      'anniversary/129.jpg',
      'valentines/365.jpg',
      'valentines/696.jpg',
      'food/1060.jpg',
      'food/493.jpg',
      'friends/469.jpg',
      'summer/64.jpg',
      'vacation/77.jpg',
      'city-break/164.jpg',
      'hiking/685.jpg',
      'vacation/947.jpg',
      'summer/900.jpg',
    ],
    { id: 'romantic-us-lately', name: 'Us, lately', tags: ['romantic', 'scrapbook'], slots: 12, slides: 7 },
    (g) => ({
      background: texture('paper', ['#F6EDE1', '#EADBC8'], 21),
      underlay: [
        rotate(g.shape('paper', 0.66, 0.5, 0.6, 0.46, SAGE), 4),
        rotate(g.shape('paper', 2.1, 0.42, 0.78, 0.54, SAGE), -3),
        rotate(g.shape('paper', 4.04, 0.44, 0.72, 0.52, SAGE), 3),
        g.shape('rect', 5.88, 0, 1.12, 0.5, SAGE),
      ],
      slots: [
        g.slot(0.1, 0.55, 0.52, 0.36, polaroid, -4),
        g.slot(0.74, 0.56, 0.42, 0.3, polaroid, 6),
        g.slot(1.14, 0.07, 0.46, 0.36, polaroid, -3),
        g.slot(1.3, 0.56, 0.38, 0.32, polaroid, 4),
        g.slot(1.74, 0.1, 0.48, 0.34, polaroid, 4),
        g.slot(2.16, 0.47, 0.64, 0.44, polaroid, -2),
        g.slot(3.12, 0.08, 0.42, 0.4, polaroid, 3),
        g.slot(3.36, 0.55, 0.5, 0.34, polaroid, -3),
        g.slot(3.74, 0.06, 0.46, 0.34, polaroid, -5),
        g.slot(4.12, 0.49, 0.6, 0.42, polaroid, 2),
        g.slot(4.76, 0.6, 0.46, 0.3, polaroid, -5),
        g.slot(5.3, 0.08, 0.5, 0.48, polaroid, 3),
      ],
      decorations: [
        type(g, 'us,\nlately', 0.07, 0.04, 0.86, { fontFamily: 'DM Serif Display', fontSize: 250, color: TERRA, lineHeight: 0.88 }),
        note(g, 'a running list of\nsmall, good things', 0.08, 0.4, 0.7),
        type(g, 'swipe, slowly →', 0.6, 0.09, 0.34, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#FFF6EA', align: 'center', pill: { color: TERRA, padding: 14 } }),
        g.tape(0.36, 0.55, -6),
        g.tape(0.95, 0.555, 8),
        stamp(g, '02.03', 0.12, 0.93),
        note(g, 'sunday, nowhere to be', 1.1, 0.44, 0.56),
        note(g, 'you, pre-coffee', 1.32, 0.9, 0.4),
        g.tape(1.98, 0.09, 5),
        stamp(g, '19.03', 1.76, 0.46),
        type(g, 'the slow\nmornings', 2.28, 0.07, 0.68, { fontFamily: 'DM Serif Display', fontSize: 120, color: TERRA, lineHeight: 0.95 }),
        stamp(g, '06.04', 2.2, 0.93),
        rotate(g.shape('paper', 2.72, 0.72, 0.58, 0.14, TERRA), 5),
        rotate(note(g, 'got lost on purpose', 2.72, 0.76, 0.58, '#FFF6EA'), 5),
        g.tape(3.33, 0.075, -4),
        note(g, 'flowers for\nno reason', 3.1, 0.43, 0.4),
        g.tape(3.97, 0.055, 6),
        stamp(g, '21.04', 3.38, 0.9),
        type(g, 'your laugh,\nmostly', 4.3, 0.1, 0.64, { fontFamily: 'DM Serif Display', fontSize: 110, color: TERRA, lineHeight: 0.95 }),
        note(g, 'stole your hoodie\n(keeping it)', 4.14, 0.36, 0.5),
        stamp(g, '11.05', 4.8, 0.93),
        g.tape(5.55, 0.08, -3),
        note(g, 'golden hour, again', 5.3, 0.6, 0.56),
        type(g, '“same time\ntomorrow?”', 5.3, 0.7, 0.6, { fontFamily: 'DM Serif Display', italic: true, fontSize: 84, color: INK, lineHeight: 1 }),
        rotate(note(g, 'p.s. you snore. cutely.', 6.08, 0.06, 0.5, '#FFF6EA'), -4),
        type(g, 'more of\nthis, please', 6.07, 0.55, 0.86, { fontFamily: 'DM Serif Display', fontSize: 150, color: TERRA, lineHeight: 0.92 }),
        note(g, '— us, [2026]', 6.08, 0.82, 0.6),
        g.sticker('fl-1f337', 6.62, 0.16, 0.26, 8),
        g.sticker('heart', 6.2, 0.2, 0.12, -10, '#FFF6EA'),
        g.sticker('heart', 6.34, 0.32, 0.07, 12, '#FFF6EA'),
        g.sticker('scribbles-heart', 0.64, 0.25, 0.14, 8, TERRA),
        g.sticker('retro-daisy', 2.86, 0.4, 0.12, 10),
        g.sticker('scribbles-underline', 4.3, 0.13, 0.34, 0, TERRA),
      ],
    }),
  )
})()

const romcom = (() => {
  const CHERRY = '#D3123B'
  const INK = '#24101A'
  const CREAM = '#FFF5F2'
  const look = { filter: 'warm' as const }
  const still = { frame: 'keyline' as const, borderColor: CREAM, shadow: SOFT_SHADOW, ...look }
  const scene = (g: Grid, n: string, title: string, x: number) => [
    type(g, n, x, 0.05, 0.6, { fontFamily: 'Oswald', fontSize: 28, fontWeight: 700, color: CHERRY, letterSpacing: 10 }),
    type(g, title, x, 0.08, 0.86, { fontFamily: 'Abril Fatface', fontSize: 96, color: INK, lineHeight: 1 }),
  ]
  return idea(
    ['friends/469.jpg', 'food/1060.jpg', 'valentines/815.jpg', 'food/493.jpg', 'city-break/164.jpg', 'anniversary/1004.jpg', 'vacation/947.jpg', 'summer/900.jpg'],
    { id: 'romantic-romcom', name: 'Now showing: us', tags: ['romantic', 'poster'], slots: 8, slides: 5 },
    (g) => ({
      background: gradient(90, [0, '#FFE3EA'], [1, '#FFB9C9']),
      underlay: [g.shape('rect', 0, 0.9, 1, 0.1, INK)],
      slots: [
        g.slot(0.06, 0.12, 0.88, 0.5, { ...still, frame: 'none' }),
        g.slot(1.1, 0.22, 0.56, 0.38, still, -2),
        g.slot(1.7, 0.54, 0.52, 0.36, still, 3),
        g.slot(2.32, 0.22, 0.36, 0.28, still, -4),
        g.slot(2.56, 0.48, 0.38, 0.3, still, 3),
        g.slot(2.92, 0.22, 0.92, 0.46, still, -1),
        g.slot(3.72, 0.7, 0.44, 0.25, still, 4),
        g.slot(4.1, 0.08, 0.8, 0.46, still, 2),
      ],
      decorations: [
        type(g, 'FROM THE PEOPLE WHO BROUGHT YOU “WHO’S THAT?”', 0.06, 0.045, 0.6, { fontFamily: 'Oswald', fontSize: 22, color: INK, letterSpacing: 3 }),
        type(g, 'NOW SHOWING →', 0.68, 0.035, 0.26, { fontFamily: 'Oswald', fontSize: 26, fontWeight: 700, color: CREAM, align: 'center', letterSpacing: 4, pill: { color: CHERRY, padding: 14 } }),
        type(g, 'Meant\nto Be-ish', 0.06, 0.63, 0.88, { fontFamily: 'Abril Fatface', fontSize: 150, color: CHERRY, lineHeight: 0.92 }),
        type(g, 'STARRING [ALEX] AND [SAM] · DIRECTED BY FATE\nMUSIC BY THEIR WRAPPED · SNACKS BY [SAM]', 0.06, 0.918, 0.88, { fontFamily: 'Oswald', fontSize: 22, color: CREAM, align: 'center', letterSpacing: 3, lineHeight: 1.3 }),
        g.sticker('labels-seal-starburst', 0.84, 0.5, 0.26, -10, CHERRY),
        type(g, 'TWO\nTHUMBS\nUP', 0.86, 0.565, 0.22, { fontFamily: 'Oswald', fontSize: 30, fontWeight: 700, color: CREAM, align: 'center', lineHeight: 1.05 }),
        ...scene(g, 'SCENE 1', 'The meet-cute', 1.1),
        type(g, '“I didn’t see it coming.”\n— literally everyone', 1.1, 0.65, 0.58, { fontFamily: 'Playfair Display', italic: true, fontSize: 40, color: INK, lineHeight: 1.25 }),
        ...scene(g, 'SCENE 2', 'The montage', 2.3),
        type(g, 'feat. one very long walk', 2.3, 0.84, 0.66, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: CHERRY }),
        ...scene(g, 'SCENE 3', 'The grand gesture', 3.1),
        type(g, '(I did the dishes)', 3.06, 0.73, 0.6, { fontFamily: 'Caveat', fontSize: 70, fontWeight: 700, color: CHERRY }),
        type(g, 'COMING SOON\nTO A COUCH\nNEAR YOU', 4.22, 0.58, 0.6, { fontFamily: 'Anton', fontSize: 100, color: CHERRY, lineHeight: 1 }),
        type(g, '★★★★★\n“I cried twice.” — my mom', 4.22, 0.82, 0.74, { fontFamily: 'Playfair Display', italic: true, fontSize: 34, lineHeight: 1.3, color: INK }),
        g.sticker('fl-1f37f', 4.7, 0.6, 0.22, 10),
        g.sticker('fl-1f3ac', 2.88, 0.06, 0.12, -8),
        g.sticker('scribbles-heart', 1.62, 0.18, 0.12, 12, CHERRY),
        g.sticker('fl-1f339', 2.84, 0.8, 0.13, -12),
      ],
    }),
  )
})()

const openWhen = (() => {
  const CREAM = '#FFF6EA'
  const RED = '#9E1636'
  const BLUSH = '#F7C3CE'
  const look = { filter: 'vintage' as const }
  const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...look }
  const hand = (g: Grid, text: string, x: number, y: number, w: number, rot: number) =>
    rotate(type(g, text, x, y, w, { fontFamily: 'Dancing Script', fontSize: 62, fontWeight: 700, color: RED, lineHeight: 1.05 }), rot)
  return idea(
    ['valentines/815.jpg', 'valentines/365.jpg', 'anniversary/1004.jpg', 'food/493.jpg', 'summer/64.jpg', 'valentines/696.jpg'],
    { id: 'romantic-open-when', name: 'Open when', tags: ['romantic', 'stationery'], slots: 6, slides: 4 },
    (g) => ({
      background: sky('velour_velvet', 0.45, 0),
      underlay: [
        rotate(g.shape('paper', 0.58, 0.55, 0.66, 0.38, CREAM), -4),
        rotate(g.shape('paper', 1.3, 0.06, 0.6, 0.42, CREAM), 3),
        rotate(g.shape('paper', 1.74, 0.54, 0.62, 0.38, CREAM), 5),
        rotate(g.shape('paper', 2.32, 0.08, 0.6, 0.42, CREAM), -3),
        rotate(g.shape('paper', 3.1, 0.1, 0.8, 0.62, CREAM), 2),
      ],
      slots: [
        g.slot(0.08, 0.53, 0.44, 0.4, print, 4),
        g.slot(0.62, 0.5, 0.36, 0.24, print, -9),
        g.slot(1.36, 0.02, 0.34, 0.24, print, 7),
        g.slot(1.82, 0.5, 0.34, 0.24, print, -6),
        g.slot(2.42, 0.04, 0.34, 0.24, print, 6),
        g.slot(2.7, 0.62, 0.58, 0.32, print, -3),
      ],
      decorations: [
        type(g, 'open\nwhen…', 0.07, 0.03, 0.86, { fontFamily: 'Dancing Script', fontSize: 230, fontWeight: 700, color: CREAM, lineHeight: 0.9 }),
        type(g, 'a few notes for the days\nI’m not next to you', 0.09, 0.37, 0.8, { fontFamily: 'Lora', italic: true, fontSize: 38, color: BLUSH, lineHeight: 1.3 }),
        hand(g, 'open when\nyou miss me', 0.66, 0.76, 0.46, -4),
        g.sticker('labels-seal-wax', 1.04, 0.74, 0.13, 10, RED),
        hand(g, 'open when\nyou can’t sleep', 1.36, 0.28, 0.5, 3),
        g.sticker('labels-seal-wax', 1.74, 0.3, 0.12, -8, RED),
        hand(g, 'open when you’re\ngrumpy (snacks\ninside)', 1.8, 0.73, 0.54, 5),
        g.sticker('labels-seal-wax', 2.18, 0.58, 0.12, 6, RED),
        hand(g, 'open when you\nforget how loved\nyou are', 2.38, 0.29, 0.54, -3),
        g.sticker('labels-seal-wax', 2.78, 0.1, 0.12, -12, RED),
        type(g, 'or just open\nwhenever.\nI’m not going\nanywhere.', 3.18, 0.14, 0.66, { fontFamily: 'Dancing Script', fontSize: 92, fontWeight: 700, color: RED, lineHeight: 1.05 }),
        type(g, 'xx, [Sam]', 3.5, 0.58, 0.36, { fontFamily: 'Dancing Script', fontSize: 64, color: RED, align: 'right' }),
        g.sticker('labels-seal-wax', 3.2, 0.56, 0.18, -8, RED),
        type(g, 'P.S. I kept every note\nyou left on the fridge', 3.34, 0.79, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 34, color: BLUSH, align: 'right', lineHeight: 1.3 }),
        type(g, 'keep these\nsomewhere safe', 1.27, 0.6, 0.36, { fontFamily: 'Lora', italic: true, fontSize: 32, color: BLUSH, lineHeight: 1.3 }),
        type(g, 'OPEN THE NEXT ONE →', 0.08, 0.945, 0.36, { fontFamily: 'Lora', fontSize: 22, fontWeight: 700, color: CREAM, align: 'left', letterSpacing: 4 }),
        g.sticker('fl-1f48c', 0.74, 0.22, 0.2, 12),
        g.sticker('fl-1f339', 3.8, 0.12, 0.12, -20),
        g.sticker('sparkle', 2.94, 0.5, 0.06, 0, BLUSH),
        g.sticker('sparkle', 0.94, 0.06, 0.05, 0, BLUSH),
      ],
    }),
  )
})()

const mixtape = (() => {
  const LIME = '#D7FF3A'
  const INK = '#16123D'
  const PINK = '#FF3D9A'
  const keyline = { frame: 'keyline' as const, borderColor: INK, filter: 'vivid' as const }
  const badge = (g: Grid, n: string, x: number, y: number) => [
    circle(g, x, y, 0.1, PINK),
    type(g, n, x, y + 0.022, 0.1, { fontFamily: 'Space Mono', fontSize: 36, fontWeight: 700, color: INK, align: 'center' }),
  ]
  const tracks = (g: Grid, text: string, x: number, y: number) => type(g, text, x, y, 0.46, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: INK, lineHeight: 1.6 })
  return idea(
    ['friends/596.jpg', 'valentines/365.jpg', 'city-break/164.jpg', 'friends/469.jpg', 'vacation/77.jpg', 'summer/64.jpg', 'food/1060.jpg', 'summer/900.jpg'],
    { id: 'romantic-mixtape', name: 'Mixtape for you', tags: ['romantic', 'bold'], slots: 8, slides: 5 },
    (g) => ({
      background: solid(LIME),
      underlay: [g.shape('rect', 4, 0, 1, 0.5, INK)],
      slots: [
        g.slot(0.66, 0.46, 0.5, 0.36, keyline, 4),
        g.slot(1.22, 0.07, 0.5, 0.4, keyline, -2),
        g.slot(1.7, 0.5, 0.52, 0.32, keyline, 3),
        g.slot(2.28, 0.06, 0.62, 0.42, keyline, -2),
        g.slot(2.76, 0.52, 0.48, 0.3, keyline, 4),
        g.slot(3.3, 0.08, 0.42, 0.38, keyline, 3),
        g.slot(3.4, 0.54, 0.5, 0.3, keyline, -3),
        g.slot(4.1, 0.06, 0.8, 0.4, keyline, 0),
      ],
      decorations: [
        type(g, 'A MIXTAPE\nCALLED US', 0.07, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 170, color: INK, lineHeight: 1 }),
        type(g, 'SIDE A · 8 TRACKS · NO SKIPS', 0.08, 0.32, 0.62, { fontFamily: 'Space Mono', fontSize: 27, fontWeight: 700, color: LIME, align: 'center', pill: { color: INK, padding: 14 } }),
        g.sticker('retro-cassette', 0.06, 0.4, 0.56, -6),
        type(g, 'PRESS PLAY →', 0.66, 0.85, 0.28, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK, align: 'center', pill: { color: PINK, padding: 14 } }),
        ...badge(g, '01', 0.62, 0.42),
        ...badge(g, '02', 1.18, 0.04),
        ...badge(g, '03', 1.66, 0.46),
        tracks(g, '01 your laugh (live) · 3:14\n02 sunday, 9am · 4:02\n03 stole the duvet · 2:58', 1.22, 0.55),
        ...badge(g, '04', 2.24, 0.02),
        ...badge(g, '05', 2.72, 0.48),
        tracks(g, '04 same boat · 3:33\n05 long walk home · 5:21', 2.28, 0.58),
        ...badge(g, '06', 3.26, 0.04),
        ...badge(g, '07', 3.36, 0.5),
        type(g, 'SIDE B →', 3.74, 0.3, 0.2, { fontFamily: 'Anton', fontSize: 56, color: INK, align: 'left' }),
        ...badge(g, '08', 4.06, 0.02),
        type(g, 'PRESS\nREPEAT', 4.08, 0.5, 0.86, { fontFamily: 'Anton', fontSize: 190, color: INK, lineHeight: 0.95 }),
        type(g, 'made by [SAM] for [ALEX]', 4.1, 0.86, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK }),
        g.sticker('ph-repeat', 4.72, 0.56, 0.18, 0, PINK),
        g.shape('line', 0.3, 0.935, 4.4, 0.012, 'none', 0, { stroke: { color: INK, width: 6 } }),
        g.shape('line', 0.3, 0.935, 2.3, 0.012, 'none', 0, { stroke: { color: PINK, width: 12 } }),
        circle(g, 2.57, 0.922, 0.05, INK),
        type(g, '1:12', 0.08, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK }),
        type(g, '∞', 4.74, 0.912, 0.2, { fontFamily: 'Space Mono', fontSize: 36, fontWeight: 700, color: INK }),
        g.sticker('fl-1f3a7', 2.36, 0.7, 0.16, -10),
        g.sticker('scribbles-heart', 1.62, 0.12, 0.12, 10, PINK),
        g.sticker('ph-music-notes', 3.78, 0.6, 0.12, 12, INK),
      ],
    }),
  )
})()

export const IDEAS: Idea[] = [softLaunch, hardLaunch, usLately, romcom, openWhen, mixtape]

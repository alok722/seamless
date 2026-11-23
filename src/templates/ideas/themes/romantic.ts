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
  return idea(
    ['valentines/815.jpg', 'hiking/455.jpg', 'valentines/1027.jpg', 'food/1060.jpg', 'friends/469.jpg', 'summer/845.jpg'],
    { id: 'romantic-soft-launch', name: 'Soft launch', tags: ['romantic', 'editorial'], slots: 6, slides: 4 },
    (g) => ({
      background: sky('qwantani_dusk_2_puresky', 0, 0),
      slots: [
        g.slot(0.06, 0.45, 0.62, 0.5, { ...ARCH, shadow: SOFT_SHADOW, ...look }),
        g.slot(0.72, 0.54, 0.6, 0.38, print, 4),
        g.slot(1.4, 0.05, 0.58, 0.6, print),
        g.slot(1.86, 0.63, 0.62, 0.33, print, -3),
        g.slot(2.26, 0.04, 0.9, 0.56, print, 2),
        g.slot(3.4, 0.06, 0.56, 0.58, { ...ARCH, shadow: SOFT_SHADOW, ...look }),
      ],
      decorations: [
        type(g, 'soft\nlaunch', 0.07, 0.03, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 220, color: PLUM, lineHeight: 0.92 }),
        type(g, "a hand. a shadow. half a face.\nthat's all you're getting.", 0.08, 0.355, 0.8, { fontFamily: 'Inter', fontSize: 32, color: PLUM, lineHeight: 1.3 }),
        type(g, 'MORE CLUES →', 0.74, 0.9, 0.26, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: PLUM, align: 'center', pill: { color: CORAL, padding: 14 } }),
        g.shape('rect', 1.38, 0.24, 0.62, 0.054, PLUM),
        type(g, 'no names.\nno tags.\nno notes.', 2.52, 0.64, 0.46, { fontFamily: 'Playfair Display', italic: true, fontSize: 96, color: PLUM, lineHeight: 1 }),
        type(g, 'full reveal\nat 1k likes', 3.07, 0.68, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 128, color: PLUM, lineHeight: 0.95 }),
        type(g, 'jk. maybe.', 3.5, 0.87, 0.4, { fontFamily: 'Caveat', fontSize: 64, fontWeight: 700, color: CORAL, align: 'right' }),
        g.sticker('fl-1f92b', 3.02, 0.47, 0.18, -8),
        g.sticker('scribbles-heart', 0.66, 0.03, 0.16, 10, CORAL),
        g.sticker('sparkle', 3.22, 0.04, 0.08, 0, MIST),
        g.sticker('sparkle', 3.94, 0.66, 0.06, 0, MIST),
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
        g.slot(0.06, 0.48, 0.9, 0.48, card, -2),
        g.slot(1.14, 0.04, 0.8, 0.64, card, 2),
        g.slot(1.7, 0.62, 0.58, 0.34, card, -4),
        g.slot(1.06, 0.71, 0.58, 0.26, card, 3),
        g.slot(2.36, 0.26, 0.58, 0.46, card, -3),
      ],
      decorations: [
        type(g, "IT'S\nOFFICIAL", 0.06, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 240, color: CREAM, lineHeight: 0.9, shadow: { color: INK, blur: 0, offsetX: 8, offsetY: 8 } }),
        rotate(type(g, '(finally)', 0.6, 0.08, 0.34, { fontFamily: 'Caveat', fontSize: 84, fontWeight: 700, color: CREAM, align: 'center' }), -8),
        rotate(g.shape('torn-strip', 0.66, 0.385, 0.7, 0.085, CREAM), -5),
        rotate(type(g, 'YES, THAT ONE →', 0.66, 0.41, 0.7, { fontFamily: 'Poppins', fontSize: 38, fontWeight: 700, color: VERM, align: 'center', letterSpacing: 2 }), -5),
        type(g, '[ALEX] + [SAM]', 0.24, 0.875, 0.5, { fontFamily: 'Permanent Marker', fontSize: 40, color: INK, align: 'center', pill: { color: CREAM, padding: 14 } }),
        type(g, 'TAKEN.', 2.06, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 260, color: CREAM, shadow: { color: INK, blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'thanks for asking', 2.3, 0.77, 0.66, { fontFamily: 'Permanent Marker', fontSize: 70, color: INK, align: 'center' }),
        g.sticker('fl-1f497', 2.82, 0.17, 0.16, 12),
        g.sticker('fl-1f48b', 1.84, 0.57, 0.13, -14),
        g.sticker('scribbles-heart', 2.1, 0.3, 0.16, -10, CREAM),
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
  return idea(
    ['anniversary/129.jpg', 'valentines/696.jpg', 'food/493.jpg', 'friends/469.jpg', 'summer/64.jpg', 'city-break/164.jpg', 'hiking/685.jpg', 'vacation/947.jpg', 'summer/900.jpg'],
    { id: 'romantic-us-lately', name: 'Us, lately', tags: ['romantic', 'scrapbook'], slots: 9, slides: 7 },
    (g) => ({
      background: texture('paper', ['#F6EDE1', '#EADBC8'], 21),
      underlay: [
        rotate(g.shape('paper', 1.0, 0.5, 0.84, 0.48, SAGE), 4),
        rotate(g.shape('paper', 2.5, 0.42, 0.8, 0.56, SAGE), -3),
        rotate(g.shape('paper', 4.12, 0.44, 1.06, 0.54, SAGE), 3),
        g.shape('rect', 5.88, 0, 1.12, 0.5, SAGE),
      ],
      slots: [
        g.slot(0.06, 0.41, 0.8, 0.54, polaroid, -3),
        g.slot(0.96, 0.04, 0.6, 0.44, polaroid, 4),
        g.slot(1.06, 0.54, 0.7, 0.42, polaroid, -3),
        g.slot(1.6, 0.04, 0.96, 0.54, polaroid, 2),
        g.slot(2.6, 0.46, 0.6, 0.5, polaroid, -3),
        g.slot(3.3, 0.04, 0.9, 0.5, polaroid, -4),
        g.slot(4.22, 0.48, 0.9, 0.48, polaroid, 2),
        g.slot(4.66, 0.05, 0.8, 0.4, polaroid, 3),
        g.slot(5.56, 0.42, 0.64, 0.54, polaroid, -3),
      ],
      decorations: [
        type(g, 'us,\nlately', 0.07, 0.04, 0.86, { fontFamily: 'DM Serif Display', fontSize: 250, color: TERRA, lineHeight: 0.88 }),
        type(g, 'swipe, slowly →', 0.6, 0.91, 0.34, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#FFF6EA', align: 'center', pill: { color: TERRA, padding: 14 } }),
        g.tape(0.46, 0.4, -6),
        g.tape(1.26, 0.03, 5),
        g.tape(2.08, 0.03, -4),
        type(g, 'the slow\nmornings', 2.06, 0.64, 0.5, { fontFamily: 'DM Serif Display', fontSize: 120, color: TERRA, lineHeight: 0.95 }),
        g.tape(3.75, 0.03, 6),
        note(g, 'stole your hoodie\n(keeping it)', 3.3, 0.62, 0.5),
        g.tape(5.06, 0.04, -3),
        g.tape(5.88, 0.41, 4),
        rotate(note(g, 'p.s. you snore. cutely.', 6.08, 0.06, 0.5, '#FFF6EA'), -4),
        type(g, 'more of\nthis, please', 6.24, 0.58, 0.72, { fontFamily: 'DM Serif Display', fontSize: 130, color: TERRA, lineHeight: 0.92 }),
        g.sticker('fl-1f337', 6.62, 0.16, 0.26, 8),
        g.sticker('heart', 6.2, 0.2, 0.12, -10, '#FFF6EA'),
        g.sticker('heart', 6.34, 0.32, 0.07, 12, '#FFF6EA'),
        g.sticker('scribbles-heart', 0.64, 0.25, 0.14, 8, TERRA),
        g.sticker('retro-daisy', 3.08, 0.4, 0.12, 10),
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
  const scene = (g: Grid, title: string, x: number, y: number) => type(g, title, x, y, 0.86, { fontFamily: 'Abril Fatface', fontSize: 96, color: INK, lineHeight: 1 })
  return idea(
    ['friends/469.jpg', 'food/1060.jpg', 'valentines/815.jpg', 'city-break/164.jpg', 'anniversary/1004.jpg', 'vacation/947.jpg', 'summer/900.jpg'],
    { id: 'romantic-romcom', name: 'Now showing: us', tags: ['romantic', 'poster'], slots: 7, slides: 5 },
    (g) => ({
      background: gradient(90, [0, '#FFE3EA'], [1, '#FFB9C9']),
      slots: [
        g.slot(0.06, 0.09, 0.88, 0.55, { ...still, frame: 'none' }),
        g.slot(1.1, 0.17, 0.62, 0.44, still, -2),
        g.slot(1.74, 0.56, 0.66, 0.4, still, 3),
        g.slot(2.28, 0.06, 0.56, 0.48, still, -4),
        g.slot(2.92, 0.15, 1.02, 0.5, still, -1),
        g.slot(3.8, 0.62, 0.6, 0.34, still, 4),
        g.slot(4.12, 0.06, 0.8, 0.48, still, 2),
      ],
      decorations: [
        type(g, 'NOW SHOWING →', 0.68, 0.025, 0.26, { fontFamily: 'Oswald', fontSize: 26, fontWeight: 700, color: CREAM, align: 'center', letterSpacing: 4, pill: { color: CHERRY, padding: 14 } }),
        type(g, 'Meant\nto Be-ish', 0.06, 0.665, 0.88, { fontFamily: 'Abril Fatface', fontSize: 150, color: CHERRY, lineHeight: 0.92 }),
        g.sticker('labels-seal-starburst', 0.82, 0.5, 0.26, -10, CHERRY),
        scene(g, 'The meet-cute', 1.1, 0.06),
        scene(g, 'The grand gesture', 3.0, 0.035),
        type(g, '(I did the dishes)', 3.0, 0.69, 0.6, { fontFamily: 'Caveat', fontSize: 70, fontWeight: 700, color: CHERRY }),
        type(g, 'COMING SOON\nTO A COUCH\nNEAR YOU', 4.44, 0.6, 0.52, { fontFamily: 'Anton', fontSize: 100, color: CHERRY, lineHeight: 1 }),
        g.sticker('fl-1f37f', 4.78, 0.8, 0.18, 10),
        g.sticker('fl-1f3ac', 3.76, 0.02, 0.12, -8),
        g.sticker('scribbles-heart', 1.62, 0.12, 0.12, 12, CHERRY),
        g.sticker('fl-1f339', 2.44, 0.7, 0.13, -12),
      ],
    }),
  )
})()

const openWhen = (() => {
  const CREAM = '#FFF6EA'
  const RED = '#9E1636'
  const look = { filter: 'vintage' as const }
  const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...look }
  const hand = (g: Grid, text: string, x: number, y: number, w: number, rot: number) =>
    rotate(type(g, text, x, y, w, { fontFamily: 'Dancing Script', fontSize: 62, fontWeight: 700, color: RED, lineHeight: 1.05 }), rot)
  return idea(
    ['valentines/815.jpg', 'valentines/365.jpg', 'anniversary/1004.jpg', 'food/493.jpg', 'valentines/696.jpg'],
    { id: 'romantic-open-when', name: 'Open when', tags: ['romantic', 'stationery'], slots: 5, slides: 4 },
    (g) => ({
      background: sky('velour_velvet', 0.45, 0),
      underlay: [
        rotate(g.shape('paper', 0.8, 0.63, 0.5, 0.28, CREAM), -4),
        rotate(g.shape('paper', 1.6, 0.08, 0.58, 0.34, CREAM), 4),
        rotate(g.shape('paper', 2.3, 0.58, 0.6, 0.32, CREAM), -3),
        rotate(g.shape('paper', 2.94, 0.05, 0.96, 0.32, CREAM), 2),
      ],
      slots: [
        g.slot(0.05, 0.37, 0.8, 0.53, print, 3),
        g.slot(1.0, 0.03, 0.64, 0.48, print, -4),
        g.slot(1.34, 0.52, 0.94, 0.44, print, 2),
        g.slot(2.24, 0.04, 0.64, 0.48, print, 6),
        g.slot(2.96, 0.4, 0.98, 0.54, print, -2),
      ],
      decorations: [
        type(g, 'open\nwhen…', 0.07, 0.03, 0.86, { fontFamily: 'Dancing Script', fontSize: 230, fontWeight: 700, color: CREAM, lineHeight: 0.9 }),
        type(g, 'OPEN THE NEXT ONE →', 0.08, 0.945, 0.36, { fontFamily: 'Lora', fontSize: 22, fontWeight: 700, color: CREAM, align: 'left', letterSpacing: 4 }),
        g.sticker('fl-1f48c', 0.74, 0.2, 0.2, 12),
        hand(g, 'open when\nyou miss me', 0.88, 0.67, 0.4, -4),
        g.sticker('labels-seal-wax', 1.14, 0.8, 0.12, 10, RED),
        hand(g, 'open when you’re\ngrumpy (snacks\ninside)', 1.68, 0.12, 0.48, 4),
        g.sticker('labels-seal-wax', 2.02, 0.3, 0.11, -8, RED),
        hand(g, 'open when you\nforget how loved\nyou are', 2.38, 0.62, 0.48, -3),
        g.sticker('labels-seal-wax', 2.74, 0.8, 0.11, 6, RED),
        type(g, 'or just open whenever.\nI’m not going anywhere.\nxx, [Sam]', 3.06, 0.09, 0.78, { fontFamily: 'Dancing Script', fontSize: 74, fontWeight: 700, color: RED, lineHeight: 1.05 }),
        g.sticker('fl-1f339', 3.78, 0.02, 0.12, -20),
      ],
    }),
  )
})()

const mixtape = (() => {
  const LIME = '#D7FF3A'
  const INK = '#16123D'
  const PINK = '#FF3D9A'
  const keyline = { frame: 'keyline' as const, borderColor: INK, filter: 'vivid' as const }
  return idea(
    ['friends/596.jpg', 'valentines/365.jpg', 'city-break/164.jpg', 'friends/469.jpg', 'vacation/77.jpg', 'summer/64.jpg', 'summer/900.jpg'],
    { id: 'romantic-mixtape', name: 'Mixtape for you', tags: ['romantic', 'bold'], slots: 7, slides: 5 },
    (g) => ({
      background: solid(LIME),
      underlay: [g.shape('rect', 4, 0, 1, 0.5, INK)],
      slots: [
        g.slot(0.34, 0.4, 0.78, 0.5, keyline, 4),
        g.slot(1.24, 0.05, 0.66, 0.48, keyline, -2),
        g.slot(1.7, 0.55, 0.76, 0.36, keyline, 3),
        g.slot(2.28, 0.05, 0.96, 0.53, keyline, -2),
        g.slot(2.7, 0.6, 0.66, 0.3, keyline, 4),
        g.slot(3.38, 0.06, 0.56, 0.58, keyline, 3),
        g.slot(4.08, 0.04, 0.84, 0.42, keyline, 0),
      ],
      decorations: [
        type(g, 'A MIXTAPE\nCALLED US', 0.07, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 170, color: INK, lineHeight: 1 }),
        type(g, 'SIDE A · 7 TRACKS · NO SKIPS', 0.08, 0.32, 0.62, { fontFamily: 'Space Mono', fontSize: 27, fontWeight: 700, color: LIME, align: 'center', pill: { color: INK, padding: 14 } }),
        g.sticker('retro-cassette', 0.02, 0.56, 0.42, -6),
        type(g, 'PRESS PLAY →', 0.06, 0.895, 0.28, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK, align: 'center', pill: { color: PINK, padding: 14 } }),
        type(g, '01 your laugh (live) · 3:14\n02 sunday, 9am · 4:02\n03 stole the duvet · 2:58\n04 same boat · 3:33\n05 long walk home · 5:21', 1.2, 0.6, 0.48, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: INK, lineHeight: 1.6 }),
        type(g, 'PRESS\nREPEAT', 4.08, 0.5, 0.86, { fontFamily: 'Anton', fontSize: 190, color: INK, lineHeight: 0.95 }),
        type(g, 'made by [SAM] for [ALEX]', 4.1, 0.86, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK }),
        g.sticker('ph-repeat', 4.72, 0.56, 0.18, 0, PINK),
        g.shape('line', 0.4, 0.935, 4.3, 0.012, 'none', 0, { stroke: { color: INK, width: 6 } }),
        g.shape('line', 0.4, 0.935, 2.2, 0.012, 'none', 0, { stroke: { color: PINK, width: 12 } }),
        circle(g, 2.57, 0.922, 0.05, INK),
        g.sticker('fl-1f3a7', 2.48, 0.66, 0.16, -10),
        g.sticker('scribbles-heart', 1.82, 0.01, 0.12, 10, PINK),
        g.sticker('ph-music-notes', 3.9, 0.66, 0.14, 12, INK),
      ],
    }),
  )
})()

export const IDEAS: Idea[] = [softLaunch, hardLaunch, usLately, romcom, openWhen, mixtape]

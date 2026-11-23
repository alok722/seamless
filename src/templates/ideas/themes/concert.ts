import { ARCH, designed, DEEP_SHADOW, ELLIPSE, FILM, FILMSTRIP, gradient, POLAROID, PRINT, round, sky, SOFT_SHADOW, texture, torn, type Grid } from '../../designed/dsl'
import { readingOrder } from '../../../model/geometry'
import type { DesignedTemplate } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (occasion: string, photos: string[], t: DesignedTemplate): Idea => {
  const order = readingOrder(t.build(t.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion, samples: order.map((s) => photos[s.i]), ...t }
}
const hard = (color: string, d = 8) => ({ color, blur: 0, offsetX: d, offsetY: d })

const headliner = idea(
  'concert',
  ['concert/158.jpg', 'concert/452.jpg', 'concert/836.jpg', 'new-year/828.jpg', 'party/407.jpg', 'friends/390.jpg'],
  designed({ id: 'concert-headliner-poster', name: 'Headliner poster', tags: ['concert', 'bold'], slots: 6, slides: 5 }, (g) => {
    const vivid = { filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: '#0B0B0B', ...vivid }
    return {
      background: texture('mesh', ['#FF0080', '#7928CA', '#FF8A00', '#7928CA', '#FF0080', '#FF8A00'], 21),
      slots: [
        g.slot(0.06, 0.39, 1.02, 0.56, { ...FILM, ...vivid }, -2),
        g.slot(1.14, 0.06, 0.92, 0.44, { frame: 'negative', ...vivid }, 3),
        g.slot(2.14, 0.06, 0.76, 0.46, card, -3),
        g.slot(2.1, 0.56, 1.0, 0.4, { ...FILMSTRIP, ...vivid }, -2),
        g.slot(3.2, 0.06, 0.92, 0.44, { frame: 'negative', ...vivid }, 4),
        g.slot(4.24, 0.44, 0.7, 0.48, { ...POLAROID, ...vivid }, 4),
      ],
      decorations: [
        g.text('caption', 'LIVE · [CITY] · 14–16 JUN', 0.08, 0.035, 0.6, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#ffffff', pill: { color: '#0B0B0B', padding: 14 } }),
        g.text('headline', "SUNDOWN\nFEST '26", 0.07, 0.09, 0.8, { fontSize: 180, color: '#ffffff', align: 'left', lineHeight: 0.98, shadow: hard('#0B0B0B', 9) }),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0B0B', pill: { color: '#00F5D4', padding: 12 } }),
        g.text('headline', 'FRONT ROW\nOR BUST', 1.1, 0.58, 0.9, { fontSize: 140, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, shadow: null, stroke: { color: '#ffffff', width: 5 } }),
        g.text('caption', 'lost my voice,\nfound my people', 3.16, 0.6, 0.66, { fontFamily: 'Permanent Marker', fontSize: 64, color: '#00F5D4', align: 'left', lineHeight: 1.15, shadow: hard('#0B0B0B', 4) }),
        g.text('headline', 'SAME FIELD\nNEXT YEAR', 4.18, 0.08, 0.78, { fontSize: 150, color: '#ffffff', align: 'left', lineHeight: 0.98, shadow: hard('#0B0B0B', 9) }),
        g.sticker('ph-music-notes', 0.84, 0.28, 0.1, 10, '#00F5D4'),
        g.sticker('retro-disco-ball', 2.82, 0.4, 0.2, -8),
        g.sticker('fl-1f3b8', 3.82, 0.48, 0.18, -14),
        g.sticker('confetti', 4.04, 0.32, 0.16, 8),
        g.sticker('fl-1f3a4', 4.76, 0.8, 0.18, 12),
      ],
    }
  }),
)

const setlist = idea(
  'concert',
  ['concert/453.jpg', 'concert/452.jpg', 'concert/117.jpg', 'concert/1082.jpg', 'concert/158.jpg'],
  designed({ id: 'concert-setlist', name: 'Setlist', tags: ['concert', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const noir = { filter: 'noir' as const, shadow: DEEP_SHADOW }
    const red = '#FF2D55'
    const mono = (text: string, x: number, y: number, w: number, color = '#F5F5F5') =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 26, color, align: 'left', letterSpacing: 1 })
    const gaffer = (x: number, y: number, r: number) => rotate(g.shape('tape', x, y, 0.17, 0.034, '#3D3D3D'), r)
    return {
      background: texture('concrete', ['#0A0A0A', '#161616', '#3D3D3D'], 4),
      slots: [
        g.slot(0.06, 0.24, 1.0, 0.58, noir),
        g.slot(1.16, 0.05, 0.9, 0.44, noir, -2),
        g.slot(1.5, 0.53, 0.86, 0.31, noir, 2),
        g.slot(2.16, 0.05, 0.88, 0.48, noir),
        g.slot(2.62, 0.57, 1.04, 0.28, noir, -2),
      ],
      underlay: [g.shape('rect', 0.08, 0.872, 3.84, 0.004, red)],
      decorations: [
        g.text('date', 'SETLIST', 0.08, 0.03, 0.84, { fontSize: 240, color: '#F5F5F5', align: 'left', letterSpacing: 6, lineHeight: 0.95 }),
        gaffer(0.08, 0.22, -8),
        gaffer(0.92, 0.8, -6),
        gaffer(1.98, 0.04, 6),
        mono('01 — the one that made me cry', 0.08, 0.9, 0.6),
        g.text('caption', 'NEXT TRACK →', 0.7, 0.892, 0.24, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#0A0A0A', pill: { color: red, padding: 12 } }),
        mono('04 — ears still ringing', 1.08, 0.9, 0.86, red),
        mono('07 — the one we screamed', 2.08, 0.9, 0.86),
        g.sticker('scribbles-circle', 2.04, 0.858, 0.12, 0, red),
        g.text('date', 'ENCORE.', 3.12, 0.06, 0.86, { fontSize: 250, color: red, align: 'left', letterSpacing: 6, lineHeight: 0.95 }),
        g.sticker('ph-microphone-stage', 3.62, 0.3, 0.22, 8, red),
        g.sticker('ph-speaker-high', 3.3, 0.36, 0.1, -6, '#BDBDBD'),
      ],
    }
  }),
)

const festivalBrain = idea(
  'concert',
  ['concert/452.jpg', 'year-recap/639.jpg', 'concert/836.jpg', 'party/407.jpg', 'year-recap/590.jpg', 'friends/695.jpg', 'year-recap/816.jpg'],
  designed({ id: 'concert-festival-brain', name: 'Festival brain', tags: ['concert', 'scrapbook'], slots: 7, slides: 6 }, (g) => {
    const film = { filter: 'film' as const }
    const pol = { ...POLAROID, ...film }
    const rip = (seed: number) => ({ ...torn(seed), ...film })
    const pink = '#F72585'
    const ink = '#3A0CA3'
    const marker = (text: string, x: number, y: number, w: number, size = 60, color = ink) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: size, color, align: 'left', lineHeight: 1.15 })
    return {
      background: texture('clouds', ['#FFC8E4', '#BDEBFF', '#FFFFFF', '#FFF3E0'], 5),
      slots: [
        g.slot(0.08, 0.24, 0.96, 0.58, pol, 3),
        g.slot(1.12, 0.46, 0.92, 0.48, rip(3), -5),
        g.slot(1.76, 0.05, 0.88, 0.4, pol, -6),
        g.slot(2.36, 0.5, 0.96, 0.44, rip(8), 5),
        g.slot(3.3, 0.05, 0.9, 0.42, pol, -4),
        g.slot(4.3, 0.52, 0.96, 0.42, rip(15), -4),
        g.slot(4.9, 0.05, 0.96, 0.42, pol, 4),
      ],
      decorations: [
        rotate(g.text('handwritten', 'festival brain', 0.06, 0.02, 0.9, { fontFamily: 'Pacifico', fontSize: 150, color: pink, align: 'left', lineHeight: 1.05, stroke: { color: '#ffffff', width: 10 }, shadow: { color: 'rgba(58,12,163,0.25)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.text('caption', '[FESTIVAL] · WEEKEND ONE', 0.12, 0.905, 0.56, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 14 } }),
        g.sticker('washi-sheer-lilac', 0.4, 0.17, 0.2, -4),
        g.sticker('scribbles-curved-arrow', 0.76, 0.84, 0.14, -10, pink),
        marker('slept 3 hours,\nzero regrets', 1.1, 0.08, 0.64),
        g.tape(2.2, 0.03, -8),
        marker('meet at the flag\n(we never did)', 2.7, 0.08, 0.58),
        g.sticker('fl-1f308', 2.0, 0.84, 0.14, 8),
        g.tape(3.75, 0.03, 5),
        marker('lost & found:\nmy voice', 3.42, 0.62, 0.62, 64),
        g.sticker('retro-y2k-star', 4.42, 0.2, 0.12, 12),
        g.tape(5.38, 0.03, -3),
        rotate(g.text('handwritten', 'post-festival\nblues loading...', 5.3, 0.58, 0.66, { fontFamily: 'Pacifico', fontSize: 70, color: pink, align: 'left', lineHeight: 1.15, stroke: { color: '#ffffff', width: 6 } }), -4),
        rotate(g.shape('rect', 5.34, 0.86, 0.5, 0.03, '#ffffff', 0, { cornerRadius: 12, stroke: { color: ink, width: 4 } }), -4),
        rotate(g.shape('rect', 5.35, 0.864, 0.18, 0.022, '#FFD60A', 0, { cornerRadius: 10 }), -4),
        g.sticker('sparkles', 4.2, 0.36, 0.1, 0),
      ],
    }
  }),
)

const admitOne = idea(
  'concert',
  ['concert/158.jpg', 'concert/453.jpg', 'concert/452.jpg', 'concert/836.jpg', 'year-recap/816.jpg'],
  designed({ id: 'concert-admit-one', name: 'Admit one', tags: ['concert', 'ticket'], slots: 5, slides: 4 }, (g) => {
    const print = { ...PRINT, filter: 'vintage' as const }
    const paper = '#F1E6CC'
    const cream = '#FFF3DC'
    const red = '#D62839'
    const mono = (text: string, x: number, y: number, w: number, size = 24, align: 'left' | 'center' = 'left') =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color: cream, align, letterSpacing: 2, lineHeight: 1.4 })
    const perforation = Array.from({ length: 19 }, (_, i) => circle(g, 3.29, 0.135 + i * 0.039, 0.022, paper))
    const barcode = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2].reduce<{ x: number; bars: ReturnType<Grid['shape']>[] }>(
      (acc, w, i) => ({ x: acc.x + w * 0.0055 + 0.006, bars: i % 2 ? acc.bars : [...acc.bars, g.shape('rect', acc.x, 0.77, w * 0.0055, 0.07, cream)] }),
      { x: 3.43, bars: [] },
    ).bars
    return {
      background: texture('paper', [paper, '#E3D2AC'], 9),
      slots: [
        g.slot(0.12, 0.3, 0.98, 0.58, print, -2),
        g.slot(1.22, 0.11, 0.96, 0.41, print, 4),
        g.slot(1.84, 0.53, 0.96, 0.35, print, 2),
        g.slot(2.24, 0.1, 1.0, 0.4, print, -3),
        g.slot(3.4, 0.12, 0.5, 0.38, print, 3),
      ],
      underlay: [
        g.shape('rect', 0.06, 0.07, 3.88, 0.86, red, 0, { cornerRadius: 40 }),
        g.shape('rect', 0.1, 0.1, 3.8, 0.8, 'none', 0, { cornerRadius: 26, stroke: { color: 'rgba(255,243,220,0.6)', width: 4 } }),
        circle(g, 3.24, 0.03, 0.1, paper),
        circle(g, 3.24, 0.89, 0.1, paper),
        ...perforation,
      ],
      decorations: [
        mono('★ NOVA KID — LIVE ★', 0.14, 0.11, 0.72),
        g.text('headline', 'ADMIT ONE', 0.13, 0.14, 0.9, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 170, color: cream, align: 'left', lineHeight: 0.95, shadow: { color: 'rgba(90,10,20,0.45)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'SWIPE →', 0.7, 0.85, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: red, pill: { color: cream, padding: 12 } }),
        g.text('headline', 'ROW F\nSEAT 12', 1.16, 0.57, 0.62, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 130, color: cream, align: 'left', lineHeight: 0.98, shadow: null }),
        g.sticker('labels-postmark', 1.96, 0.36, 0.22, -8, cream),
        g.text('handwritten', 'worth every\npenny', 2.84, 0.58, 0.42, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 66, color: cream, align: 'left', lineHeight: 1.05 }),
        g.sticker('ph-star-four', 2.86, 0.8, 0.07, 0, cream),
        g.sticker('ph-star-four', 0.94, 0.15, 0.07, 0, cream),
        g.text('headline', 'KEEP\nTHE\nSTUB', 3.4, 0.52, 0.5, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 88, color: cream, align: 'left', lineHeight: 0.95, shadow: null }),
        ...barcode,
      ],
    }
  }),
)

const laser = idea(
  'concert',
  ['concert/158.jpg', 'concert/452.jpg', 'concert/453.jpg', 'new-year/1079.jpg', 'year-recap/816.jpg', 'party/56.jpg'],
  designed({ id: 'concert-laser-show', name: 'Laser show', tags: ['concert', 'neon'], slots: 6, slides: 5 }, (g) => {
    const cyan = '#00F0FF'
    const pink = '#FF2BD6'
    const neon = (c: string) => round(28, { frame: 'line', borderColor: c, filter: 'cool', shadow: { color: c, blur: 30, offsetY: 0 } })
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const beam = (px: number, py: number, angle: number, len: number, color: string) => {
      const rad = (angle * Math.PI) / 180
      const cx = px * 1080 + ((len * 1080) / 2) * Math.cos(rad)
      const cy = py * 1350 + ((len * 1080) / 2) * Math.sin(rad)
      return { ...g.shape('rect', (cx - (len * 1080) / 2) / 1080, (cy - 3) / 1350, len, 6 / 1350, color, angle), opacity: 0.4 }
    }
    const fan = [-168, -150, -132, -112, -90, -68, -48, -30, -12].map((a, i) => beam(2.5, 1.02, a, 2.3, i % 2 ? pink : cyan))
    const outline = (text: string, x: number, y: number, w: number, size: number, c: string) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: size, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, stroke: { color: c, width: 4 }, shadow: glow(c) })
    const solidGlow = (text: string, x: number, y: number, w: number, size: number, c: string) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: size, color: '#ffffff', align: 'left', lineHeight: 1, shadow: glow(c) })
    return {
      background: gradient(0, [0, '#05010F'], [0.6, '#120A3A'], [1, '#2B0A5E']),
      slots: [
        g.slot(0.06, 0.31, 1.0, 0.6, neon(cyan)),
        g.slot(1.2, 0.06, 0.9, 0.42, neon(pink), 3),
        g.slot(1.7, 0.56, 1.0, 0.38, neon(cyan)),
        g.slot(2.4, 0.06, 0.96, 0.44, neon(pink), -2),
        g.slot(3.2, 0.52, 0.96, 0.42, neon(pink), 2),
        g.slot(4.24, 0.38, 0.7, 0.52, neon(cyan), -2),
      ],
      underlay: fan,
      decorations: [
        solidGlow('LOST IN THE', 0.07, 0.05, 0.92, 112, cyan),
        outline('LIGHTS', 0.07, 0.145, 0.9, 150, pink),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#05010F', pill: { color: cyan, padding: 12 } }),
        g.text('handwritten', 'bass in my\nchest, still', 1.12, 0.6, 0.56, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 84, color: cyan, align: 'left', lineHeight: 1.05, shadow: glow(cyan) }),
        solidGlow('SAME TIME', 4.07, 0.07, 0.9, 120, cyan),
        outline('NEXT TOUR?', 4.07, 0.17, 0.92, 116, pink),
        g.sticker('fl-1f3a7', 1.04, 0.36, 0.16, -10),
        g.sticker('ph-waveform', 2.2, 0.46, 0.12, 0, pink),
        g.sticker('ph-lightning', 3.5, 0.2, 0.14, -12, '#FFE600'),
        g.sticker('retro-chrome-sparkle', 3.82, 0.36, 0.12, 0),
        g.sticker('ph-speaker-high', 4.06, 0.8, 0.12, -8, cyan),
      ],
    }
  }),
)

const sideA = idea(
  'concert',
  ['concert/836.jpg', 'concert/453.jpg', 'concert/145.jpg', 'concert/39.jpg', 'concert/1082.jpg'],
  designed({ id: 'concert-side-a', name: 'Side A', tags: ['concert', 'retro'], slots: 5, slides: 4 }, (g) => {
    const warm = { filter: 'warm' as const, shadow: SOFT_SHADOW }
    const brown = '#5A2A12'
    const rust = '#C2410C'
    const cream = '#FBEBD0'
    return {
      background: gradient(90, [0, cream], [0.64, cream], [0.64, '#F5B700'], [0.7, '#F5B700'], [0.7, '#F26B1D'], [0.76, '#F26B1D'], [0.76, rust], [0.82, rust], [0.82, brown], [1, brown]),
      slots: [
        g.slot(0.08, 0.31, 0.72, 0.66, { ...ARCH, ...warm }),
        g.slot(1.12, 0.25, 1.0, 0.5, round(40, warm), 2),
        g.square(2.42, 0.08, 0.66, { ...ELLIPSE, ...warm }),
        g.slot(2.2, 0.66, 0.76, 0.3, round(40, warm), -2),
        g.slot(3.14, 0.3, 0.8, 0.58, round(40, warm), 3),
      ],
      underlay: [g.sticker('retro-vinyl', 0.5, 0.36, 0.62, 0), g.sticker('retro-sunburst', 3.18, 0.22, 0.86, 0, '#F5B700')],
      decorations: [
        g.text('headline', 'SIDE A', 0.07, 0.035, 0.9, { fontFamily: 'Abril Fatface', fontSize: 200, color: brown, align: 'left', lineHeight: 1, shadow: { color: '#F5B700', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('handwritten', 'the night they played\nevery song we know', 0.08, 0.205, 0.9, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 46, color: rust, align: 'left', lineHeight: 1.1 }),
        g.text('caption', 'PRESS PLAY ▸', 0.66, 0.9, 0.3, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: brown, letterSpacing: 2, pill: { color: cream, padding: 14 } }),
        g.text('caption', 'A1  Opening Night\nA2  Front Row Feelings\nA3  Lost My Voice\nA4  Encore, Please', 1.16, 0.05, 0.62, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.45 }),
        g.text('headline', 'FLIP TO\nSIDE B', 3.16, 0.04, 0.8, { fontFamily: 'Abril Fatface', fontSize: 110, color: brown, align: 'left', lineHeight: 1, shadow: { color: '#F5B700', blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('caption', 'B-SIDES COMING SOON', 3.16, 0.92, 0.6, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: cream, align: 'left', letterSpacing: 4 }),
        g.sticker('retro-cassette', 2.92, 0.7, 0.22, -10),
        g.sticker('retro-flower-power', 2.24, 0.56, 0.1, 12),
        g.sticker('ph-music-notes', 1.86, 0.08, 0.12, 8, rust),
      ],
    }
  }),
)

const coverStory = idea(
  'concert',
  ['concert/453.jpg', 'concert/836.jpg', 'concert/158.jpg', 'concert/452.jpg'],
  designed({ id: 'concert-cover-story', name: 'Cover story', tags: ['concert', 'magazine'], slots: 4, slides: 3 }, (g) => {
    const matte = { filter: 'matte' as const }
    const cobalt = '#1F3BFF'
    const red = '#FF3B30'
    const ink = '#14110F'
    const serif = (text: string, x: number, y: number, w: number, size: number, color = ink, italic = false) =>
      g.text('headline', text, x, y, w, { fontFamily: 'DM Serif Display', fontSize: size, color, align: 'left', lineHeight: 1, italic, uppercase: false, shadow: null })
    const bars = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2].reduce<{ x: number; out: ReturnType<Grid['shape']>[] }>(
      (acc, w, i) => ({ x: acc.x + w * 0.005 + 0.005, out: i % 2 ? acc.out : [...acc.out, g.shape('rect', acc.x, 0.885, w * 0.005, 0.06, '#ffffff')] }),
      { x: 0.74, out: [] },
    ).out
    return {
      background: texture('linen', ['#F4F1EA', '#E4DED0'], 6),
      slots: [
        g.slot(0.06, 0.19, 0.88, 0.66, matte),
        g.slot(1.2, 0.32, 0.58, 0.6, matte),
        g.slot(1.86, 0.06, 0.66, 0.46, matte),
        g.slot(1.86, 0.56, 0.66, 0.38, matte),
      ],
      underlay: [g.shape('rect', 0, 0, 1.14, 1, cobalt), ...bars],
      decorations: [
        g.text('headline', 'FRONTROW', 0.03, 0.03, 0.94, { fontFamily: 'DM Serif Display', fontSize: 172, color: '#ffffff', lineHeight: 0.95, shadow: null }),
        g.text('headline', 'I WAS\nTHERE.', 0.1, 0.645, 0.6, { fontFamily: 'DM Serif Display', fontSize: 120, color: '#ffffff', align: 'left', lineHeight: 0.92, stroke: { color: ink, width: 2 }, shadow: { color: 'rgba(0,0,0,0.6)', blur: 18, offsetX: 0, offsetY: 4 } }),
        g.text('caption', 'COVER STORY →', 0.08, 0.895, 0.32, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 12 } }),
        g.text('headline', '“I screamed\nevery single\nword.”', 1.2, 0.06, 0.62, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, fontSize: 80, color: ink, align: 'left', lineHeight: 1.08, shadow: null }),
        serif('2h 14m on stage\n23 songs, 0 skips\n1 voice, lost', 2.57, 0.08, 0.4, 44, red),
        serif('fin.', 2.6, 0.66, 0.36, 150, red, true),
        g.sticker('scribbles-asterisk', 1.7, 0.24, 0.1, 0, red),
        g.sticker('ph-microphone-stage', 2.66, 0.36, 0.18, 8, red),
        g.sticker('ph-music-notes', 2.86, 0.86, 0.1, -8, ink),
      ],
    }
  }),
)

const louder = idea(
  'concert',
  ['concert/452.jpg', 'concert/453.jpg', 'concert/836.jpg', 'concert/1082.jpg', 'concert/158.jpg', 'concert/145.jpg', 'concert/39.jpg'],
  designed({ id: 'concert-louder', name: 'Louder', tags: ['concert', 'big type'], slots: 7, slides: 7 }, (g) => {
    const bw = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: DEEP_SHADOW, filter: 'bw' as const }
    const cream = '#FFF1D6'
    const deep = '#2B0033'
    const letter = (ch: string, cx: number, y: number, outline: boolean) =>
      g.text('headline', ch, cx - 0.3, y, 0.6, {
        fontSize: 560,
        lineHeight: 1,
        color: outline ? 'rgba(0,0,0,0)' : cream,
        stroke: outline ? { color: cream, width: 10 } : null,
        shadow: outline ? null : { color: 'rgba(43,0,51,0.35)', blur: 0, offsetX: 14, offsetY: 14 },
      })
    const marker = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: 56, color: cream, align: 'left', lineHeight: 1.1, shadow: { color: deep, blur: 0, offsetX: 4, offsetY: 4 } })
    return {
      background: gradient(0, [0, '#FF3D00'], [0.5, '#FF006E'], [1, '#8338EC']),
      slots: [
        g.slot(0.06, 0.3, 0.98, 0.64, bw, -2),
        g.slot(1.5, 0.04, 1.0, 0.52, bw, 3),
        g.slot(2.5, 0.44, 1.0, 0.52, bw, -2),
        g.slot(3.5, 0.04, 1.0, 0.52, bw, 2),
        g.slot(4.5, 0.44, 1.0, 0.52, bw, 3),
        g.slot(5.5, 0.04, 0.98, 0.52, bw, -3),
        g.slot(6.3, 0.58, 0.64, 0.38, bw, -3),
      ],
      underlay: [letter('L', 1.2, 0.03, false), letter('O', 2.0, 0.55, true), letter('U', 3.0, 0.03, false), letter('D', 4.0, 0.55, true), letter('E', 5.0, 0.03, false), letter('R', 6.0, 0.55, true)],
      decorations: [
        g.text('caption', 'NOVA KID · LIVE · [CITY]', 0.08, 0.035, 0.62, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cream, align: 'left', letterSpacing: 2 }),
        g.text('headline', 'TURN IT', 0.07, 0.07, 0.86, { fontSize: 230, color: cream, align: 'left', lineHeight: 1, shadow: { color: deep, blur: 0, offsetX: 9, offsetY: 9 } }),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cream, pill: { color: deep, padding: 12 } }),
        marker('row 1,\nobviously', 1.12, 0.64, 0.6),
        marker('the\ndrop.', 4.54, 0.1, 0.34),
        g.text('headline', 'MY EARS\nARE STILL\nRINGING', 6.52, 0.06, 0.44, { fontSize: 100, color: cream, align: 'left', lineHeight: 1, shadow: { color: deep, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.sticker('fl-1f50a', 6.56, 0.36, 0.16, -10),
        g.sticker('fl-1f3a4', 2.3, 0.56, 0.13, 12),
        g.sticker('scribbles-emphasis-lines', 0.62, 0.2, 0.12, 20, cream),
        g.sticker('retro-y2k-star', 4.24, 0.62, 0.1, 10),
        g.sticker('retro-y2k-star', 1.4, 0.48, 0.08, -10),
      ],
    }
  }),
)

const goldenHour = idea(
  'concert',
  ['friends/695.jpg', 'year-recap/590.jpg', 'friends/390.jpg', 'year-recap/639.jpg'],
  designed({ id: 'concert-golden-hour', name: 'Golden hour set', tags: ['concert', 'sky'], slots: 4, slides: 3 }, (g) => {
    const fade = { filter: 'fade' as const, shadow: SOFT_SHADOW }
    const plum = '#3A1F3D'
    const peach = '#FFE3C2'
    const pill = (text: string, x: number, y: number, w: number, size = 26) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: size, fontWeight: 700, color: peach, letterSpacing: 1, pill: { color: plum, padding: 14 } })
    const soft = { color: 'rgba(58,31,61,0.45)', blur: 18, offsetX: 0, offsetY: 6 }
    return {
      background: sky('belfast_sunset_puresky', 0.05),
      slots: [
        g.slot(0.06, 0.35, 1.0, 0.62, { ...ARCH, ...fade }),
        g.slot(1.12, 0.14, 0.9, 0.42, round(30, fade), 3),
        g.slot(1.62, 0.6, 0.9, 0.36, round(30, fade), 2),
        g.square(2.4, 0.28, 0.56, { ...ELLIPSE, ...fade }),
      ],
      decorations: [
        pill('OPEN-AIR · [PARK] · AUG 9', 0.08, 0.04, 0.5, 22),
        g.text('headline', 'golden\nhour set', 0.07, 0.09, 0.9, { fontFamily: 'DM Serif Display', fontSize: 160, color: '#ffffff', align: 'left', lineHeight: 0.92, uppercase: false, shadow: soft }),
        pill('SWIPE →', 0.74, 0.9, 0.2, 22),
        pill('sunburn & sing-alongs', 1.12, 0.05, 0.46),
        g.text('handwritten', 'the whole field\nsang the bridge', 1.08, 0.64, 0.52, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 58, color: '#ffffff', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.text('headline', 'see you at\nsoundcheck', 2.08, 0.05, 0.9, { fontFamily: 'DM Serif Display', fontSize: 120, color: '#ffffff', align: 'left', lineHeight: 0.95, uppercase: false, shadow: soft }),
        g.sticker('fl-1f3b8', 0.9, 0.33, 0.18, 14),
        g.sticker('ph-music-notes', 1.96, 0.52, 0.1, -10, peach),
        g.sticker('retro-sunset', 2.12, 0.32, 0.2, -6),
        g.sticker('fl-1f33b', 2.8, 0.8, 0.14, 12),
        g.sticker('ph-sun', 2.86, 0.27, 0.08, 0, peach),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [headliner, setlist, festivalBrain, admitOne, laser, sideA, coverStory, louder, goldenHour]

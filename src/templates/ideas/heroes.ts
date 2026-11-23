import { designed, ELLIPSE, FILM, gradient, HEART, POLAROID, SOFT_SHADOW, solid, type Grid } from '../designed/dsl'
import type { Idea } from './index'

const VIVID = { filter: 'vivid' as const }
const keylineWhite = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...VIVID }
const card = { frame: 'card' as const, borderColor: '#ffffff', ...VIVID }
const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)

const afterglow: Idea = {
  occasion: 'party',
  samples: ['party/395.jpg', 'party/548.jpg', 'party/407.jpg', 'party/195.jpg', 'party/351.jpg', 'party/223.jpg'],
  ...designed({ id: 'afterglow-blocks', name: 'Afterglow blocks', tags: ['party', 'bold'], slots: 6, slides: 4 }, (g) => ({
    background: solid('#12002B'),
    slots: [
      g.slot(0.1, 0.48, 0.64, 0.45, keylineWhite, -3),
      g.slot(0.8, 0.16, 0.82, 0.5, { ...FILM, ...VIVID }, 4),
      g.slot(1.26, 0.77, 0.62, 0.2, card, -2),
      g.slot(2.1, 0.05, 0.6, 0.34, { ...POLAROID, ...VIVID }, -5),
      g.slot(2.4, 0.56, 0.95, 0.38, keylineWhite, 3),
      g.square(3.48, 0.54, 0.42, { ...ELLIPSE, ...VIVID }),
    ],
    underlay: [g.shape('rect', 0, 0, 1.35, 1, '#6B2CF5'), g.shape('rect', 2.6, 0, 1.4, 1, '#FF2E88')],
    decorations: [
      g.text('headline', 'LAST NIGHT\nWAS A LOT', 0.08, 0.05, 0.86, { fontSize: 190, color: '#FFE14D', align: 'left', shadow: null }),
      g.text('caption', 'SAT · 11PM–?', 0.08, 0.385, 0.36, { fontFamily: 'Space Mono', fontSize: 34, fontWeight: 700, color: '#ffffff', align: 'left', pill: { color: '#FF2E88', padding: 18 } }),
      g.text('caption', 'the playlist peaked right here', 1.1, 0.69, 0.84, { fontFamily: 'Permanent Marker', fontSize: 46, color: '#FFE14D', align: 'left' }),
      rotate(g.shape('torn-strip', 1.75, 0.4, 1.2, 0.12, '#FF2E88'), -6),
      rotate(g.text('caption', 'NOBODY LEFT BEFORE 2', 1.8, 0.435, 1.1, { fontFamily: 'Space Mono', fontSize: 40, fontWeight: 700, color: '#ffffff' }), -6),
      g.text('headline', 'SAME TIME\nNEXT WEEK?', 3.06, 0.08, 0.88, { fontSize: 150, color: '#FFE14D', align: 'left', shadow: { color: '#12002B', blur: 0, offsetX: 8, offsetY: 8 } }),
      g.text('caption', 'SWIPE →', 0.76, 0.925, 0.2, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#12002B', pill: { color: '#FFE14D', padding: 14 } }),
      g.sticker('retro-disco-ball', 3.08, 0.66, 0.3, -8),
      g.sticker('retro-y2k-star', 0.86, 0.03, 0.12, 12),
      g.sticker('retro-y2k-star', 1.92, 0.24, 0.1, -10),
      g.sticker('retro-y2k-star', 3.86, 0.46, 0.09, 6),
      g.sticker('confetti', 2.72, 0.12, 0.2, 10),
      g.sticker('scribbles-curved-arrow', 1.58, 0.58, 0.14, -70, '#FFE14D'),
      g.sticker('ph-music-notes', 0.78, 0.74, 0.1, -12, '#FFE14D'),
    ],
  })),
}

const tidepool: Idea = {
  occasion: 'vacation',
  samples: ['vacation/215.jpg', 'vacation/449.jpg', 'vacation/77.jpg', 'vacation/100.jpg', 'vacation/606.jpg', 'vacation/640.jpg', 'vacation/645.jpg'],
  ...designed({ id: 'tidepool-pop', name: 'Tidepool pop', tags: ['vacation', 'beach', 'bold'], slots: 7, slides: 5 }, (g) => ({
    background: gradient(90, [0, '#00B3C7'], [0.55, '#00B3C7'], [0.55, '#F6E7C8'], [1, '#F6E7C8']),
    slots: [
      g.slot(0.14, 0.5, 0.5, 0.44, { mask: { kind: 'arch' }, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(1.1, 0.44, 0.7, 0.46, card, 2),
      g.slot(1.85, 0.08, 1.3, 0.38, keylineWhite),
      g.slot(2.2, 0.55, 0.4, 0.37, { mask: { kind: 'blob', seed: 7 }, ...VIVID }, -4),
      g.slot(2.62, 0.6, 0.33, 0.28, card, 3),
      g.slot(3.3, 0.42, 0.82, 0.5, card, -2),
      g.slot(4.08, 0.06, 0.6, 0.3, { ...POLAROID, ...VIVID }, 4),
    ],
    underlay: [
      g.shape('rect', 0, 0.545, 5, 0.012, 'rgba(255,255,255,0.7)'),
      circle(g, 0.56, 0.04, 0.62, '#FF7A59'),
      circle(g, 4.48, 0.33, 0.38, '#FF7A59'),
      g.shape('rect', 4.3, 0.551, 0.7, 0.449, '#F6E7C8'),
    ],
    decorations: [
      g.text('date', 'OUT OF\nOFFICE', 0.07, 0.08, 0.8, { fontSize: 230, color: '#073B4C', align: 'left', letterSpacing: 4, lineHeight: 0.92 }),
      g.text('handwritten', 'Bali, Indonesia', 0.07, 0.4, 0.8, { fontFamily: 'Pacifico', fontSize: 64, color: '#ffffff', align: 'left', shadow: { color: 'rgba(7,59,76,0.35)', blur: 10, offsetX: 0, offsetY: 4 } }),
      g.text('caption', 'SPF 50, ZERO PLANS', 1.1, 0.3, 0.7, { fontFamily: 'Montserrat', fontSize: 42, fontWeight: 700, color: '#073B4C', letterSpacing: 4, align: 'left' }),
      g.text('handwritten', 'salt in the hair,\nsand in everything', 3.22, 0.12, 0.8, { fontFamily: 'Pacifico', fontSize: 60, color: '#ffffff', align: 'left', shadow: { color: 'rgba(7,59,76,0.35)', blur: 10, offsetX: 0, offsetY: 4 } }),
      g.text('date', 'WISH YOU\nWERE HERE', 4.18, 0.6, 0.78, { fontSize: 140, color: '#073B4C', align: 'left', letterSpacing: 3, lineHeight: 0.95 }),
      g.sticker('labels-stamp-blank', 4.66, 0.82, 0.18, 8),
      g.sticker('palm', 1.74, 0.24, 0.26, -6),
      g.sticker('fl-1f379', 2.95, 0.68, 0.14, 10),
      g.sticker('fl-1f980', 1.12, 0.9, 0.1, -8),
      g.sticker('twinkle', 3.2, 0.42, 0.08, 0, '#ffffff'),
      g.sticker('twinkle', 0.8, 0.46, 0.06, 0, '#ffffff'),
    ],
  })),
}

const bigNumber: Idea = {
  occasion: 'birthday',
  samples: ['party/407.jpg', 'friends/390.jpg', 'new-year/660.jpg', 'party/351.jpg', 'summer/643.jpg', 'friends/596.jpg'],
  ...designed({ id: 'big-number-energy', name: 'Big number energy', tags: ['birthday', 'bold'], slots: 6, slides: 4 }, (g) => ({
    background: gradient(0, [0, '#FF3D7F'], [0.62, '#FFB627'], [1, '#5B2EFF']),
    slots: [
      g.square(0.06, 0.32, 0.5, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(1.46, 0.08, 0.48, 0.42, card, 3),
      g.slot(1.7, 0.58, 0.75, 0.37, card, -2),
      g.square(2.52, 0.08, 0.42, { ...HEART, ...VIVID }),
      g.slot(2.5, 0.52, 0.45, 0.3, card, 4),
      g.slot(3.2, 0.5, 0.6, 0.42, card, -3),
    ],
    decorations: [
      g.text('handwritten', 'happy birthday', 0.08, 0.04, 0.84, { fontFamily: 'Pacifico', fontSize: 96, color: '#FFF4E0', shadow: { color: 'rgba(26,11,46,0.3)', blur: 12, offsetX: 0, offsetY: 5 } }),
      g.text('headline', '2', 0.28, 0.1, 0.7, { fontSize: 1300, align: 'right', color: 'rgba(0,0,0,0)', lineHeight: 1, shadow: null, stroke: { color: '#FFF4E0', width: 10 } }),
      g.text('headline', '5', 1.0, 0.1, 0.7, { fontSize: 1300, align: 'left', color: '#FFF4E0', lineHeight: 1, shadow: { color: 'rgba(26,11,46,0.25)', blur: 30, offsetX: 0, offsetY: 12 } }),
      g.text('caption', 'another lap around the sun', 1.06, 0.585, 0.6, { fontFamily: 'Poppins', fontSize: 36, fontWeight: 700, color: '#FFF4E0', pill: { color: '#1A0B2E', padding: 18 } }),
      g.text('headline', 'MAKE A\nWISH', 3.06, 0.07, 0.88, { fontSize: 220, color: '#FFF4E0', shadow: { color: 'rgba(26,11,46,0.3)', blur: 0, offsetX: 8, offsetY: 8 } }),
      g.sticker('balloon', 2.86, 0.02, 0.3, -8),
      g.sticker('fl-1f388', 3.02, 0.36, 0.14, 12),
      g.sticker('fl-1f382', 3.62, 0.74, 0.24, 6),
      g.sticker('fl-1f389', 3.04, 0.82, 0.14, -10),
      g.sticker('labels-rosette', 1.02, 0.86, 0.16, 10),
      g.sticker('streamer', 0.62, 0.86, 0.2, -6, '#FFF4E0'),
      g.sticker('retro-y2k-star', 1.9, 0.5, 0.1, 10),
      g.sticker('retro-y2k-star', 2.92, 0.86, 0.09, -12),
      g.sticker('sparkle', 0.5, 0.26, 0.08, 0, '#FFF4E0'),
    ],
  })),
}

export const HEROES: Idea[] = [afterglow, tidepool, bigNumber]

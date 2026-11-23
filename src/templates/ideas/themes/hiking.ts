import { designed, gradient, keyline, POLAROID, sky, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)

const seg = (g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width: number) => {
  const dx = (x2 - x1) * 1080
  const dy = (y2 - y1) * 1350
  const len = Math.hypot(dx, dy)
  const h = Math.max(width * 3, 12)
  return g.shape('line', (x1 + x2) / 2 - len / 2160, (y1 + y2) / 2 - h / 2700, len / 1080, h / 1350, 'none', (Math.atan2(dy, dx) * 180) / Math.PI, { stroke: { color, width } })
}

const summitBlocks: Idea = {
  occasion: 'hiking',
  samples: ['hiking/177.jpg', 'hiking/287.jpg', 'hiking/773.jpg', 'hiking/685.jpg', 'hiking/1043.jpg', 'hiking/780.jpg', 'hiking/779.jpg'],
  ...designed({ id: 'hiking-summit-blocks', name: 'Summit blocks', tags: ['hiking', 'bold'], slots: 7, slides: 5 }, (g) => {
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', cornerRadius: 22, shadow: { color: 'rgba(2,48,71,0.3)', blur: 22, offsetY: 10 }, filter: 'vivid' as const }
    const pine = '#023047'
    return {
      background: gradient(90, [0, '#8ECAE6'], [0.55, '#FFE8B0'], [1, '#FFB703']),
      slots: [
        g.slot(0.1, 0.44, 0.5, 0.36, card, -2),
        g.slot(0.76, 0.52, 0.48, 0.3, card, 3),
        g.slot(1.28, 0.5, 0.4, 0.3, card, -3),
        g.slot(1.74, 0.1, 0.56, 0.34, card, 2),
        g.slot(2.38, 0.4, 0.36, 0.28, card, -3),
        g.slot(2.8, 0.5, 0.5, 0.3, card, 2),
        g.slot(3.64, 0.08, 0.62, 0.36, card, -2),
      ],
      underlay: [
        circle(g, 0.62, 0.3, 0.56, '#FB8500'),
        g.shape('ellipse', -0.3, 0.64, 2.2, 0.8, '#219EBC'),
        g.shape('ellipse', 1.6, 0.6, 2.2, 0.8, '#219EBC'),
        g.shape('ellipse', 3.4, 0.66, 2.0, 0.8, '#219EBC'),
        g.shape('ellipse', 0.6, 0.74, 2.0, 0.6, '#0B5470'),
        g.shape('ellipse', 2.6, 0.72, 2.2, 0.6, '#0B5470'),
        g.shape('ellipse', -0.5, 0.84, 2.4, 0.5, pine),
        g.shape('ellipse', 1.6, 0.86, 2.0, 0.5, pine),
        g.shape('ellipse', 3.3, 0.82, 2.2, 0.5, pine),
        g.shape('rect', 3.9, 0.6, 1.1, 0.4, pine),
      ],
      decorations: [
        g.text('date', 'THE VIEW\nWAS WORTH IT', 0.06, 0.04, 0.88, { fontSize: 180, color: pine, align: 'left', letterSpacing: 2, lineHeight: 0.95 }),
        g.text('caption', '14 KM · 1,120 M ELEVATION', 0.07, 0.36, 0.86, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: pine, align: 'left', letterSpacing: 4 }),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.22, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: pine, letterSpacing: 3, pill: { color: '#FFB703', padding: 14 } }),
        g.text('caption', 'KM 6: questioning\neverything', 1.06, 0.84, 0.6, { fontFamily: 'Permanent Marker', fontSize: 44, color: '#FFB703', align: 'left', lineHeight: 1.15 }),
        g.text('date', 'KM 9:\nNEVER LEAVING', 2.36, 0.08, 0.62, { fontSize: 120, color: pine, align: 'left', letterSpacing: 2, lineHeight: 0.95 }),
        g.text('caption', 'snack summit\nreached', 3.06, 0.1, 0.54, { fontFamily: 'Permanent Marker', fontSize: 60, color: pine, lineHeight: 1.1, align: 'left', shadow: { color: 'rgba(2,48,71,0.25)', blur: 0, offsetX: 3, offsetY: 3 } }),
        g.text('date', 'LEAVE ONLY\nFOOTPRINTS', 4.08, 0.65, 0.86, { fontSize: 150, color: '#FFB703', align: 'left', letterSpacing: 3, lineHeight: 0.95 }),
        g.text('caption', 'NEXT SUMMIT: PIKE RIDGE', 4.09, 0.9, 0.84, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#8ECAE6', align: 'left', letterSpacing: 4 }),
        g.sticker('fl-1f97e', 4.56, 0.2, 0.26, -8),
        g.sticker('ph-bird', 1.12, 0.12, 0.08, -6, pine),
        g.sticker('ph-bird', 1.2, 0.2, 0.06, 8, pine),
        g.sticker('ph-tree-evergreen', 2.18, 0.72, 0.12, 0, '#8ECAE6'),
        g.sticker('ph-mountains', 3.24, 0.5, 0.12, 0, pine),
        g.sticker('fl-1f332', 4.1, 0.36, 0.14, -4),
      ],
    }
  }),
}

const fieldNotes: Idea = {
  occasion: 'hiking',
  samples: ['hiking/1043.jpg', 'hiking/633.jpg', 'hiking/455.jpg', 'hiking/287.jpg', 'hiking/779.jpg'],
  ...designed({ id: 'hiking-field-notes', name: 'Field notes', tags: ['hiking', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const forest = '#344E41'
    const clay = '#BC6C25'
    const kl = { ...keyline('#FFFFFF'), shadow: { color: 'rgba(31,31,31,0.16)', blur: 14, offsetY: 5 }, filter: 'matte' as const }
    const rings = (cx: number, cy: number, n: number, base: number, step: number) =>
      Array.from({ length: n }, (_, i) => {
        const w = base + i * step
        const h = (w * 0.62 * 1080) / 1350
        return rotate(g.shape('ellipse', cx - w / 2, cy - h / 2, w, h, 'none', 0, { stroke: { color: 'rgba(163,177,138,0.6)', width: 3 } }), -6 + i * 3)
      })
    const label = (text: string, x: number, y: number, w: number, rot: number) => [
      rotate(g.shape('paper', x, y, w, 0.075, '#FBF8F1'), rot),
      rotate(g.text('caption', text, x + 0.02, y + 0.022, w - 0.04, { fontFamily: 'Space Mono', fontSize: 22, color: '#1F1F1F', align: 'left' }), rot),
    ]
    return {
      background: texture('paper', ['#F1EDE4', '#E2DACB'], 9),
      slots: [
        g.slot(0.08, 0.42, 0.62, 0.46, kl),
        g.slot(0.78, 0.5, 0.46, 0.32, kl),
        g.slot(2.14, 0.1, 0.46, 0.38, kl),
        g.slot(2.76, 0.56, 0.5, 0.34, kl),
        g.slot(3.4, 0.1, 0.5, 0.4, kl),
      ],
      underlay: [...rings(2.0, 0.55, 8, 0.3, 0.32), ...rings(0.2, 1.0, 4, 0.4, 0.34), ...rings(3.9, 0.95, 4, 0.4, 0.34)],
      decorations: [
        g.text('headline', 'Field Notes:\nEagle Ridge', 0.08, 0.06, 0.86, { fontFamily: 'DM Serif Display', fontSize: 126, uppercase: false, color: forest, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', '47.61° N, 121.33° W · 14.06.26', 0.09, 0.3, 0.84, { fontFamily: 'Space Mono', fontSize: 26, color: clay, align: 'left', letterSpacing: 1 }),
        g.text('caption', 'turn the page →', 0.68, 0.925, 0.28, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: forest, align: 'right' }),
        ...label('Observed: one very loud bird', 0.86, 0.85, 0.5, -2),
        g.text('handwritten', 'Elevation: 1,240 m.\nLegs: gone.', 1.3, 0.14, 0.62, { fontFamily: 'Caveat', fontSize: 74, fontWeight: 700, color: forest, align: 'left', lineHeight: 1.05 }),
        g.text('caption', 'NOTE 02', 1.31, 0.08, 0.3, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: clay, align: 'left', letterSpacing: 3 }),
        ...label('Specimen 03: moss, very soft', 2.14, 0.52, 0.48, 2),
        ...label('Fig. 4: the lake we didn\'t swim in', 2.7, 0.92, 0.6, -1),
        ...label('Summit, 11:42', 3.56, 0.53, 0.3, 3),
        g.text('handwritten', 'back in the city,\nmissing this.', 3.32, 0.66, 0.64, { fontFamily: 'Caveat', fontSize: 84, fontWeight: 700, color: forest, align: 'left', lineHeight: 1.05 }),
        g.text('caption', 'END OF NOTES · P. 04', 3.33, 0.88, 0.6, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: clay, align: 'left', letterSpacing: 3 }),
        g.sticker('ph-compass', 1.58, 0.58, 0.14, -10, clay),
        g.sticker('ph-binoculars', 3.08, 0.14, 0.12, 6, forest),
        g.sticker('fl-1f343', 1.9, 0.86, 0.1, 12),
        g.sticker('ph-plant', 0.84, 0.32, 0.1, 0, forest),
      ],
    }
  }),
}

const trailMix: Idea = {
  occasion: 'hiking',
  samples: ['hiking/685.jpg', 'hiking/177.jpg', 'hiking/455.jpg', 'hiking/1043.jpg', 'hiking/633.jpg', 'hiking/780.jpg', 'hiking/287.jpg', 'hiking/209.jpg', 'hiking/773.jpg', 'hiking/779.jpg'],
  ...designed({ id: 'hiking-trail-mix', name: 'Trail mix', tags: ['hiking', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const olive = '#606C38'
    const rust = '#E76F51'
    const pol = { ...POLAROID, borderColor: '#FBF6EA', filter: 'film' as const }
    const pr = { frame: 'print' as const, borderColor: '#FBF6EA', shadow: SOFT_SHADOW, filter: 'film' as const }
    return {
      background: sky('fine_grained_wood', 0.05, 0),
      slots: [
        g.slot(0.18, 0.32, 0.6, 0.5, pol, 3),
        g.slot(0.82, 0.6, 0.4, 0.3, pr, -6),
        g.slot(1.28, 0.38, 0.36, 0.3, pol, -4),
        g.slot(1.74, 0.06, 0.48, 0.32, pr, 5),
        g.slot(2.3, 0.56, 0.4, 0.32, pol, -3),
        g.slot(2.76, 0.6, 0.46, 0.3, pr, 6),
        g.slot(2.36, 0.08, 0.42, 0.34, pr, -5),
        g.slot(3.34, 0.52, 0.42, 0.34, pol, 4),
        g.slot(3.7, 0.08, 0.5, 0.34, pr, -4),
        g.slot(4.42, 0.12, 0.46, 0.4, pol, 5),
      ],
      underlay: [
        rotate(g.shape('torn-strip', 0.04, 0.07, 0.92, 0.19, olive), -3),
        rotate(g.shape('paper', 1.1, 0.74, 0.62, 0.2, '#EDE0C8'), 3),
        rotate(g.shape('torn-strip', 4.04, 0.66, 0.9, 0.2, '#DDA15E'), 3),
      ],
      decorations: [
        rotate(g.text('headline', 'out in the wild', 0.06, 0.105, 0.88, { fontFamily: 'Permanent Marker', fontSize: 110, uppercase: false, color: '#FBF6EA', shadow: null }), -3),
        g.tape(0.48, 0.33, -5),
        g.tape(1.02, 0.6, 8),
        g.sticker('labels-shield-badge', 0.04, 0.68, 0.2, -8, rust),
        g.text('caption', 'SUMMIT\nCLUB', 0.055, 0.735, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FBF6EA', lineHeight: 1.1 }),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FBF6EA', pill: { color: '#283618', padding: 12 } }),
        g.tape(1.46, 0.375, 4),
        g.tape(1.98, 0.06, -6),
        rotate(g.text('handwritten', 'snack break #4\n(of 9)', 1.14, 0.775, 0.56, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: '#283618', lineHeight: 1.0 }), 3),
        g.sticker('fl-1f36b', 1.66, 0.64, 0.1, 14),
        g.tape(2.57, 0.08, 4),
        g.sticker('labels-badge-scalloped', 2.86, 0.22, 0.26, 8, olive),
        g.text('caption', 'MUD\nCERTIFIED', 2.89, 0.275, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FBF6EA', lineHeight: 1.1 }),
        g.tape(2.99, 0.6, -6),
        g.text('handwritten', 'zero signal,\nfull heart', 3.08, 0.1, 0.56, { fontFamily: 'Caveat', fontSize: 80, fontWeight: 700, color: '#FBF6EA', align: 'left', lineHeight: 1.0, shadow: { color: 'rgba(40,54,24,0.6)', blur: 8, offsetX: 0, offsetY: 2 } }),
        g.tape(3.55, 0.52, -4),
        g.tape(3.95, 0.08, 5),
        g.tape(4.65, 0.12, -3),
        rotate(g.text('headline', 'next trail:\nWild Basin', 4.08, 0.68, 0.84, { fontFamily: 'Permanent Marker', fontSize: 84, uppercase: false, color: '#283618', lineHeight: 1.05, shadow: null }), 3),
        g.sticker('fl-26fa', 4.08, 0.42, 0.16, -6),
        g.sticker('mountain', 4.72, 0.52, 0.18, 4),
        g.sticker('fl-1f332', 2.12, 0.42, 0.12, -8),
        g.sticker('scribbles-hook-arrow', 0.82, 0.38, 0.12, 20, '#FBF6EA'),
      ],
    }
  }),
}

const trailPermit: Idea = {
  occasion: 'hiking',
  samples: ['hiking/773.jpg', 'hiking/177.jpg', 'hiking/1043.jpg', 'hiking/287.jpg', 'hiking/685.jpg', 'hiking/633.jpg'],
  ...designed({ id: 'hiking-trail-permit', name: 'Trail permit', tags: ['hiking', 'stationery'], slots: 6, slides: 4 }, (g) => {
    const green = '#24563F'
    const forest = '#1B4332'
    const paper = '#FDF6E3'
    const stamp = '#C1121F'
    const pr = { frame: 'print' as const, borderColor: paper, shadow: { color: 'rgba(0,0,0,0.35)', blur: 20, offsetY: 8 }, filter: 'warm' as const }
    const mono = (text: string, x: number, y: number, w: number, color: string, size = 24, align: 'left' | 'center' = 'left') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color, align, letterSpacing: 2, lineHeight: 1.5 })
    const perf = (x: number, y: number, w: number) => Array.from({ length: Math.floor(w / 0.03) }, (_, i) => g.shape('rect', x + i * 0.03 + 0.008, y, 0.014, 0.004, 'rgba(27,67,50,0.45)'))
    return {
      background: texture('linen', ['#2D6A4F', green], 3),
      slots: [
        g.slot(0.1, 0.65, 0.56, 0.3, pr, -2),
        g.slot(0.76, 0.62, 0.5, 0.32, pr, 3),
        g.slot(1.3, 0.08, 0.44, 0.4, pr, -3),
        g.slot(2.34, 0.48, 0.46, 0.4, pr, 2),
        g.slot(2.86, 0.54, 0.48, 0.32, pr, -3),
        g.slot(3.42, 0.08, 0.5, 0.38, pr, 3),
      ],
      underlay: [
        g.shape('rect', 0.08, 0.06, 0.84, 0.54, paper, 0, { cornerRadius: 16 }),
        ...perf(0.1, 0.455, 0.8),
        circle(g, 0.055, 0.433, 0.05, green),
        circle(g, 0.895, 0.433, 0.05, green),
        rotate(g.shape('rect', 1.8, 0.1, 0.46, 0.32, paper, 0, { cornerRadius: 14 }), 4),
        rotate(g.shape('rect', 3.38, 0.56, 0.58, 0.34, paper, 0, { cornerRadius: 16 }), -2),
      ],
      decorations: [
        mono('ADMIT ONE HIKER · NON-TRANSFERABLE', 0.1, 0.085, 0.8, stamp, 24, 'center'),
        g.text('headline', 'TRAIL\nPASS', 0.08, 0.12, 0.84, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 190, color: forest, lineHeight: 0.95, shadow: null }),
        mono('NO. 004127 · VALID SUNRISE—SUNSET', 0.1, 0.4, 0.8, forest, 22, 'center'),
        mono('HOLDER: SAM K.    PARTY OF: 3', 0.1, 0.495, 0.8, forest, 22, 'center'),
        g.text('handwritten', 'Larch Valley Loop', 0.1, 0.535, 0.8, { fontFamily: 'Lora', fontSize: 34, italic: true, color: '#9C6644' }),
        g.sticker('labels-postmark', 0.74, 0.13, 0.18, -14, stamp),
        g.text('caption', 'SWIPE →', 0.74, 0.955, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: forest, pill: { color: '#F4A261', padding: 10 } }),
        mono('PERMIT CONDITIONS:\n1. pack out every wrapper\n2. greet every dog\n3. no whining after km 10', 1.3, 0.56, 0.62, paper, 26),
        rotate(mono('RETURN STUB', 1.84, 0.13, 0.38, stamp, 22, 'center'), 4),
        rotate(g.text('headline', 'SUMMIT\n2,140 M', 1.84, 0.18, 0.38, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 92, color: forest, lineHeight: 1.0, shadow: null }), 4),
        g.text('handwritten', 'day two:\nthe ridge', 2.36, 0.1, 0.6, { fontFamily: 'Lora', fontSize: 96, italic: true, color: paper, align: 'left', lineHeight: 1.05 }),
        mono('GATE CLOSES 6PM · WE MADE IT 5:58', 2.37, 0.34, 0.6, '#F4A261', 22),
        rotate(g.text('headline', 'PASS EXPIRED.\nMEMORIES\nDIDN\'T.', 3.4, 0.6, 0.54, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 68, color: forest, lineHeight: 1.05, shadow: null }), -2),
        rotate(mono('SEE YOU NEXT SEASON', 3.4, 0.83, 0.54, '#9C6644', 22, 'center'), -2),
        g.sticker('labels-stamp-solid', 3.8, 0.47, 0.16, 14, stamp),
        g.text('caption', 'USED', 3.81, 0.518, 0.14, { fontFamily: 'Space Mono', fontSize: 34, fontWeight: 700, color: paper }),
        g.sticker('ph-tree-evergreen', 1.12, 0.48, 0.1, 0, '#F4A261'),
        g.sticker('ph-ticket', 2.06, 0.86, 0.1, -12, paper),
        g.sticker('ph-footprints', 3.08, 0.32, 0.12, 20, '#F4A261'),
      ],
    }
  }),
}

const aboveClouds: Idea = {
  occasion: 'hiking',
  samples: ['hiking/685.jpg', 'hiking/177.jpg', 'hiking/779.jpg', 'hiking/773.jpg', 'hiking/455.jpg', 'hiking/780.jpg', 'hiking/287.jpg', 'fitness/770.jpg', 'hiking/1043.jpg'],
  ...designed({ id: 'hiking-above-the-clouds', name: 'Above the clouds', tags: ['hiking', 'sky'], slots: 9, slides: 6 }, (g) => {
    const navy = '#14325C'
    const cool = { filter: 'cool' as const }
    const arch = { mask: { kind: 'arch' as const }, shadow: { color: 'rgba(20,50,92,0.35)', blur: 26, offsetY: 10 }, ...cool }
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', cornerRadius: 20, shadow: { color: 'rgba(20,50,92,0.3)', blur: 22, offsetY: 8 }, ...cool }
    const soft = { color: 'rgba(20,50,92,0.55)', blur: 18, offsetX: 0, offsetY: 4 }
    return {
      background: sky('kloofendal_48d_partly_cloudy_puresky', 0.06, 0),
      slots: [
        g.slot(0.2, 0.46, 0.54, 0.48, arch),
        g.slot(0.82, 0.58, 0.42, 0.32, card, 3),
        g.slot(1.34, 0.06, 0.4, 0.42, arch),
        g.slot(1.82, 0.1, 0.46, 0.32, card, 2),
        g.slot(2.36, 0.5, 0.4, 0.42, arch),
        g.slot(2.84, 0.58, 0.48, 0.3, card, -3),
        g.slot(3.4, 0.08, 0.4, 0.42, arch),
        g.slot(3.86, 0.1, 0.44, 0.3, card, 3),
        g.slot(4.7, 0.56, 0.56, 0.34, card, -2),
      ],
      decorations: [
        g.text('headline', 'ABOVE THE\nCLOUDS', 0.06, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 140, color: '#FFFFFF', lineHeight: 1.0, shadow: soft }),
        g.text('caption', 'SUMMIT · 2,962 M · 06:40', 0.2, 0.31, 0.6, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#FFFFFF', letterSpacing: 3, pill: { color: navy, padding: 14 } }),
        g.sticker('fl-2601-fe0f', 0.84, 0.82, 0.28, 0),
        g.text('caption', 'SWIPE →', 0.04, 0.94, 0.2, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: navy, letterSpacing: 3, pill: { color: '#FFFFFF', padding: 10 } }),
        g.text('handwritten', 'we climbed\ninto the sky', 1.3, 0.56, 0.62, { fontFamily: 'Dancing Script', fontSize: 80, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        g.text('headline', 'worth every\n4am alarm', 2.34, 0.1, 0.64, { fontFamily: 'Abril Fatface', fontSize: 84, uppercase: false, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.sticker('fl-1f324-fe0f', 1.86, 0.5, 0.16, -6),
        g.text('handwritten', 'silence, but\nmake it scenic', 3.38, 0.6, 0.62, { fontFamily: 'Dancing Script', fontSize: 74, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        g.text('headline', '2,962 M', 4.36, 0.12, 0.6, { fontFamily: 'Abril Fatface', fontSize: 140, color: '#FFFFFF', align: 'left', shadow: soft }),
        g.text('caption', 'HIGHER THAN OUR PROBLEMS', 4.37, 0.255, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#FFFFFF', align: 'left', letterSpacing: 3, pill: { color: navy, padding: 12 } }),
        g.text('headline', 'COME BACK\nDOWN\nSLOWLY', 5.08, 0.1, 0.86, { fontFamily: 'Abril Fatface', fontSize: 150, color: '#FFFFFF', lineHeight: 1.0, shadow: soft }),
        g.text('handwritten', 'same peak, next sunrise', 5.3, 0.88, 0.66, { fontFamily: 'Dancing Script', fontSize: 58, fontWeight: 700, color: '#FFFFFF', shadow: soft }),
        g.sticker('fl-1f3d4-fe0f', 5.56, 0.6, 0.22, 0),
        g.sticker('fl-2601-fe0f', 4.08, 0.84, 0.22, 0),
        g.sticker('fl-2601-fe0f', 2.9, 0.04, 0.2, 0),
        g.sticker('ph-bird', 3.06, 0.4, 0.07, -8, navy),
      ],
    }
  }),
}

const mountainTime: Idea = {
  occasion: 'hiking',
  samples: ['hiking/177.jpg', 'hiking/1043.jpg', 'hiking/633.jpg', 'hiking/287.jpg', 'hiking/780.jpg', 'hiking/685.jpg', 'hiking/773.jpg', 'fitness/173.jpg'],
  ...designed({ id: 'hiking-mountain-time', name: 'Mountain time', tags: ['hiking', 'retro'], slots: 8, slides: 5 }, (g) => {
    const cream = '#F6E7CB'
    const mustard = '#E9B44C'
    const orange = '#E07A1F'
    const vint = { filter: 'vintage' as const }
    const pr = { frame: 'print' as const, borderColor: cream, shadow: { color: 'rgba(0,0,0,0.35)', blur: 20, offsetY: 8 }, ...vint }
    const arch = { mask: { kind: 'arch' as const }, shadow: { color: 'rgba(0,0,0,0.35)', blur: 22, offsetY: 8 }, ...vint }
    const arc = (cx: number, w: number, c: string) => {
      const h = (w * 0.62 * 1080) / 1350
      return g.shape('ellipse', cx - w / 2, 1.06 - h / 2, w, h, c)
    }
    return {
      background: gradient(90, [0, '#3B2418'], [1, '#6B3A1E']),
      slots: [
        g.slot(0.12, 0.46, 0.5, 0.46, arch),
        g.slot(0.74, 0.6, 0.44, 0.3, pr, 3),
        g.slot(1.28, 0.44, 0.4, 0.32, pr, -3),
        g.slot(1.76, 0.66, 0.5, 0.28, pr, 2),
        g.slot(2.42, 0.34, 0.4, 0.34, pr, 3),
        g.slot(2.84, 0.62, 0.48, 0.3, pr, -3),
        g.slot(3.66, 0.08, 0.62, 0.36, pr, -2),
        g.slot(4.46, 0.1, 0.42, 0.4, arch),
      ],
      underlay: [
        arc(2.0, 3.0, orange),
        arc(2.0, 2.56, mustard),
        arc(2.0, 2.12, cream),
        arc(2.0, 1.68, '#8A9A5B'),
        arc(2.0, 1.24, '#4A2C1C'),
        arc(4.7, 1.0, orange),
        arc(4.7, 0.76, mustard),
        arc(4.7, 0.52, '#4A2C1C'),
      ],
      decorations: [
        g.text('handwritten', 'mountain\ntime', 0.06, 0.03, 0.88, { fontFamily: 'Pacifico', fontSize: 160, color: cream, lineHeight: 1.05, shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'ELEV. 3,100 M · OUT OF OFFICE', 0.06, 0.39, 0.88, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: mustard, letterSpacing: 5 }),
        g.text('caption', 'SWIPE →', 0.74, 0.925, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#3B2418', letterSpacing: 3, pill: { color: mustard, padding: 12 } }),
        g.text('handwritten', 'slow down,\nlook up', 1.08, 0.06, 0.62, { fontFamily: 'Pacifico', fontSize: 74, color: mustard, align: 'left', lineHeight: 1.25 }),
        g.sticker('retro-sunset', 1.84, 0.26, 0.3, 0),
        g.text('caption', 'NO WI-FI · ALL VIBES', 2.36, 0.08, 0.6, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#3B2418', letterSpacing: 4, pill: { color: cream, padding: 14 } }),
        g.text('handwritten', 'far out,\nman', 3.08, 0.1, 0.54, { fontFamily: 'Pacifico', fontSize: 96, color: cream, align: 'left', lineHeight: 1.15, shadow: { color: orange, blur: 0, offsetX: 4, offsetY: 4 } }),
        g.text('caption', 'TRAIL MIX FOR BREAKFAST', 3.36, 0.56, 0.56, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: mustard, letterSpacing: 4, align: 'left' }),
        g.text('handwritten', 'see you\nup there', 4.06, 0.5, 0.88, { fontFamily: 'Pacifico', fontSize: 110, color: cream, lineHeight: 1.1, shadow: { color: orange, blur: 0, offsetX: 5, offsetY: 5 } }),
        g.sticker('retro-flower-outline', 3.2, 0.7, 0.14, 12, mustard),
        g.sticker('fl-1f344', 0.66, 0.44, 0.1, -10),
        g.sticker('retro-sunburst', 3.38, 0.36, 0.14, 0, orange),
        g.sticker('ph-tent', 4.1, 0.34, 0.14, -6, mustard),
        g.sticker('retro-daisy', 4.84, 0.48, 0.1, 10),
      ],
    }
  }),
}

const campAfterDark: Idea = {
  occasion: 'hiking',
  samples: ['hiking/633.jpg', 'hiking/209.jpg', 'hiking/685.jpg', 'hiking/177.jpg', 'hiking/780.jpg', 'hiking/1043.jpg', 'hiking/773.jpg'],
  ...designed({ id: 'hiking-camp-after-dark', name: 'Camp after dark', tags: ['hiking', 'neon'], slots: 7, slides: 4 }, (g) => {
    const mint = '#7CFFCB'
    const fire = '#FF8A3D'
    const moon = '#FFE66D'
    const glow = (c: string) => ({ color: c, blur: 26, offsetX: 0, offsetY: 0 })
    const neon = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 28, offsetY: 0 }, filter: 'fade' as const })
    const tube = (c: string) => ({ fontFamily: 'Montserrat', fontWeight: 700 as const, color: 'rgba(0,0,0,0)', stroke: { color: c, width: 5 }, shadow: glow(c), lineHeight: 1.05 })
    const pts: [number, number][] = []
    for (let k = 0; k < 4; k++) for (let i = 0; i < 6; i++) pts.push([k + i / 6, 0.05 + 0.09 * Math.sin((Math.PI * i) / 6)])
    pts.push([4, 0.05])
    const wire = pts.slice(1).map(([x, y], i) => seg(g, pts[i][0], pts[i][1], x, y, 'rgba(255,255,255,0.45)', 3))
    const bulbs = pts.slice(1, -1).map(([x, y], i) => circle(g, x - 0.012, y + 0.006, 0.024, [moon, fire, mint][i % 3]))
    const stars = [[0.5, 0.18], [1.12, 0.3], [1.5, 0.16], [2.2, 0.36], [2.9, 0.22], [3.3, 0.18], [3.9, 0.4], [0.9, 0.44]].map(([x, y], i) => g.sticker('twinkle', x, y, 0.03 + (i % 3) * 0.012, 0, '#FFFFFF'))
    return {
      background: gradient(90, [0, '#060A24'], [0.7, '#1B1446'], [1, '#3A1D4A']),
      slots: [
        g.slot(0.14, 0.52, 0.56, 0.4, neon(fire), -2),
        g.slot(0.8, 0.56, 0.42, 0.3, neon(mint), 3),
        g.slot(1.32, 0.5, 0.4, 0.36, neon(moon), -3),
        g.slot(1.78, 0.22, 0.5, 0.32, neon(fire), 2),
        g.slot(2.36, 0.6, 0.44, 0.32, neon(mint), -2),
        g.slot(2.86, 0.56, 0.46, 0.32, neon(fire), 3),
        g.slot(3.5, 0.22, 0.42, 0.34, neon(mint), -3),
      ],
      underlay: [...wire, ...stars],
      decorations: [
        ...bulbs,
        g.text('headline', 'CAMP\nAFTER DARK', 0.06, 0.18, 0.88, { fontSize: 128, ...tube(mint) }),
        g.text('caption', 'SITE 14 · LOST PINES · 22:47', 0.08, 0.43, 0.7, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: moon, align: 'left', letterSpacing: 3 }),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#060A24', pill: { color: mint, padding: 12 } }),
        g.text('handwritten', "s'mores\nsupervisor", 1.08, 0.2, 0.62, { fontFamily: 'Caveat', fontSize: 92, fontWeight: 700, color: moon, align: 'left', lineHeight: 0.95, shadow: glow(fire) }),
        g.text('headline', 'STARS:\nTOO MANY\nTO COUNT', 2.36, 0.2, 0.6, { fontSize: 76, align: 'left', ...tube(fire) }),
        g.text('headline', 'LIGHTS OUT,\nHEARTS FULL', 3.36, 0.62, 0.6, { fontSize: 74, align: 'left', ...tube(mint) }),
        g.text('handwritten', 'see you by the fire', 3.36, 0.84, 0.6, { fontFamily: 'Caveat', fontSize: 64, align: 'left', fontWeight: 700, color: moon, shadow: glow(fire) }),
        g.sticker('ph-campfire', 0.8, 0.4, 0.12, 0, fire),
        g.sticker('ph-moon-stars', 2.04, 0.62, 0.14, -8, moon),
        g.sticker('ph-tent', 3.06, 0.24, 0.16, 0, mint),
        g.sticker('fl-1f525', 1.18, 0.88, 0.08, 6),
      ],
    }
  }),
}

const ridgeLine: Idea = {
  occasion: 'hiking',
  samples: ['hiking/779.jpg', 'hiking/455.jpg', 'hiking/177.jpg', 'hiking/685.jpg', 'hiking/1043.jpg'],
  ...designed({ id: 'hiking-ridge-line', name: 'Ridge line', tags: ['hiking', 'mono'], slots: 5, slides: 3 }, (g) => {
    const ink = '#121212'
    const blaze = '#FF5F1F'
    const bw = { frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: { color: 'rgba(0,0,0,0.2)', blur: 16, offsetY: 6 }, filter: 'bw' as const }
    const ridge: [number, number][] = [[0, 0.56], [0.25, 0.5], [0.42, 0.53], [0.7, 0.45], [0.9, 0.49], [1.2, 0.37], [1.38, 0.41], [1.6, 0.22], [1.82, 0.34], [2.0, 0.3], [2.3, 0.43], [2.5, 0.39], [2.75, 0.5], [3, 0.47]]
    return {
      background: texture('plaster', ['#F2F0EB', '#E2DED6'], 7),
      slots: [
        g.slot(0.08, 0.6, 0.56, 0.34, bw),
        g.slot(0.74, 0.62, 0.5, 0.3, bw),
        g.slot(1.32, 0.52, 0.4, 0.4, bw),
        g.slot(1.8, 0.56, 0.48, 0.34, bw),
        g.slot(2.42, 0.06, 0.5, 0.28, bw),
      ],
      underlay: ridge.slice(1).map(([x, y], i) => seg(g, ridge[i][0], ridge[i][1], x, y, ink, 6)),
      decorations: [
        circle(g, 1.584, 0.207, 0.032, blaze),
        g.text('headline', 'RIDGE\nLINE', 0.06, 0.03, 0.88, { fontSize: 220, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'TRAIL 07 · 18.2 KM · 1,480 M ↑', 0.07, 0.36, 0.86, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: blaze, align: 'left', letterSpacing: 2 }),
        g.text('caption', 'SWIPE →', 0.76, 0.935, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: blaze, padding: 12 } }),
        g.text('headline', 'THE\nHARD\nPART', 1.08, 0.04, 0.4, { fontSize: 84, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'SUMMIT · 2,140 M', 1.66, 0.165, 0.36, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', align: 'left', pill: { color: ink, padding: 10 } }),
        g.text('caption', 'you were here ↓', 1.5, 0.1, 0.36, { fontFamily: 'Space Mono', fontSize: 22, color: blaze, align: 'left' }),
        g.shape('rect', 0.64, 0.6, 0.012, 0.06, blaze),
        g.shape('rect', 1.72, 0.52, 0.012, 0.06, blaze),
        g.text('headline', 'WORTH\nEVERY\nSTEP', 2.34, 0.5, 0.6, { fontSize: 140, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.shape('rect', 2.35, 0.905, 0.2, 0.012, blaze),
        g.text('caption', 'NEXT RIDGE: TBD', 2.35, 0.93, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: blaze, align: 'left', letterSpacing: 2 }),
        g.sticker('ph-mountains', 2.06, 0.08, 0.1, 0, ink),
        g.sticker('ph-boot', 2.76, 0.86, 0.1, -10, ink),
      ],
    }
  }),
}

const wilderIssue: Idea = {
  occasion: 'hiking',
  samples: ['hiking/773.jpg', 'hiking/1043.jpg', 'hiking/455.jpg', 'hiking/685.jpg', 'hiking/633.jpg', 'hiking/287.jpg', 'hiking/177.jpg', 'hiking/209.jpg', 'hiking/780.jpg', 'hiking/779.jpg', 'fitness/770.jpg', 'road-trip/563.jpg'],
  ...designed({ id: 'hiking-wilder-issue', name: 'Wilder issue', tags: ['hiking', 'magazine'], slots: 12, slides: 7 }, (g) => {
    const plum = '#3D2C4E'
    const cream = '#FBF3EA'
    const sage = '#9DB59A'
    const ph = { frame: 'none' as const, shadow: { color: 'rgba(61,44,78,0.22)', blur: 20, offsetY: 8 }, filter: 'film' as const }
    const soft = { color: 'rgba(0,0,0,0.5)', blur: 14, offsetX: 0, offsetY: 3 }
    const label = (t: string, x: number, y: number, w: number, color = plum) => g.text('caption', t, x, y, w, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color, align: 'left', letterSpacing: 3 })
    return {
      background: gradient(0, [0, '#DDE8D5'], [0.5, '#F7E1D3'], [1, '#E2DDF2']),
      slots: [
        g.slot(0.08, 0.25, 0.8, 0.62, ph),
        g.slot(1.5, 0.08, 0.42, 0.48, ph),
        g.slot(1.58, 0.64, 0.3, 0.26, ph),
        g.slot(1.96, 0.06, 0.9, 0.56, ph),
        g.slot(2.94, 0.52, 0.36, 0.34, ph),
        g.slot(3.36, 0.06, 0.52, 0.4, ph),
        g.slot(4.06, 0.08, 0.48, 0.4, ph),
        g.slot(4.6, 0.12, 0.32, 0.26, ph),
        g.slot(4.06, 0.54, 0.36, 0.36, ph),
        g.slot(4.48, 0.46, 0.4, 0.3, ph),
        g.slot(4.96, 0.58, 0.5, 0.34, ph),
        g.slot(5.5, 0.62, 0.36, 0.28, ph),
      ],
      underlay: [g.shape('rect', 0.92, 0, 0.5, 1, plum), g.shape('rect', 3.96, 0, 0.66, 1, sage), g.shape('rect', 5.7, 0, 1.3, 1, plum)],
      decorations: [
        g.text('headline', 'WILDER', 0.06, 0.015, 0.84, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 170, color: plum, lineHeight: 1.0, shadow: null }),
        label('VOL. 3 · AUTUMN · THE OUTDOORS ISSUE', 0.08, 0.165, 0.84),
        g.text('caption', 'The issue\nabout getting\nlost', 0.12, 0.56, 0.6, { fontFamily: 'Playfair Display', fontSize: 78, fontWeight: 700, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('caption', 'PLUS: 9 snacks, ranked', 0.12, 0.8, 0.5, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: plum, align: 'left', pill: { color: '#F2B8A0', padding: 12 } }),
        g.text('caption', 'TURN →', 0.08, 0.92, 0.16, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 3, pill: { color: plum, padding: 12 } }),
        g.text('headline', 'Contents', 0.96, 0.08, 0.44, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 64, uppercase: false, color: cream, align: 'left', shadow: null }),
        g.text('caption', '12\nSunrise, regrettably\n\n18\nThe snack index\n\n26\nLost (briefly)', 0.97, 0.2, 0.42, { fontFamily: 'Playfair Display', fontSize: 34, italic: true, color: cream, align: 'left', lineHeight: 1.3 }),
        g.text('headline', 'Lost\n(briefly)', 2.06, 0.66, 0.8, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, fontSize: 120, uppercase: false, color: plum, align: 'left', lineHeight: 1.0, shadow: null }),
        label('WORDS & PHOTOS · ALEX + JO', 2.07, 0.93, 0.7),
        g.text('caption', '“We took the\nscenic route.\nBy accident.”', 3.36, 0.54, 0.58, { fontFamily: 'Playfair Display', fontSize: 62, italic: true, color: plum, align: 'left', lineHeight: 1.1 }),
        label('PHOTO ESSAY · 4 HOURS, 0 BARS', 4.06, 0.93, 0.86, cream),
        g.text('headline', 'The snack\nindex', 5.08, 0.06, 0.6, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 96, uppercase: false, color: plum, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'trail mix ........ 10/10\ngummy bears ...... 9/10\nsoggy sandwich ... 11/10', 5.09, 0.28, 0.6, { fontFamily: 'Space Mono', fontSize: 24, color: plum, align: 'left', lineHeight: 1.6 }),
        label('NEXT ISSUE', 6.08, 0.1, 0.6, '#F2B8A0'),
        g.text('headline', 'The\nCoast', 6.06, 0.15, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 200, uppercase: false, color: cream, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'out of the woods,\ninto the waves', 6.08, 0.5, 0.86, { fontFamily: 'Playfair Display', fontSize: 58, italic: true, color: '#F2B8A0', align: 'left', lineHeight: 1.15 }),
        label('SWIPE BACK FOR A REREAD ←', 6.08, 0.92, 0.86, cream),
        g.sticker('ph-compass-rose', 6.66, 0.7, 0.18, 12, '#F2B8A0'),
        g.sticker('fl-1f342', 2.84, 0.3, 0.12, -14),
        g.sticker('ph-leaf', 0.78, 0.92, 0.07, 20, plum),
      ],
    }
  }),
}

export const IDEAS: Idea[] = [summitBlocks, fieldNotes, trailMix, trailPermit, aboveClouds, mountainTime, campAfterDark, ridgeLine, wilderIssue]

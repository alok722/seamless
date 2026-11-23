import { designed, gradient, keyline, POLAROID, sky, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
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

const summitBlocks = idea(
  'hiking',
  ['hiking/177.jpg', 'hiking/773.jpg', 'hiking/685.jpg', 'hiking/780.jpg', 'hiking/287.jpg', 'hiking/1043.jpg'],
  designed({ id: 'hiking-summit-blocks', name: 'Summit blocks', tags: ['hiking', 'bold'], slots: 6, slides: 5 }, (g) => {
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', cornerRadius: 22, shadow: { color: 'rgba(2,48,71,0.3)', blur: 22, offsetY: 10 }, filter: 'vivid' as const }
    const pine = '#023047'
    const amber = '#FFB703'
    return {
      background: gradient(90, [0, '#8ECAE6'], [0.55, '#FFE8B0'], [1, amber]),
      slots: [
        g.slot(0.07, 0.32, 0.98, 0.64, card, -2),
        g.slot(1.12, 0.3, 0.66, 0.62, card, 3),
        g.slot(1.86, 0.05, 0.78, 0.48, card, -2),
        g.slot(2.72, 0.42, 0.78, 0.52, card, 2),
        g.slot(3.56, 0.05, 0.84, 0.52, card, -2),
        g.slot(4.46, 0.08, 0.48, 0.48, card, 4),
      ],
      underlay: [
        circle(g, 0.66, 0.14, 0.5, '#FB8500'),
        g.shape('ellipse', -0.3, 0.64, 2.2, 0.8, '#219EBC'),
        g.shape('ellipse', 1.6, 0.6, 2.2, 0.8, '#219EBC'),
        g.shape('ellipse', 3.4, 0.66, 2.0, 0.8, '#219EBC'),
        g.shape('ellipse', 0.6, 0.74, 2.0, 0.6, '#0B5470'),
        g.shape('ellipse', 2.6, 0.72, 2.2, 0.6, '#0B5470'),
        g.shape('ellipse', -0.5, 0.84, 2.4, 0.5, pine),
        g.shape('ellipse', 1.6, 0.86, 2.0, 0.5, pine),
        g.shape('ellipse', 3.3, 0.82, 2.2, 0.5, pine),
        g.shape('rect', 3.9, 0.62, 1.1, 0.38, pine),
      ],
      decorations: [
        g.text('date', 'THE VIEW\nWAS WORTH IT', 0.06, 0.04, 0.88, { fontSize: 180, color: pine, align: 'left', letterSpacing: 2, lineHeight: 0.95 }),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: pine, letterSpacing: 3, pill: { color: amber, padding: 14 } }),
        g.text('caption', 'KM 6: questioning\neverything', 1.12, 0.07, 0.7, { fontFamily: 'Permanent Marker', fontSize: 58, color: pine, align: 'left', lineHeight: 1.15 }),
        g.text('date', 'KM 9:\nNEVER LEAVING', 2.06, 0.6, 0.6, { fontSize: 104, color: '#FFF4D6', align: 'left', letterSpacing: 2, lineHeight: 0.95, shadow: { color: pine, blur: 0, offsetX: 4, offsetY: 4 } }),
        g.text('caption', 'snack summit\nreached', 3.04, 0.08, 0.5, { fontFamily: 'Permanent Marker', fontSize: 56, color: pine, lineHeight: 1.1, align: 'left', shadow: { color: 'rgba(2,48,71,0.25)', blur: 0, offsetX: 3, offsetY: 3 } }),
        g.text('date', 'LEAVE ONLY\nFOOTPRINTS', 4.1, 0.67, 0.6, { fontSize: 150, color: amber, align: 'left', letterSpacing: 3, lineHeight: 0.95 }),
        g.sticker('fl-1f97e', 4.7, 0.72, 0.22, -8),
        g.sticker('ph-bird', 1.44, 0.2, 0.08, -6, pine),
        g.sticker('ph-mountains', 3.1, 0.25, 0.13, 0, pine),
        g.sticker('ph-tree-evergreen', 1.9, 0.82, 0.12, 0, '#8ECAE6'),
        g.sticker('fl-1f332', 0.96, 0.8, 0.14, -4),
      ],
    }
  }),
)

const fieldNotes = idea(
  'hiking',
  ['hiking/1043.jpg', 'hiking/455.jpg', 'hiking/287.jpg', 'hiking/773.jpg', 'hiking/633.jpg'],
  designed({ id: 'hiking-field-notes', name: 'Field notes', tags: ['hiking', 'minimal'], slots: 5, slides: 4 }, (g) => {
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
        g.slot(0.07, 0.29, 0.98, 0.62, kl),
        g.slot(1.16, 0.3, 0.64, 0.58, kl),
        g.slot(1.88, 0.06, 0.7, 0.5, kl),
        g.slot(2.62, 0.42, 0.76, 0.52, kl),
        g.slot(3.42, 0.06, 0.54, 0.52, kl),
      ],
      underlay: [...rings(2.0, 0.55, 8, 0.3, 0.32), ...rings(0.2, 1.0, 4, 0.4, 0.34), ...rings(3.9, 0.95, 4, 0.4, 0.34)],
      decorations: [
        g.text('headline', 'Field Notes:\nEagle Ridge', 0.08, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 126, uppercase: false, color: forest, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'turn the page →', 0.68, 0.935, 0.28, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: forest, align: 'right' }),
        g.text('handwritten', 'Elevation: 1,240 m.\nLegs: gone.', 1.14, 0.07, 0.66, { fontFamily: 'Caveat', fontSize: 74, fontWeight: 700, color: forest, align: 'left', lineHeight: 1.05 }),
        ...label('Observed: one very loud bird', 1.3, 0.85, 0.5, -2),
        ...label("Fig. 4: the lake we didn't swim in", 2.7, 0.9, 0.6, -1),
        g.text('handwritten', 'back in the city,\nmissing this.', 3.42, 0.66, 0.56, { fontFamily: 'Caveat', fontSize: 80, fontWeight: 700, color: forest, align: 'left', lineHeight: 1.05 }),
        g.sticker('ph-compass', 2.08, 0.66, 0.14, -10, clay),
        g.sticker('ph-binoculars', 3.08, 0.14, 0.12, 6, forest),
        g.sticker('fl-1f343', 3.86, 0.52, 0.1, 12),
        g.sticker('ph-plant', 0.84, 0.18, 0.1, 0, forest),
      ],
    }
  }),
)

const trailMix = idea(
  'hiking',
  ['hiking/633.jpg', 'hiking/685.jpg', 'hiking/780.jpg', 'hiking/177.jpg', 'hiking/209.jpg', 'hiking/455.jpg', 'hiking/1043.jpg'],
  designed({ id: 'hiking-trail-mix', name: 'Trail mix', tags: ['hiking', 'scrapbook'], slots: 7, slides: 5 }, (g) => {
    const olive = '#606C38'
    const pol = { ...POLAROID, borderColor: '#FBF6EA', filter: 'film' as const }
    const pr = { frame: 'print' as const, borderColor: '#FBF6EA', shadow: SOFT_SHADOW, filter: 'film' as const }
    return {
      background: sky('fine_grained_wood', 0.05, 0),
      slots: [
        g.slot(0.08, 0.3, 0.98, 0.64, pol, 3),
        g.slot(1.16, 0.05, 0.66, 0.48, pr, 5),
        g.slot(1.62, 0.52, 0.76, 0.44, pol, -3),
        g.slot(2.44, 0.05, 0.76, 0.5, pr, -5),
        g.slot(2.5, 0.6, 0.7, 0.36, pol, 4),
        g.slot(3.5, 0.5, 0.76, 0.46, pr, 6),
        g.slot(4.3, 0.05, 0.64, 0.54, pol, 5),
      ],
      underlay: [
        rotate(g.shape('torn-strip', 0.04, 0.07, 0.92, 0.19, olive), -3),
        rotate(g.shape('paper', 1.08, 0.58, 0.52, 0.2, '#EDE0C8'), 3),
        rotate(g.shape('torn-strip', 4.34, 0.66, 0.62, 0.22, '#DDA15E'), 3),
      ],
      decorations: [
        rotate(g.text('headline', 'out in the wild', 0.06, 0.105, 0.88, { fontFamily: 'Permanent Marker', fontSize: 110, uppercase: false, color: '#FBF6EA', shadow: null }), -3),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FBF6EA', pill: { color: '#283618', padding: 12 } }),
        g.tape(0.57, 0.31, -5),
        g.tape(1.49, 0.05, -6),
        g.tape(2.0, 0.52, 4),
        g.tape(2.82, 0.05, 5),
        g.tape(2.85, 0.6, -4),
        g.tape(3.88, 0.5, -6),
        g.tape(4.62, 0.05, -3),
        rotate(g.text('handwritten', 'snack break #4\n(of 9)', 1.1, 0.615, 0.48, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: '#283618', lineHeight: 1.0 }), 3),
        g.sticker('fl-1f36b', 1.36, 0.8, 0.1, 14),
        g.sticker('labels-badge-scalloped', 2.06, 0.1, 0.26, 8, olive),
        g.text('caption', 'MUD\nCERTIFIED', 2.09, 0.155, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FBF6EA', lineHeight: 1.1 }),
        g.text('handwritten', 'zero signal,\nfull heart', 3.28, 0.08, 0.56, { fontFamily: 'Caveat', fontSize: 84, fontWeight: 700, color: '#FBF6EA', align: 'left', lineHeight: 1.0, shadow: { color: 'rgba(40,54,24,0.6)', blur: 8, offsetX: 0, offsetY: 2 } }),
        rotate(g.text('headline', 'next trail:\nWild Basin', 4.38, 0.69, 0.56, { fontFamily: 'Permanent Marker', fontSize: 72, uppercase: false, color: '#283618', lineHeight: 1.05, shadow: null }), 3),
        g.sticker('fl-26fa', 3.22, 0.36, 0.14, -6),
        g.sticker('mountain', 4.12, 0.1, 0.16, 4),
      ],
    }
  }),
)

const trailPermit = idea(
  'hiking',
  ['hiking/773.jpg', 'hiking/633.jpg', 'hiking/177.jpg', 'hiking/287.jpg', 'hiking/1043.jpg'],
  designed({ id: 'hiking-trail-permit', name: 'Trail permit', tags: ['hiking', 'stationery'], slots: 5, slides: 4 }, (g) => {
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
        g.slot(0.07, 0.38, 0.98, 0.58, pr, -2),
        g.slot(1.14, 0.3, 0.62, 0.62, pr, 3),
        g.slot(1.82, 0.05, 0.74, 0.5, pr, -3),
        g.slot(2.66, 0.44, 0.74, 0.5, pr, 2),
        g.slot(3.44, 0.05, 0.52, 0.54, pr, 3),
      ],
      underlay: [
        g.shape('rect', 0.06, 0.04, 0.88, 0.3, paper, 0, { cornerRadius: 16 }),
        ...perf(0.08, 0.2, 0.84),
        circle(g, 0.035, 0.18, 0.05, green),
        circle(g, 0.915, 0.18, 0.05, green),
        rotate(g.shape('rect', 3.42, 0.62, 0.54, 0.32, paper, 0, { cornerRadius: 16 }), -2),
      ],
      decorations: [
        g.text('headline', 'TRAIL PASS', 0.08, 0.06, 0.84, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 160, color: forest, lineHeight: 0.95, shadow: null }),
        mono('NO. 004127 · LARCH VALLEY LOOP\nGATE CLOSES 6PM · WE MADE IT 5:58', 0.08, 0.22, 0.84, stamp, 22, 'center'),
        g.sticker('labels-postmark', 0.76, 0.25, 0.18, -14, stamp),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: forest, pill: { color: '#F4A261', padding: 10 } }),
        mono('PERMIT CONDITIONS:\n1. pack out every wrapper\n2. greet every dog\n3. no whining after km 10', 1.12, 0.06, 0.7, paper, 28),
        g.text('handwritten', 'day two:\nthe ridge', 2.06, 0.62, 0.56, { fontFamily: 'Lora', fontSize: 96, italic: true, color: paper, align: 'left', lineHeight: 1.05 }),
        rotate(g.text('headline', "PASS EXPIRED.\nMEMORIES\nDIDN'T.", 3.42, 0.66, 0.54, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 68, color: forest, lineHeight: 1.05, shadow: null }), -2),
        g.sticker('labels-stamp-solid', 3.82, 0.52, 0.14, 14, stamp),
        g.sticker('ph-tree-evergreen', 2.1, 0.86, 0.1, 0, '#F4A261'),
        g.sticker('ph-ticket', 1.04, 0.2, 0.1, -12, paper),
        g.sticker('ph-footprints', 3.1, 0.1, 0.12, 20, '#F4A261'),
      ],
    }
  }),
)

const aboveClouds = idea(
  'hiking',
  ['hiking/455.jpg', 'hiking/287.jpg', 'hiking/685.jpg', 'hiking/177.jpg', 'hiking/780.jpg', 'hiking/773.jpg', 'hiking/1043.jpg', 'hiking/779.jpg'],
  designed({ id: 'hiking-above-the-clouds', name: 'Above the clouds', tags: ['hiking', 'sky'], slots: 8, slides: 6 }, (g) => {
    const navy = '#14325C'
    const cool = { filter: 'cool' as const }
    const arch = { mask: { kind: 'arch' as const }, shadow: { color: 'rgba(20,50,92,0.35)', blur: 26, offsetY: 10 }, ...cool }
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', cornerRadius: 20, shadow: { color: 'rgba(20,50,92,0.3)', blur: 22, offsetY: 8 }, ...cool }
    const soft = { color: 'rgba(20,50,92,0.55)', blur: 18, offsetX: 0, offsetY: 4 }
    return {
      background: sky('kloofendal_48d_partly_cloudy_puresky', 0.06, 0),
      slots: [
        g.slot(0.08, 0.29, 0.82, 0.68, arch),
        g.slot(0.92, 0.06, 0.72, 0.5, card, 3),
        g.slot(1.62, 0.4, 0.7, 0.56, arch),
        g.slot(2.4, 0.06, 0.84, 0.52, card, 2),
        g.slot(3.28, 0.42, 0.64, 0.54, arch),
        g.slot(3.9, 0.06, 0.78, 0.5, card, 3),
        g.slot(4.66, 0.5, 0.86, 0.46, card, -2),
        g.slot(5.58, 0.3, 0.38, 0.64, arch),
      ],
      decorations: [
        g.text('headline', 'ABOVE THE\nCLOUDS', 0.06, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 140, color: '#FFFFFF', lineHeight: 1.0, shadow: soft }),
        g.sticker('fl-2601-fe0f', 0.82, 0.66, 0.26, 0),
        g.text('caption', 'SWIPE →', 0.72, 0.92, 0.2, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: navy, letterSpacing: 3, pill: { color: '#FFFFFF', padding: 10 } }),
        g.text('headline', 'worth every\n4am alarm', 1.06, 0.6, 0.54, { fontFamily: 'Abril Fatface', fontSize: 80, uppercase: false, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.text('handwritten', 'silence, but\nmake it scenic', 2.36, 0.64, 0.6, { fontFamily: 'Dancing Script', fontSize: 74, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        g.text('headline', 'HIGHER THAN\nOUR PROBLEMS', 3.3, 0.08, 0.52, { fontFamily: 'Abril Fatface', fontSize: 58, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: null, pill: { color: navy, padding: 20 } }),
        g.text('headline', 'COME BACK\nDOWN SLOWLY', 5.06, 0.06, 0.88, { fontFamily: 'Abril Fatface', fontSize: 120, color: '#FFFFFF', lineHeight: 1.0, shadow: soft }),
        g.sticker('fl-1f3d4-fe0f', 5.2, 0.3, 0.2, 0),
        g.sticker('fl-2601-fe0f', 4.1, 0.74, 0.22, 0),
        g.sticker('fl-1f324-fe0f', 1.5, 0.3, 0.14, -6),
        g.sticker('ph-bird', 3.12, 0.3, 0.07, -8, navy),
      ],
    }
  }),
)

const mountainTime = idea(
  'hiking',
  ['hiking/780.jpg', 'hiking/685.jpg', 'hiking/773.jpg', 'hiking/633.jpg', 'fitness/173.jpg', 'hiking/177.jpg', 'hiking/1043.jpg'],
  designed({ id: 'hiking-mountain-time', name: 'Mountain time', tags: ['hiking', 'retro'], slots: 7, slides: 5 }, (g) => {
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
        g.slot(0.06, 0.34, 0.88, 0.62, arch),
        g.slot(0.9, 0.05, 0.6, 0.4, pr, 3),
        g.slot(1.3, 0.5, 0.86, 0.46, pr, -3),
        g.slot(2.54, 0.05, 0.72, 0.48, pr, 3),
        g.slot(2.62, 0.58, 0.64, 0.38, pr, -3),
        g.slot(3.5, 0.06, 0.82, 0.48, pr, -2),
        g.slot(4.42, 0.06, 0.52, 0.5, arch),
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
        g.text('handwritten', 'mountain\ntime', 0.06, 0.02, 0.84, { fontFamily: 'Pacifico', fontSize: 150, color: cream, lineHeight: 1.0, shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'ELEV. 3,100 M · OUT OF OFFICE', 0.06, 0.3, 0.84, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: mustard, letterSpacing: 4 }),
        g.text('caption', 'SWIPE →', 0.72, 0.915, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#3B2418', letterSpacing: 3, pill: { color: mustard, padding: 12 } }),
        g.text('handwritten', 'slow down,\nlook up', 1.56, 0.06, 0.42, { fontFamily: 'Pacifico', fontSize: 66, color: mustard, align: 'left', lineHeight: 1.25 }),
        g.text('handwritten', 'far out,\nman', 3.34, 0.6, 0.5, { fontFamily: 'Pacifico', fontSize: 92, color: cream, align: 'left', lineHeight: 1.15, shadow: { color: orange, blur: 0, offsetX: 4, offsetY: 4 } }),
        g.text('handwritten', 'see you\nup there', 4.06, 0.6, 0.88, { fontFamily: 'Pacifico', fontSize: 110, color: cream, lineHeight: 1.1, shadow: { color: orange, blur: 0, offsetX: 5, offsetY: 5 } }),
        g.sticker('retro-sunset', 1.04, 0.62, 0.22, 0),
        g.sticker('retro-flower-outline', 3.2, 0.5, 0.14, 12, mustard),
        g.sticker('fl-1f344', 0.84, 0.36, 0.1, -10),
        g.sticker('ph-tent', 2.2, 0.14, 0.18, -6, mustard),
        g.sticker('retro-daisy', 4.84, 0.5, 0.1, 10),
      ],
    }
  }),
)

const campAfterDark = idea(
  'hiking',
  ['hiking/177.jpg', 'hiking/633.jpg', 'hiking/685.jpg', 'hiking/773.jpg', 'hiking/209.jpg'],
  designed({ id: 'hiking-camp-after-dark', name: 'Camp after dark', tags: ['hiking', 'neon'], slots: 5, slides: 4 }, (g) => {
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
    const stars = [[0.5, 0.17], [1.08, 0.36], [1.7, 0.2], [2.2, 0.4], [2.86, 0.16], [3.3, 0.2], [3.9, 0.36], [0.9, 0.2]].map(([x, y], i) => circle(g, x, y, 0.008 + (i % 3) * 0.004, '#FFFFFF'))
    return {
      background: gradient(90, [0, '#060A24'], [0.7, '#1B1446'], [1, '#3A1D4A']),
      slots: [
        g.slot(0.07, 0.41, 1.0, 0.55, neon(fire), -2),
        g.slot(1.16, 0.42, 0.64, 0.54, neon(mint), 3),
        g.slot(1.8, 0.17, 0.76, 0.52, neon(moon), -2),
        g.slot(2.62, 0.44, 0.76, 0.52, neon(fire), 2),
        g.slot(3.44, 0.17, 0.52, 0.52, neon(mint), -3),
      ],
      underlay: [...wire, ...stars],
      decorations: [
        ...bulbs,
        g.text('headline', 'CAMP\nAFTER DARK', 0.06, 0.15, 0.88, { fontSize: 120, ...tube(mint) }),
        g.text('caption', 'SITE 14 · LOST PINES · 22:47', 0.08, 0.355, 0.7, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: moon, align: 'left', letterSpacing: 3 }),
        g.text('caption', 'SWIPE →', 0.76, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#060A24', pill: { color: mint, padding: 12 } }),
        g.text('handwritten', "s'mores\nsupervisor", 1.14, 0.17, 0.6, { fontFamily: 'Caveat', fontSize: 92, fontWeight: 700, color: moon, align: 'left', lineHeight: 0.95, shadow: glow(fire) }),
        g.text('headline', 'STARS:\nTOO MANY\nTO COUNT', 2.04, 0.75, 0.56, { fontSize: 72, align: 'left', ...tube(fire) }),
        g.text('headline', 'LIGHTS OUT,\nHEARTS FULL', 3.42, 0.75, 0.56, { fontSize: 70, align: 'left', ...tube(mint) }),
        g.sticker('ph-campfire', 0.66, 0.33, 0.08, 0, fire),
        g.sticker('ph-moon-stars', 2.64, 0.2, 0.14, -8, moon),
        g.sticker('ph-tent', 3.1, 0.22, 0.16, 0, mint),
        g.sticker('fl-1f525', 1.02, 0.86, 0.09, 6),
      ],
    }
  }),
)

const ridgeLine = idea(
  'hiking',
  ['hiking/685.jpg', 'hiking/455.jpg', 'hiking/177.jpg', 'hiking/779.jpg'],
  designed({ id: 'hiking-ridge-line', name: 'Ridge line', tags: ['hiking', 'mono'], slots: 4, slides: 3 }, (g) => {
    const ink = '#121212'
    const blaze = '#FF5F1F'
    const bw = { frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: { color: 'rgba(0,0,0,0.2)', blur: 16, offsetY: 6 }, filter: 'bw' as const }
    const ridge: [number, number][] = [[0, 0.38], [0.25, 0.33], [0.42, 0.36], [0.7, 0.29], [0.9, 0.32], [1.2, 0.22], [1.38, 0.25], [1.6, 0.1], [1.82, 0.2], [2.0, 0.17], [2.3, 0.27], [2.5, 0.24], [2.75, 0.33], [3, 0.31]]
    return {
      background: texture('plaster', ['#F2F0EB', '#E2DED6'], 7),
      slots: [
        g.slot(0.06, 0.41, 1.0, 0.55, bw),
        g.slot(1.12, 0.38, 0.64, 0.58, bw),
        g.slot(1.84, 0.42, 0.72, 0.54, bw),
        g.slot(2.5, 0.04, 0.46, 0.4, bw),
      ],
      underlay: ridge.slice(1).map(([x, y], i) => seg(g, ridge[i][0], ridge[i][1], x, y, ink, 6)),
      decorations: [
        circle(g, 1.584, 0.087, 0.032, blaze),
        g.text('headline', 'RIDGE LINE', 0.06, 0.03, 0.88, { fontSize: 190, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'TRAIL 07 · 18.2 KM · 1,480 M ↑', 0.07, 0.2, 0.86, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: blaze, align: 'left', letterSpacing: 2 }),
        g.text('caption', 'SWIPE →', 0.76, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: blaze, padding: 12 } }),
        g.text('caption', 'you were here ↓', 1.42, 0.02, 0.36, { fontFamily: 'Space Mono', fontSize: 22, color: blaze, align: 'left' }),
        g.text('caption', 'SUMMIT · 2,140 M', 1.68, 0.11, 0.3, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', align: 'left', pill: { color: ink, padding: 10 } }),
        g.text('headline', 'WORTH\nEVERY\nSTEP', 2.62, 0.5, 0.36, { fontSize: 120, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.shape('rect', 2.63, 0.87, 0.2, 0.012, blaze),
        g.sticker('ph-mountains', 2.1, 0.02, 0.1, 0, ink),
        g.sticker('ph-flag-pennant', 0.9, 0.34, 0.1, -6, blaze),
        g.sticker('ph-boot', 2.86, 0.86, 0.1, -10, ink),
      ],
    }
  }),
)

const wilderIssue = idea(
  'hiking',
  ['hiking/287.jpg', 'hiking/455.jpg', 'hiking/773.jpg', 'hiking/1043.jpg', 'hiking/685.jpg', 'hiking/177.jpg', 'hiking/780.jpg', 'road-trip/563.jpg'],
  designed({ id: 'hiking-wilder-issue', name: 'Wilder issue', tags: ['hiking', 'magazine'], slots: 8, slides: 7 }, (g) => {
    const plum = '#3D2C4E'
    const cream = '#FBF3EA'
    const sage = '#9DB59A'
    const ph = { frame: 'none' as const, shadow: { color: 'rgba(61,44,78,0.22)', blur: 20, offsetY: 8 }, filter: 'film' as const }
    const soft = { color: 'rgba(0,0,0,0.5)', blur: 14, offsetX: 0, offsetY: 3 }
    return {
      background: gradient(0, [0, '#DDE8D5'], [0.5, '#F7E1D3'], [1, '#E2DDF2']),
      slots: [
        g.slot(0.07, 0.17, 0.86, 0.72, ph),
        g.slot(1.46, 0.06, 0.44, 0.88, ph),
        g.slot(1.94, 0.06, 0.9, 0.62, ph),
        g.slot(2.92, 0.06, 0.6, 0.86, ph),
        g.slot(3.62, 0.44, 0.76, 0.5, ph),
        g.slot(4.5, 0.06, 0.74, 0.6, ph),
        g.slot(5.34, 0.44, 0.74, 0.5, ph),
        g.slot(6.16, 0.5, 0.78, 0.42, ph),
      ],
      underlay: [g.shape('rect', 0.92, 0, 0.5, 1, plum), g.shape('rect', 3.96, 0, 0.66, 1, sage), g.shape('rect', 5.7, 0, 1.3, 1, plum)],
      decorations: [
        g.text('headline', 'WILDER', 0.06, 0.015, 0.84, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 170, color: plum, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'The issue\nabout getting\nlost', 0.12, 0.6, 0.6, { fontFamily: 'Playfair Display', fontSize: 78, fontWeight: 700, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('caption', 'TURN →', 0.08, 0.915, 0.16, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 3, pill: { color: plum, padding: 12 } }),
        g.text('caption', 'Contents\n\n12  Sunrise, regrettably\n18  The snack index\n26  Lost (briefly)', 0.96, 0.08, 0.44, { fontFamily: 'Playfair Display', fontSize: 40, italic: true, color: cream, align: 'left', lineHeight: 1.4 }),
        g.text('caption', '“We took the\nscenic route.\nBy accident.”', 2.0, 0.72, 0.8, { fontFamily: 'Playfair Display', fontSize: 62, italic: true, color: plum, align: 'left', lineHeight: 1.1 }),
        g.text('headline', 'Next issue:\nThe Coast', 6.06, 0.1, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 130, uppercase: false, color: cream, align: 'left', lineHeight: 1.0, shadow: null }),
        g.sticker('ph-compass-rose', 6.72, 0.32, 0.16, 12, '#F2B8A0'),
        g.sticker('fl-1f342', 4.56, 0.7, 0.12, -14),
        g.sticker('ph-leaf', 0.78, 0.9, 0.07, 20, plum),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [summitBlocks, fieldNotes, trailMix, trailPermit, aboveClouds, mountainTime, campAfterDark, ridgeLine, wilderIssue]

import { ARCH, blob, designed, ELLIPSE, FILMSTRIP, gradient, POLAROID, PRINT, round, sky, SOFT_SHADOW, solid, texture, torn, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const mono = (over: Record<string, unknown> = {}) => ({ fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700 as const, ...over })

const contactSheet = idea(
  'photo-dump',
  ['photo-dump/823.jpg', 'photo-dump/42.jpg', 'photo-dump/454.jpg', 'photo-dump/859.jpg', 'year-recap/791.jpg', 'photo-dump/103.jpg', 'photo-dump/431.jpg', 'photo-dump/797.jpg', 'year-recap/639.jpg'],
  designed({ id: 'photo-dump-contact-chaos', name: 'Contact chaos', tags: ['photo-dump', 'bold'], slots: 9, slides: 5 }, (g) => {
    const film = { filter: 'film' as const }
    const key = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...film }
    const print = { ...PRINT, ...film }
    return {
      background: texture('paper', ['#F5F1E8', '#E9E2D3'], 3),
      slots: [
        g.slot(0.06, 0.24, 1.04, 0.71, key, -1),
        g.slot(1.18, 0.05, 0.74, 0.46, print, -3),
        g.slot(1.2, 0.56, 0.62, 0.4, key, 2),
        g.slot(1.86, 0.44, 0.34, 0.52, { ...FILMSTRIP, ...film }),
        g.slot(1.98, 0.05, 0.9, 0.38, key, 1),
        g.slot(2.3, 0.52, 0.72, 0.42, print, -3),
        g.slot(2.94, 0.05, 0.7, 0.46, print, 3),
        g.slot(3.36, 0.46, 0.84, 0.48, key, -3),
        g.slot(4.5, 0.36, 0.44, 0.58, print, 4),
      ],
      underlay: [
        g.shape('rect', 0.7, 0, 0.9, 1, '#0047FF'),
        g.shape('rect', 2.3, 0, 0.8, 1, '#FF4F1F'),
        g.shape('rect', 4.36, 0, 0.64, 1, '#C6F432'),
      ],
      decorations: [
        g.text('headline', 'PHOTO DUMP', 0.06, 0.04, 0.9, { fontSize: 170, color: '#111111', align: 'left', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'VOL. 07', 0.1, 0.28, 0.2, mono({ color: '#C6F432', pill: { color: '#111111', padding: 14 } })),
        g.text('caption', 'SWIPE →', 0.72, 0.9, 0.24, mono({ color: '#111111', pill: { color: '#C6F432', padding: 14 } })),
        rotate(g.text('caption', 'context not included', 4.08, 0.27, 0.6, { fontFamily: 'Permanent Marker', fontSize: 44, color: '#0047FF', align: 'left' }), -3),
        g.text('headline', "THAT'S\nTHE DUMP.", 4.08, 0.04, 0.86, { fontSize: 150, color: '#111111', align: 'left', lineHeight: 0.95, shadow: null }),
        g.sticker('scribbles-circle', 2.88, -0.02, 0.5, 6, '#FF4F1F'),
        g.sticker('scribbles-curved-arrow', 0.82, 0.12, 0.16, 20, '#111111'),
        g.sticker('retro-checker-tile', 4.28, 0.82, 0.18, 8),
        g.sticker('retro-sparkle-burst', 1.84, 0.33, 0.14, 0, '#C6F432'),
      ],
    }
  }),
)

const recentWorks = idea(
  'photo-dump',
  ['photo-dump/42.jpg', 'photo-dump/691.jpg', 'photo-dump/454.jpg', 'photo-dump/103.jpg', 'photo-dump/859.jpg', 'photo-dump/431.jpg', 'photo-dump/882.jpg', 'year-recap/401.jpg'],
  designed({ id: 'photo-dump-recent-works', name: 'Recent works', tags: ['photo-dump', 'editorial'], slots: 8, slides: 6 }, (g) => {
    const matte = { frame: 'matte' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, filter: 'matte' as const }
    const ink = '#141414'
    const wine = '#B23A48'
    const P: [number, number, number, number, boolean][] = [
      [0.06, 0.26, 1.0, 0.66, false],
      [1.14, 0.08, 0.7, 0.5, true],
      [1.18, 0.64, 0.58, 0.3, false],
      [1.9, 0.28, 0.68, 0.54, true],
      [2.68, 0.1, 0.56, 0.72, false],
      [3.36, 0.2, 0.82, 0.56, false],
      [4.26, 0.26, 0.56, 0.56, true],
      [4.88, 0.26, 0.66, 0.62, false],
    ]
    const placard = ([x, y, w, h, sold]: [number, number, number, number, boolean]) => [
      g.shape('rect', x, y + h + 0.018, Math.min(0.26, w * 0.5), 0.032, '#FFFFFF'),
      ...(sold ? [circle(g, x + Math.min(0.26, w * 0.5) + 0.02, y + h + 0.024, 0.02, wine)] : []),
    ]
    return {
      background: texture('linen', ['#EDEAE4', '#E1DCD2'], 5),
      slots: P.map(([x, y, w, h]) => g.slot(x, y, w, h, matte)),
      underlay: [g.shape('rect', 0, 0.03, 6, 0.003, ink), ...[1, 3, 4, 5, 6, 7].flatMap((i) => placard(P[i]))],
      decorations: [
        g.text('headline', 'Recent Works', 0.08, 0.055, 0.88, { fontFamily: 'DM Serif Display', fontSize: 150, color: ink, align: 'left', uppercase: false, lineHeight: 0.98, shadow: null }),
        g.text('caption', 'Alex Rivera, October 2026', 0.09, 0.185, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 38, color: ink, align: 'left' }),
        g.text('caption', 'ENTER →', 0.62, 0.945, 0.3, { fontSize: 24, fontWeight: 700, color: ink, align: 'right', letterSpacing: 6 }),
        g.text('headline', 'Exhibition\ncloses 31.10', 5.08, 0.06, 0.84, { fontFamily: 'DM Serif Display', fontSize: 92, color: ink, align: 'left', uppercase: false, lineHeight: 1.05, shadow: null }),
        g.text('caption', 'CHECKLIST\n1  Tuesday, 8:02am\n2  Mixed feelings •\n3  Study in beige\n4  Untitled (blurry) •\n5  Main character energy\n6  Tea break\n7  Borrowed light •\n8  Sunday, unbothered\nNo refunds.', 5.6, 0.3, 0.38, { fontSize: 22, color: ink, align: 'left', lineHeight: 1.6 }),
        g.sticker('labels-stamp-solid', 5.66, 0.72, 0.24, 8, wine),
        g.sticker('frame-corners', 2.62, 0.06, 0.1, 0, wine),
        g.sticker('scribbles-underline', 5.08, 0.06, 0.4, -2, wine),
      ],
    }
  }),
)

const fridgeDoor = idea(
  'photo-dump',
  ['photo-dump/823.jpg', 'photo-dump/163.jpg', 'photo-dump/691.jpg', 'photo-dump/797.jpg', 'summer/64.jpg', 'photo-dump/103.jpg', 'photo-dump/859.jpg', 'photo-dump/431.jpg', 'photo-dump/454.jpg', 'photo-dump/882.jpg'],
  designed({ id: 'photo-dump-fridge-door', name: 'Fridge door', tags: ['photo-dump', 'scrapbook'], slots: 10, slides: 6 }, (g) => {
    const warm = { filter: 'warm' as const }
    const pol = { ...POLAROID, ...warm }
    const print = { ...PRINT, ...warm }
    const rip = (seed: number) => ({ ...torn(seed), ...warm })
    const ink = '#2D2A32'
    const note = (id: string, x: number, y: number, rot: number, text: string) => [
      g.sticker(id, x, y, 0.3, rot),
      rotate(g.text('handwritten', text, x + 0.03, y + 0.075, 0.24, { fontSize: 54, color: ink, lineHeight: 1 }), rot),
    ]
    const marker = (size: number, d: number) => ({ fontFamily: 'Permanent Marker', fontSize: size, color: '#FF8FAB', uppercase: false, align: 'left' as const, lineHeight: 1.02, stroke: { color: ink, width: 6 }, shadow: { color: ink, blur: 0, offsetX: d, offsetY: d } })
    return {
      background: texture('plaster', ['#BDEFE6', '#A8E2D7'], 4),
      slots: [
        g.slot(0.07, 0.32, 0.86, 0.64, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...warm }, -2),
        g.slot(0.92, 0.05, 0.66, 0.5, pol, 6),
        g.slot(1.44, 0.52, 0.74, 0.44, rip(3), -3),
        g.slot(1.74, 0.05, 0.64, 0.42, print, -5),
        g.slot(2.3, 0.5, 0.64, 0.46, pol, 3),
        g.slot(2.5, 0.05, 0.72, 0.4, rip(8), 4),
        g.slot(3.36, 0.46, 0.72, 0.48, pol, -4),
        g.slot(3.36, 0.05, 0.6, 0.36, print, 7),
        g.slot(4.2, 0.05, 0.72, 0.44, rip(5), -4),
        g.slot(4.7, 0.52, 0.72, 0.44, print, 5),
      ],
      decorations: [
        rotate(g.text('headline', 'camera roll\nclean-out', 0.06, 0.04, 0.84, marker(140, 6)), -3),
        g.text('caption', 'swipe, no judgement →', 0.44, 0.92, 0.5, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#F7F3EA', pill: { color: ink, padding: 14 } }),
        g.tape(0.5, 0.315, -4),
        g.tape(1.25, 0.04, 8),
        g.tape(2.62, 0.49, -6),
        g.tape(3.72, 0.45, 5),
        ...note('scraps-sticky-pink', 1.06, 0.6, -5, 'why is\nthis here'),
        ...note('scraps-sticky-mint', 2.98, 0.5, 4, 'core\nmemory'),
        circle(g, 2.06, 0.06, 0.05, '#7BDFF2'),
        circle(g, 3.62, 0.06, 0.05, '#F6D55C'),
        circle(g, 4.56, 0.06, 0.05, '#FF8FAB'),
        circle(g, 5.04, 0.53, 0.05, '#7BDFF2'),
        g.sticker('retro-cherry', 4.96, 0.28, 0.16, -10),
        g.sticker('retro-smiley', 0.8, 0.84, 0.14, 12),
        rotate(g.text('headline', "that's all,\nfolks", 5.28, 0.06, 0.68, marker(110, 5)), -3),
        g.sticker('scraps-notebook-lined', 5.5, 0.6, 0.36, 4),
        rotate(g.text('handwritten', '[ ] post this ✓', 5.54, 0.68, 0.32, { fontSize: 44, color: ink, align: 'left' }), 4),
      ],
    }
  }),
)

const afterDark = idea(
  'photo-dump',
  ['concert/158.jpg', 'photo-dump/797.jpg', 'new-year/274.jpg', 'new-year/1079.jpg', 'new-year/579.jpg', 'new-year/660.jpg'],
  designed({ id: 'photo-dump-after-dark', name: 'After dark', tags: ['photo-dump', 'neon'], slots: 6, slides: 4 }, (g) => {
    const glow = (color: string) => ({ color, blur: 34, offsetX: 0, offsetY: 0 })
    const neon = (color: string) => ({ frame: 'keyline' as const, borderColor: color, shadow: glow(color), filter: 'cool' as const })
    const pink = neon('#FF2BD6')
    const cyan = neon('#00F0FF')
    return {
      background: gradient(0, [0, '#0B0221'], [0.5, '#1E0548'], [1, '#06132F']),
      slots: [
        g.slot(0.06, 0.3, 0.98, 0.64, pink, -1),
        g.slot(1.14, 0.06, 0.74, 0.46, cyan, 2),
        g.slot(1.66, 0.52, 0.76, 0.42, pink, -1),
        g.slot(2.56, 0.06, 0.8, 0.46, cyan, -2),
        g.slot(2.48, 0.58, 0.66, 0.36, cyan, 2),
        g.slot(3.44, 0.06, 0.5, 0.62, pink, 1),
      ],
      underlay: [g.shape('rect', 0, 0.965, 4, 0.006, '#FF2BD6'), g.shape('rect', 0, 0.03, 4, 0.004, '#00F0FF')],
      decorations: [
        g.text('headline', 'AFTER DARK', 0.06, 0.05, 0.9, { fontFamily: 'Bebas Neue', fontSize: 250, color: '#FFF4FD', align: 'left', lineHeight: 0.88, shadow: glow('#FF2BD6') }),
        g.text('caption', 'SWIPE →', 0.74, 0.885, 0.24, mono({ color: '#0B0221', pill: { color: '#F5FF3B', padding: 14 } })),
        g.text('handwritten', 'who took this?', 1.12, 0.6, 0.5, { fontFamily: 'Pacifico', fontSize: 54, color: '#F5FF3B', shadow: glow('#F5FF3B') }),
        g.text('headline', 'LOW BATTERY,\nHIGH SPIRITS', 1.96, 0.07, 0.58, { fontFamily: 'Bebas Neue', fontSize: 104, color: '#F5FF3B', align: 'left', lineHeight: 0.95, shadow: glow('#F5FF3B') }),
        g.text('caption', '02:47 AM', 2.02, 0.26, 0.24, mono({ fontSize: 26, color: '#00F0FF', pill: { color: 'rgba(0,240,255,0.14)', padding: 12 } })),
        g.text('headline', 'LIGHTS OUT.', 3.18, 0.74, 0.78, { fontFamily: 'Bebas Neue', fontSize: 200, color: '#FFF4FD', align: 'left', lineHeight: 0.88, shadow: glow('#FF2BD6') }),
        g.sticker('ph-moon-stars', 0.9, 0.2, 0.14, -8, '#F5FF3B'),
        g.sticker('ph-lightning', 1.52, 0.4, 0.12, 12, '#00F0FF'),
        g.sticker('twinkle', 3.28, 0.56, 0.08, 0, '#FF2BD6'),
        g.sticker('twinkle', 1.98, 0.38, 0.06, 0, '#00F0FF'),
        g.sticker('ph-star-four', 3.84, 0.66, 0.1, 10, '#F5FF3B'),
      ],
    }
  }),
)

const dumpZip = idea(
  'photo-dump',
  ['photo-dump/823.jpg', 'photo-dump/163.jpg', 'year-recap/816.jpg', 'photo-dump/859.jpg', 'year-recap/639.jpg', 'photo-dump/454.jpg', 'year-recap/401.jpg'],
  designed({ id: 'photo-dump-dump-zip', name: 'Dump.zip', tags: ['photo-dump', 'y2k'], slots: 7, slides: 5 }, (g) => {
    const ink = '#2A1E5C'
    const bar = '#3A2BFF'
    const vivid = { filter: 'vivid' as const, cornerRadius: 6 }
    const win = (x: number, y: number, w: number, h: number, head = bar) => [
      g.shape('rect', x + 0.012, y + 0.01, w, h, ink, 0, { cornerRadius: 16 }),
      g.shape('rect', x, y, w, h, '#F6F4FF', 0, { cornerRadius: 16, stroke: { color: ink, width: 4 } }),
      g.shape('rect', x, y, w, 0.05, head, 0, { cornerRadius: 16, stroke: { color: ink, width: 4 } }),
    ]
    const dots = (x: number, y: number, w: number) => [circle(g, x + w - 0.13, y + 0.014, 0.025, '#FF5FA2'), circle(g, x + w - 0.095, y + 0.014, 0.025, '#C8FF4D'), circle(g, x + w - 0.06, y + 0.014, 0.025, '#ffffff')]
    const W: [number, number, number, number][] = [
      [0.06, 0.3, 0.9, 0.66],
      [1.16, 0.42, 0.96, 0.54],
      [1.56, 0.04, 0.76, 0.34],
      [2.36, 0.04, 0.8, 0.54],
      [2.2, 0.62, 0.76, 0.34],
      [3.2, 0.36, 0.84, 0.6],
      [4.1, 0.38, 0.86, 0.58],
    ]
    const dialog = { x: 0.84, y: 0.03, w: 0.66, h: 0.25 }
    return {
      background: texture('mesh', ['#A9B8FF', '#F0B8FF', '#D6FF6B'], 7),
      slots: W.map(([x, y, w, h]) => g.slot(x + 0.014, y + 0.062, w - 0.028, h - 0.074, vivid)),
      underlay: [
        ...W.flatMap(([x, y, w, h]) => win(x, y, w, h)),
        ...win(dialog.x, dialog.y, dialog.w, dialog.h, '#FF5FA2'),
        g.shape('rect', 4.12, 0.28, 0.82, 0.05, '#F6F4FF', 0, { cornerRadius: 30, stroke: { color: ink, width: 4 } }),
        g.shape('rect', 4.135, 0.29, 0.79, 0.03, bar, 0, { cornerRadius: 22 }),
      ],
      decorations: [
        ...W.flatMap(([x, y, w]) => dots(x, y, w)),
        g.text('headline', 'dump.zip', 0.05, 0.05, 0.8, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 150, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.86, stroke: { color: ink, width: 8 }, shadow: { color: '#3A2BFF', blur: 0, offsetX: 10, offsetY: 10 } }),
        g.text('caption', 'post all 7 photos?', dialog.x + 0.03, dialog.y + 0.085, dialog.w - 0.06, mono({ fontSize: 28, color: ink })),
        g.text('caption', 'YES', dialog.x + 0.06, dialog.y + 0.165, 0.2, mono({ fontSize: 26, color: ink, pill: { color: '#C8FF4D', padding: 12 } })),
        g.text('caption', 'ALSO YES', dialog.x + 0.32, dialog.y + 0.165, 0.28, mono({ fontSize: 26, color: '#ffffff', pill: { color: '#3A2BFF', padding: 12 } })),
        g.text('headline', 'upload\ncomplete', 4.1, 0.03, 0.86, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 120, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.92, stroke: { color: ink, width: 6 }, shadow: { color: '#3A2BFF', blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', 'SWIPE →', 0.72, 0.9, 0.22, mono({ color: '#ffffff', pill: { color: '#3A2BFF', padding: 14 } })),
        g.sticker('retro-chrome-sparkle', 0.62, 0.17, 0.12, 10),
        g.sticker('retro-y2k-star', 2.98, 0.58, 0.12, -10),
        g.sticker('retro-orb', 3.4, 0.08, 0.16, 0),
        g.sticker('ph-hand-pointing', 1.36, 0.24, 0.09, -20, ink),
        g.sticker('retro-chrome-sparkle', 4.84, 0.84, 0.16, -8),
      ],
    }
  }),
)

const farOut = idea(
  'photo-dump',
  ['summer/778.jpg', 'summer/517.jpg', 'photo-dump/103.jpg', 'summer/646.jpg', 'year-recap/174.jpg', 'summer/824.jpg'],
  designed({ id: 'photo-dump-far-out', name: 'Far out', tags: ['photo-dump', 'retro'], slots: 6, slides: 3 }, (g) => {
    const vin = { filter: 'vintage' as const, shadow: SOFT_SHADOW }
    const brown = '#5A2A12'
    const arch = { ...ARCH, ...vin, frame: 'keyline' as const, borderColor: '#FBEBD0' }
    return {
      background: gradient(90, [0, '#FBEBD0'], [0.47, '#FBEBD0'], [0.47, '#F4A300'], [0.53, '#F4A300'], [0.53, '#E85D1F'], [0.59, '#E85D1F'], [0.59, '#B8361E'], [0.65, '#B8361E'], [0.65, brown], [0.71, brown], [0.71, '#FBEBD0'], [1, '#FBEBD0']),
      slots: [
        g.slot(0.06, 0.25, 0.82, 0.71, arch),
        g.square(0.86, 0.03, 0.5, { ...ELLIPSE, ...vin }),
        g.slot(1.1, 0.45, 0.56, 0.51, arch),
        g.slot(1.84, 0.04, 0.5, 0.42, { ...blob(4), ...vin }, -4),
        g.slot(1.74, 0.52, 0.68, 0.42, { ...round(40), ...vin, frame: 'keyline', borderColor: '#FBEBD0' }, 3),
        g.square(2.44, 0.02, 0.5, { ...ELLIPSE, ...vin }),
      ],
      underlay: [g.sticker('retro-sunburst', 0.74, -0.04, 0.5, 0, '#F4A300')],
      decorations: [
        g.text('headline', 'far out.', 0.06, 0.02, 0.8, { fontFamily: 'Abril Fatface', fontSize: 190, color: brown, align: 'left', uppercase: false, lineHeight: 0.92, shadow: { color: '#F4A300', blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('handwritten', 'the october dump', 0.1, 0.84, 0.36, { fontFamily: 'Pacifico', fontSize: 44, color: '#FBEBD0', pill: { color: '#B8361E', padding: 16 } }),
        g.text('caption', 'SWIPE →', 0.7, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: '#FBEBD0', pill: { color: brown, padding: 12 } }),
        rotate(g.text('handwritten', 'good vibes,\nmostly', 1.38, 0.1, 0.44, { fontFamily: 'Pacifico', fontSize: 58, color: '#B8361E', lineHeight: 1.15 }), -6),
        g.text('caption', 'PEACE · LOVE · 4,812 PICS', 2.48, 0.43, 0.48, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, letterSpacing: 5, color: brown, align: 'left' }),
        g.text('headline', 'keep on\ndumpin’', 2.5, 0.73, 0.48, { fontFamily: 'Abril Fatface', fontSize: 120, color: brown, align: 'left', uppercase: false, lineHeight: 0.95, shadow: { color: '#F4A300', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.sticker('retro-daisy', 0.84, 0.7, 0.14, 12),
        g.sticker('retro-smiley-flower', 1.6, 0.4, 0.14, -10),
        g.sticker('retro-flower-power', 2.3, 0.4, 0.13, 8),
        g.sticker('retro-rainbow-wave', 1.42, 0.3, 0.2, -6),
      ],
    }
  }),
)

const receipts = idea(
  'photo-dump',
  ['photo-dump/42.jpg', 'photo-dump/882.jpg', 'photo-dump/859.jpg', 'photo-dump/431.jpg', 'photo-dump/691.jpg', 'photo-dump/163.jpg'],
  designed({ id: 'photo-dump-the-receipts', name: 'The receipts', tags: ['photo-dump', 'stationery'], slots: 6, slides: 4 }, (g) => {
    const ink = '#1B1B1B'
    const red = '#E63946'
    const pic = { frame: 'line' as const, borderColor: ink, filter: 'fade' as const }
    const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2]
    let bx = 3.32
    const barcode = bars.map((b, i) => {
      const w = b * 0.0055
      const r = g.shape('rect', bx, 0.85, w, 0.08, i % 2 ? 'rgba(0,0,0,0)' : ink)
      bx += w + 0.004
      return r
    })
    return {
      background: sky('oak_veneer_01', 0.1),
      slots: [
        g.slot(0.09, 0.32, 0.86, 0.6, pic, -2),
        g.slot(1.0, 0.4, 0.66, 0.52, pic, 3),
        g.slot(1.72, 0.08, 0.54, 0.72, pic, -2),
        g.slot(2.5, 0.07, 0.7, 0.46, pic, 3),
        g.slot(2.36, 0.56, 0.74, 0.36, pic, -3),
        g.slot(3.3, 0.33, 0.62, 0.48, pic, -2),
      ],
      underlay: [g.shape('paper', 0.05, 0.04, 3.9, 0.92, '#FFFDF6')],
      decorations: [
        g.text('headline', 'HERE ARE\nTHE RECEIPTS', 0.12, 0.08, 0.84, { fontSize: 140, color: ink, align: 'left', lineHeight: 0.96, shadow: null }),
        g.text('caption', 'ITEMISED →', 0.68, 0.9, 0.26, mono({ fontSize: 26, color: '#FFFDF6', pill: { color: ink, padding: 12 } })),
        g.text('caption', '1x LATTE ART ........ 4.50\n3x BLURRY SELFIE ..... FREE\n1x RED DOOR (WHY) .... 0.00\n2x GOLDEN HOUR ...... 12.00\n1x NAP ............ PRICELESS\n- - - - - - - - - - - - - - -\nREGRETS ............... 0.00\nTOTAL: ONE GOOD MONTH', 1.08, 0.07, 0.6, mono({ fontSize: 24, fontWeight: 400, color: ink, align: 'left', lineHeight: 1.55 })),
        rotate(g.text('handwritten', 'worth it', 1.8, 0.83, 0.3, { fontFamily: 'Permanent Marker', fontSize: 52, color: red }), -6),
        g.text('headline', 'THANK YOU,\nCOME AGAIN', 3.28, 0.08, 0.64, { fontSize: 110, color: ink, align: 'left', lineHeight: 0.98, shadow: null }),
        ...barcode,
        g.sticker('labels-stamp-solid', 3.68, 0.7, 0.24, -12, red),
        rotate(g.text('caption', 'PAID IN\nFULL', 3.7, 0.776, 0.2, mono({ fontSize: 22, color: '#ffffff', lineHeight: 1.1 })), -12),
        g.tape(0.98, 0.385, -6),
        g.tape(1.99, 0.06, 5),
        g.tape(2.98, 0.05, -4),
        g.sticker('scraps-coffee-ring', 0.62, 0.0, 0.3, 0, 'rgba(120,72,32,0.5)'),
        g.sticker('scribbles-underline', 1.06, 0.15, 0.42, -2, red),
      ],
    }
  }),
)

const looseEnds = idea(
  'photo-dump',
  ['photo-dump/823.jpg', 'photo-dump/42.jpg', 'photo-dump/859.jpg', 'photo-dump/691.jpg', 'photo-dump/454.jpg', 'city-break/234.jpg', 'photo-dump/797.jpg', 'photo-dump/163.jpg', 'photo-dump/103.jpg', 'city-break/376.jpg', 'photo-dump/431.jpg'],
  designed({ id: 'photo-dump-loose-ends', name: 'Loose ends', tags: ['photo-dump', 'monochrome'], slots: 11, slides: 7 }, (g) => {
    const ink = '#141414'
    const red = '#FF2A1F'
    const bw = { ...PRINT, filter: 'bw' as const }
    const P: [number, number, number, number, number][] = [
      [0.06, 0.28, 0.84, 0.66, -2],
      [0.94, 0.05, 0.76, 0.42, 2],
      [1.22, 0.54, 0.7, 0.42, 3],
      [1.94, 0.54, 0.8, 0.42, -2],
      [2.56, 0.05, 0.8, 0.42, 3],
      [3.36, 0.54, 0.8, 0.42, 2],
      [3.46, 0.05, 0.64, 0.42, -3],
      [4.3, 0.05, 0.8, 0.42, 2],
      [4.96, 0.54, 0.8, 0.42, -2],
      [5.6, 0.05, 0.76, 0.42, 3],
      [5.86, 0.54, 0.8, 0.42, 2],
    ]
    return {
      background: gradient(0, [0, '#F2F0EB'], [1, '#E5E2DA']),
      slots: P.map(([x, y, w, h, r]) => g.slot(x, y, w, h, bw, r)),
      underlay: [g.shape('rect', 0, 0.498, 6.74, 0.006, red)],
      decorations: [
        ...P.slice(1).map(([x, y, w, h]) => circle(g, x + w / 2 - 0.012, y < 0.5 ? y + h - 0.01 : y - 0.006, 0.024, red)),
        g.text('headline', 'LOOSE ENDS.', 0.06, 0.04, 0.9, { fontFamily: 'Bebas Neue', fontSize: 230, color: ink, align: 'left', lineHeight: 0.84, shadow: null }),
        g.text('caption', 'FOLLOW THE THREAD →', 0.58, 0.915, 0.32, mono({ fontSize: 22, color: '#ffffff', pill: { color: red, padding: 12 } })),
        g.text('headline', 'NO THOUGHTS,\nJUST PHOTOS', 1.76, 0.08, 0.76, { fontFamily: 'Bebas Neue', fontSize: 110, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('handwritten', 'probably fine', 2.84, 0.62, 0.5, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 76, color: ink }),
        g.text('headline', 'CONTEXT:\nNOT FOUND', 4.18, 0.58, 0.72, { fontFamily: 'Bebas Neue', fontSize: 130, color: red, align: 'left', lineHeight: 0.9, shadow: null }),
        g.text('headline', 'TIED\nUP.', 6.42, 0.06, 0.54, { fontFamily: 'Bebas Neue', fontSize: 260, color: ink, align: 'left', lineHeight: 0.84, shadow: null }),
        g.sticker('scribbles-swirl', 6.7, 0.42, 0.2, 0, red),
        g.sticker('scribbles-asterisk', 0.88, 0.47, 0.08, 0, red),
        g.sticker('scraps-pushpin', 0.44, 0.24, 0.1, -10),
      ],
    }
  }),
)

const coverStory = idea(
  'photo-dump',
  ['photo-dump/823.jpg', 'photo-dump/103.jpg', 'year-recap/791.jpg', 'photo-dump/859.jpg', 'year-recap/639.jpg', 'photo-dump/431.jpg'],
  designed({ id: 'photo-dump-cover-story', name: 'Cover story', tags: ['photo-dump', 'magazine'], slots: 6, slides: 4 }, (g) => {
    const ink = '#160F29'
    const pink = '#FF2D6F'
    const viv = { filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...viv }
    const cover = { color: ink, padding: 12 }
    return {
      background: solid('#FFE45C'),
      slots: [
        g.slot(0, 0, 1.24, 1, { ...viv }),
        g.slot(1.32, 0.5, 0.52, 0.42, card, -3),
        g.slot(1.9, 0.36, 0.6, 0.54, card, 2),
        g.slot(2.56, 0.44, 0.44, 0.5, card, -2),
        g.slot(2.98, 0.56, 0.5, 0.38, card, 3),
        g.slot(3.32, 0.05, 0.62, 0.46, card, -2),
      ],
      underlay: [g.shape('rect', 1.24, 0, 0.014, 1, pink)],
      decorations: [
        g.text('headline', 'DUMP', 0.04, 0.0, 0.92, { fontFamily: 'Abril Fatface', fontSize: 330, color: '#ffffff', lineHeight: 1, shadow: { color: 'rgba(22,15,41,0.45)', blur: 24, offsetX: 0, offsetY: 6 } }),
        g.text('caption', 'Inside my\ncamera roll', 0.07, 0.46, 0.4, { fontFamily: 'Montserrat', fontSize: 40, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.15, pill: cover }),
        g.text('caption', 'TURN THE PAGE →', 0.07, 0.9, 0.34, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 3, color: '#ffffff', pill: { color: pink, padding: 14 } }),
        g.text('caption', 'CONTENTS\n04  The coffee chronicles\n12  Doors I have known and loved\n27  Sky, again. A retrospective', 1.34, 0.08, 0.6, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.7 }),
        g.text('headline', '“I regret\nnothing.”', 2.3, 0.07, 0.66, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 96, color: ink, align: 'left', uppercase: false, lineHeight: 1.05, shadow: null }),
        g.text('headline', 'Next issue:\nNovember', 3.54, 0.58, 0.44, { fontFamily: 'Abril Fatface', fontSize: 78, color: ink, align: 'left', uppercase: false, lineHeight: 1.05, shadow: null }),
        g.sticker('fl-1f4f8', 1.08, 0.74, 0.2, 10),
        g.sticker('retro-sparkle-burst', 3.86, 0.86, 0.12, 0, pink),
        g.sticker('scribbles-heart', 2.92, 0.24, 0.14, 8, pink),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [contactSheet, recentWorks, fridgeDoor, afterDark, dumpZip, farOut, receipts, looseEnds, coverStory]

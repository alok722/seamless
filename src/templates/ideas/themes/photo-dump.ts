import { ARCH, blob, designed, ELLIPSE, FILMSTRIP, gradient, POLAROID, PRINT, round, sky, SOFT_SHADOW, solid, texture, torn, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const mono = (over: Record<string, unknown> = {}) => ({ fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700 as const, ...over })

const contactSheet: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/823.jpg', 'photo-dump/431.jpg', 'photo-dump/42.jpg', 'photo-dump/859.jpg', 'photo-dump/691.jpg', 'year-recap/791.jpg', 'photo-dump/882.jpg', 'photo-dump/454.jpg', 'photo-dump/163.jpg', 'photo-dump/797.jpg', 'photo-dump/103.jpg', 'year-recap/639.jpg'],
  ...designed({ id: 'photo-dump-contact-chaos', name: 'Contact chaos', tags: ['photo-dump', 'bold'], slots: 12, slides: 5 }, (g) => {
    const film = { filter: 'film' as const }
    const key = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...film }
    const print = { ...PRINT, ...film }
    return {
      background: texture('paper', ['#F5F1E8', '#E9E2D3'], 3),
      slots: [
        g.slot(0.36, 0.55, 0.56, 0.39, key, 2),
        g.slot(0.84, 0.1, 0.54, 0.36, print, -3),
        g.slot(1.08, 0.56, 0.44, 0.36, key, -2),
        g.slot(1.58, 0.44, 0.34, 0.26, print, 3),
        g.slot(1.6, 0.73, 0.32, 0.22, key, -1),
        g.slot(1.78, 0.06, 0.84, 0.33, key, 1),
        g.slot(2.08, 0.47, 0.46, 0.3, print, -3),
        g.slot(2.66, 0.08, 0.26, 0.48, { ...FILMSTRIP, ...film }),
        g.slot(2.86, 0.6, 0.58, 0.34, key, -4),
        g.slot(3.46, 0.05, 0.44, 0.36, print, 3),
        g.slot(3.82, 0.45, 0.5, 0.3, key, 5),
        g.slot(4.42, 0.56, 0.48, 0.36, print, -3),
      ],
      underlay: [
        g.shape('rect', 0.7, 0, 0.9, 1, '#0047FF'),
        g.shape('rect', 2.3, 0, 0.8, 1, '#FF4F1F'),
        g.shape('rect', 4.36, 0, 0.64, 1, '#C6F432'),
      ],
      decorations: [
        g.text('headline', 'PHOTO\nDUMP', 0.06, 0.05, 0.64, { fontSize: 250, color: '#111111', align: 'left', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'VOL. 07', 0.07, 0.5, 0.2, mono({ color: '#C6F432', pill: { color: '#111111', padding: 14 } })),
        g.text('caption', 'SWIPE →', 0.06, 0.88, 0.24, mono({ color: '#111111', pill: { color: '#C6F432', padding: 14 } })),
        g.text('caption', '01', 1.06, 0.53, 0.08, mono({ fontSize: 26, color: '#C6F432', pill: { color: '#111111', padding: 10 } })),
        g.text('caption', '02', 1.84, 0.41, 0.08, mono({ fontSize: 26, color: '#C6F432', pill: { color: '#111111', padding: 10 } })),
        g.text('caption', '03', 1.56, 0.92, 0.08, mono({ fontSize: 26, color: '#C6F432', pill: { color: '#111111', padding: 10 } })),
        rotate(g.text('caption', 'unfiltered\n(mostly)', 2.33, 0.8, 0.5, { fontFamily: 'Permanent Marker', fontSize: 54, color: '#ffffff', align: 'left', lineHeight: 1.05 }), -4),
        rotate(g.text('caption', 'context not included', 3.0, 0.42, 0.8, { fontFamily: 'Permanent Marker', fontSize: 56, color: '#0047FF', align: 'left' }), -3),
        g.text('headline', "THAT'S\nTHE DUMP.", 4.08, 0.06, 0.86, { fontSize: 170, color: '#111111', align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'OCT · CAMERA ROLL CLEARED', 4.1, 0.34, 0.6, mono({ fontSize: 24, color: '#111111', align: 'left' })),
        g.sticker('scribbles-circle', 3.42, 0.02, 0.5, 6, '#FF4F1F'),
        g.sticker('scribbles-curved-arrow', 0.58, 0.44, 0.16, -20, '#111111'),
        g.sticker('retro-checker-tile', 4.72, 0.4, 0.2, 8),
        g.sticker('retro-sparkle-burst', 2.84, 0.04, 0.14, 0, '#C6F432'),
        g.sticker('labels-tag-round', 1.2, 0.08, 0.26, -12, '#FF4F1F'),
        rotate(g.text('caption', 'RANDOM', 1.24, 0.15, 0.2, mono({ fontSize: 30, color: '#ffffff' })), -12),
        g.sticker('arrow-right', 0.26, 0.875, 0.08, 0, '#111111'),
      ],
    }
  }),
}

const recentWorks: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/431.jpg', 'photo-dump/42.jpg', 'photo-dump/691.jpg', 'photo-dump/859.jpg', 'year-recap/401.jpg', 'photo-dump/882.jpg', 'photo-dump/454.jpg', 'photo-dump/103.jpg'],
  ...designed({ id: 'photo-dump-recent-works', name: 'Recent works', tags: ['photo-dump', 'editorial'], slots: 8, slides: 6 }, (g) => {
    const matte = { frame: 'matte' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, filter: 'matte' as const }
    const placard = (x: number, y: number, w: number, text: string, sold = false) => [
      g.shape('rect', x, y, w, 0.038, '#FFFFFF'),
      g.text('caption', text, x + 0.012, y + 0.008, w - 0.024, { fontSize: 23, color: '#141414', align: 'left' }),
      ...(sold ? [circle(g, x + w - 0.04, y + 0.009, 0.02, '#B23A48')] : []),
    ]
    return {
      background: texture('linen', ['#EDEAE4', '#E1DCD2'], 5),
      slots: [
        g.slot(0.08, 0.5, 0.46, 0.34, matte),
        g.slot(0.7, 0.24, 0.6, 0.46, matte),
        g.slot(1.44, 0.2, 0.34, 0.3, matte),
        g.slot(1.84, 0.56, 0.32, 0.28, matte),
        g.slot(2.62, 0.16, 0.74, 0.58, matte),
        g.slot(3.5, 0.28, 0.3, 0.38, matte),
        g.slot(3.9, 0.58, 0.3, 0.24, matte),
        g.slot(4.72, 0.36, 0.56, 0.36, matte),
      ],
      underlay: [g.shape('rect', 0, 0.05, 6, 0.003, '#141414')],
      decorations: [
        g.text('headline', 'Recent\nWorks', 0.08, 0.09, 0.84, { fontFamily: 'DM Serif Display', fontSize: 170, color: '#141414', align: 'left', uppercase: false, lineHeight: 0.98, shadow: null }),
        g.text('caption', 'Alex Rivera, October 2026', 0.09, 0.4, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 40, color: '#141414', align: 'left' }),
        ...placard(0.08, 0.87, 0.36, 'No. 1 — Tuesday, 8:02am'),
        ...placard(0.7, 0.73, 0.38, 'No. 2 — Mixed feelings', true),
        ...placard(1.44, 0.53, 0.34, 'No. 3 — Study in beige'),
        ...placard(1.84, 0.87, 0.34, 'No. 4 — Untitled (blurry)', true),
        ...placard(2.62, 0.77, 0.42, 'No. 5 — Main character energy'),
        ...placard(3.5, 0.69, 0.3, 'No. 6 — Tea break'),
        ...placard(3.9, 0.85, 0.34, 'No. 7 — Borrowed light', true),
        ...placard(4.72, 0.75, 0.4, 'No. 8 — Sunday, unbothered'),
        g.text('caption', 'ROOM 2\nTHE WEEKEND\nCOLLECTION', 4.28, 0.14, 0.4, { fontSize: 24, fontWeight: 700, color: '#141414', align: 'left', letterSpacing: 6, lineHeight: 1.5 }),
        g.shape('rect', 4.28, 0.3, 0.06, 0.003, '#B23A48'),
        g.text('caption', 'ENTER →', 0.62, 0.92, 0.3, { fontSize: 24, fontWeight: 700, color: '#141414', align: 'right', letterSpacing: 6 }),
        g.text('headline', 'Exhibition\ncloses 31.10', 5.32, 0.09, 0.62, { fontFamily: 'DM Serif Display', fontSize: 92, color: '#141414', align: 'left', uppercase: false, lineHeight: 1.05, shadow: null }),
        g.text('caption', 'No refunds.', 5.34, 0.78, 0.5, { fontFamily: 'Lora', italic: true, fontSize: 44, color: '#141414', align: 'left' }),
        g.sticker('labels-stamp-solid', 5.62, 0.82, 0.26, 8, '#B23A48'),
        rotate(g.text('caption', 'SOLD\nOUT', 5.66, 0.86, 0.18, { fontSize: 30, fontWeight: 700, color: '#ffffff', letterSpacing: 4, lineHeight: 1.1 }), 8),
        g.sticker('frame-corners', 2.56, 0.12, 0.1, 0, '#B23A48'),
      ],
    }
  }),
}

const fridgeDoor: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/823.jpg', 'photo-dump/859.jpg', 'photo-dump/431.jpg', 'photo-dump/103.jpg', 'photo-dump/163.jpg', 'photo-dump/691.jpg', 'summer/64.jpg', 'photo-dump/454.jpg', 'photo-dump/797.jpg', 'photo-dump/882.jpg', 'photo-dump/42.jpg', 'friends/596.jpg'],
  ...designed({ id: 'photo-dump-fridge-door', name: 'Fridge door', tags: ['photo-dump', 'scrapbook'], slots: 12, slides: 6 }, (g) => {
    const warm = { filter: 'warm' as const }
    const pol = { ...POLAROID, ...warm }
    const print = { ...PRINT, ...warm }
    const rip = (seed: number) => ({ ...torn(seed), ...warm })
    const note = (id: string, x: number, y: number, rot: number, text: string) => [
      g.sticker(id, x, y, 0.3, rot),
      rotate(g.text('handwritten', text, x + 0.03, y + 0.075, 0.24, { fontSize: 54, color: '#2D2A32', lineHeight: 1 }), rot),
    ]
    return {
      background: texture('plaster', ['#BDEFE6', '#A8E2D7'], 4),
      slots: [
        g.slot(0.1, 0.38, 0.62, 0.5, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...warm }, -2),
        g.slot(0.8, 0.44, 0.38, 0.3, pol, 6),
        g.slot(1.3, 0.5, 0.42, 0.34, rip(3), -3),
        g.slot(1.78, 0.08, 0.4, 0.32, print, -5),
        g.slot(2.28, 0.44, 0.44, 0.32, pol, 3),
        g.slot(2.3, 0.8, 0.3, 0.17, rip(8), -6),
        g.slot(2.8, 0.58, 0.4, 0.32, pol, -4),
        g.slot(3.3, 0.16, 0.42, 0.36, rip(5), 4),
        g.slot(3.8, 0.1, 0.4, 0.32, print, 7),
        g.slot(4.28, 0.42, 0.42, 0.38, pol, -3),
        g.slot(4.8, 0.58, 0.4, 0.3, print, 5),
        g.slot(5.4, 0.1, 0.42, 0.32, rip(11), -4),
      ],
      decorations: [
        rotate(g.text('headline', 'camera roll\nclean-out', 0.06, 0.05, 0.9, { fontFamily: 'Permanent Marker', fontSize: 150, color: '#FF8FAB', uppercase: false, align: 'left', lineHeight: 1.02, stroke: { color: '#2D2A32', width: 6 }, shadow: { color: '#2D2A32', blur: 0, offsetX: 6, offsetY: 6 } }), -3),
        g.text('caption', 'swipe, no judgement →', 0.44, 0.92, 0.5, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#F7F3EA', pill: { color: '#2D2A32', padding: 14 } }),
        g.tape(0.41, 0.375, -4),
        g.tape(1.0, 0.43, 8),
        g.tape(2.5, 0.43, -6),
        g.tape(4.5, 0.41, 5),
        ...note('scraps-sticky-pink', 1.18, 0.12, -5, 'why is\nthis here'),
        ...note('scraps-sticky-mint', 3.34, 0.62, 4, 'core\nmemory'),
        ...note('scraps-sticky-yellow', 4.32, 0.08, -3, 'no notes'),
        g.sticker('scraps-paper-clip', 1.92, 0.04, 0.1, 10, '#7BDFF2'),
        g.sticker('scraps-paper-clip', 3.46, 0.12, 0.1, -8, '#FF8FAB'),
        circle(g, 2.94, 0.6, 0.06, '#7BDFF2'),
        circle(g, 3.96, 0.1, 0.06, '#F6D55C'),
        circle(g, 4.96, 0.6, 0.06, '#FF8FAB'),
        circle(g, 5.58, 0.1, 0.06, '#7BDFF2'),
        g.sticker('retro-cherry', 2.62, 0.1, 0.16, -10),
        g.sticker('retro-smiley', 0.74, 0.8, 0.14, 12),
        g.sticker('washi-dots-blush', 1.72, 0.86, 0.3, -6),
        rotate(g.text('headline', "that's all,\nfolks", 5.2, 0.5, 0.76, { fontFamily: 'Permanent Marker', fontSize: 124, color: '#FF8FAB', uppercase: false, align: 'left', lineHeight: 1.02, stroke: { color: '#2D2A32', width: 5 }, shadow: { color: '#2D2A32', blur: 0, offsetX: 5, offsetY: 5 } }), -3),
        g.sticker('scraps-notebook-lined', 5.46, 0.72, 0.36, 4),
        rotate(g.text('handwritten', '[ ] post this ✓', 5.5, 0.8, 0.32, { fontSize: 44, color: '#2D2A32', align: 'left' }), 4),
      ],
    }
  }),
}

const afterDark: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/797.jpg', 'new-year/274.jpg', 'new-year/660.jpg', 'concert/158.jpg', 'new-year/579.jpg', 'new-year/1079.jpg', 'concert/452.jpg', 'new-year/799.jpg'],
  ...designed({ id: 'photo-dump-after-dark', name: 'After dark', tags: ['photo-dump', 'neon'], slots: 8, slides: 4 }, (g) => {
    const glow = (color: string) => ({ color, blur: 34, offsetX: 0, offsetY: 0 })
    const neon = (color: string) => ({ frame: 'keyline' as const, borderColor: color, shadow: glow(color), filter: 'cool' as const })
    const pink = neon('#FF2BD6')
    const cyan = neon('#00F0FF')
    return {
      background: gradient(0, [0, '#0B0221'], [0.5, '#1E0548'], [1, '#06132F']),
      slots: [
        g.slot(0.08, 0.6, 0.5, 0.32, pink),
        g.slot(0.7, 0.1, 0.56, 0.4, cyan, 2),
        g.slot(1.06, 0.64, 0.4, 0.28, cyan, -2),
        g.slot(1.5, 0.08, 0.4, 0.46, pink, 1),
        g.slot(1.82, 0.6, 0.52, 0.34, cyan, -1),
        g.slot(2.42, 0.36, 0.4, 0.5, pink, 2),
        g.slot(2.88, 0.08, 0.5, 0.34, cyan, -2),
        g.slot(3.44, 0.08, 0.46, 0.36, pink, 1),
      ],
      underlay: [g.shape('rect', 0, 0.965, 4, 0.006, '#FF2BD6'), g.shape('rect', 0, 0.03, 4, 0.004, '#00F0FF')],
      decorations: [
        g.text('handwritten', 'camera roll,', 0.07, 0.05, 0.6, { fontFamily: 'Pacifico', fontSize: 72, color: '#00F0FF', align: 'left', shadow: glow('#00F0FF') }),
        g.text('headline', 'AFTER\nDARK', 0.06, 0.14, 0.66, { fontFamily: 'Bebas Neue', fontSize: 300, color: '#FFF4FD', align: 'left', lineHeight: 0.88, shadow: glow('#FF2BD6') }),
        g.text('caption', 'SWIPE →', 0.66, 0.88, 0.24, mono({ color: '#0B0221', pill: { color: '#F5FF3B', padding: 14 } })),
        g.text('handwritten', 'who took this?', 1.04, 0.54, 0.44, { fontFamily: 'Pacifico', fontSize: 50, color: '#F5FF3B', shadow: glow('#F5FF3B') }),
        g.text('headline', 'LOW BATTERY,\nHIGH SPIRITS', 2.06, 0.06, 0.76, { fontFamily: 'Bebas Neue', fontSize: 112, color: '#F5FF3B', align: 'left', lineHeight: 0.95, shadow: glow('#F5FF3B') }),
        g.text('caption', '02:47 AM', 2.44, 0.885, 0.26, mono({ fontSize: 26, color: '#00F0FF', pill: { color: 'rgba(0,240,255,0.14)', padding: 12 } })),
        g.text('headline', 'LIGHTS\nOUT.', 3.08, 0.5, 0.86, { fontFamily: 'Bebas Neue', fontSize: 230, color: '#FFF4FD', align: 'left', lineHeight: 0.88, shadow: glow('#FF2BD6') }),
        g.text('handwritten', 'see you after dark', 3.1, 0.88, 0.8, { fontFamily: 'Pacifico', fontSize: 54, color: '#00F0FF', align: 'left', shadow: glow('#00F0FF') }),
        g.sticker('ph-moon-stars', 0.62, 0.4, 0.14, -8, '#F5FF3B'),
        g.sticker('ph-lightning', 1.9, 0.48, 0.12, 12, '#00F0FF'),
        g.sticker('twinkle', 2.88, 0.46, 0.08, 0, '#FF2BD6'),
        g.sticker('twinkle', 1.36, 0.02, 0.06, 0, '#00F0FF'),
        g.sticker('ph-star-four', 3.8, 0.56, 0.1, 10, '#F5FF3B'),
      ],
    }
  }),
}

const dumpZip: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/823.jpg', 'photo-dump/859.jpg', 'year-recap/639.jpg', 'photo-dump/163.jpg', 'summer/824.jpg', 'photo-dump/691.jpg', 'year-recap/816.jpg', 'photo-dump/454.jpg', 'summer/64.jpg', 'year-recap/401.jpg'],
  ...designed({ id: 'photo-dump-dump-zip', name: 'Dump.zip', tags: ['photo-dump', 'y2k'], slots: 10, slides: 5 }, (g) => {
    const ink = '#2A1E5C'
    const bar = '#3A2BFF'
    const vivid = { filter: 'vivid' as const, cornerRadius: 6 }
    const win = (x: number, y: number, w: number, h: number) => [
      g.shape('rect', x + 0.012, y + 0.01, w, h, ink, 0, { cornerRadius: 16 }),
      g.shape('rect', x, y, w, h, '#F6F4FF', 0, { cornerRadius: 16, stroke: { color: ink, width: 4 } }),
      g.shape('rect', x, y, w, 0.05, bar, 0, { cornerRadius: 16, stroke: { color: ink, width: 4 } }),
    ]
    const label = (x: number, y: number, title: string) => g.text('caption', title, x + 0.03, y + 0.011, 0.4, mono({ fontSize: 22, color: '#ffffff', align: 'left' }))
    const dots = (x: number, y: number, w: number) => [circle(g, x + w - 0.13, y + 0.014, 0.025, '#FF5FA2'), circle(g, x + w - 0.095, y + 0.014, 0.025, '#C8FF4D'), circle(g, x + w - 0.06, y + 0.014, 0.025, '#ffffff')]
    const W: [number, number, number, number, string][] = [
      [0.08, 0.5, 0.6, 0.44, 'IMG_4821.JPG'],
      [0.78, 0.12, 0.5, 0.36, 'IMG_4822.JPG'],
      [1.36, 0.06, 0.46, 0.38, 'no_context.png'],
      [1.82, 0.56, 0.42, 0.34, 'dont_open.jpg'],
      [2.3, 0.08, 0.48, 0.34, 'IMG_5003.HEIC'],
      [2.36, 0.58, 0.32, 0.3, 'blurry.jpg'],
      [2.82, 0.44, 0.46, 0.36, 'IMG_5101.JPG'],
      [3.36, 0.06, 0.42, 0.34, 'mood.jpg'],
      [3.4, 0.6, 0.36, 0.3, 'IMG_5230.JPG'],
      [3.84, 0.28, 0.42, 0.36, 'final_final.jpg'],
    ]
    return {
      background: texture('mesh', ['#A9B8FF', '#F0B8FF', '#D6FF6B'], 7),
      slots: W.map(([x, y, w, h]) => g.slot(x + 0.014, y + 0.062, w - 0.028, h - 0.074, vivid)),
      underlay: [
        ...W.flatMap(([x, y, w, h]) => win(x, y, w, h)),
        g.shape('rect', 1.12, 0.58, 0.64, 0.25, '#F6F4FF', 0, { cornerRadius: 16, stroke: { color: ink, width: 4 } }),
        g.shape('rect', 1.12, 0.58, 0.64, 0.05, '#FF5FA2', 0, { cornerRadius: 16, stroke: { color: ink, width: 4 } }),
        g.shape('rect', 4.12, 0.66, 0.76, 0.06, '#F6F4FF', 0, { cornerRadius: 30, stroke: { color: ink, width: 4 } }),
        g.shape('rect', 4.135, 0.672, 0.73, 0.036, '#3A2BFF', 0, { cornerRadius: 22 }),
      ],
      decorations: [
        ...W.flatMap(([x, y, w, , title]) => [label(x, y, title), ...dots(x, y, w)]),
        g.text('headline', 'dump\n.zip', 0.06, 0.05, 0.66, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 200, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.86, stroke: { color: ink, width: 8 }, shadow: { color: '#3A2BFF', blur: 0, offsetX: 10, offsetY: 10 } }),
        g.text('caption', 'loading memories… 12%', 0.08, 0.44, 0.5, mono({ fontSize: 24, color: '#ffffff', pill: { color: ink, padding: 12 } })),
        g.text('caption', 'post all 10 photos?', 1.15, 0.65, 0.58, mono({ fontSize: 28, color: ink })),
        g.text('caption', 'YES', 1.2, 0.73, 0.2, mono({ fontSize: 26, color: ink, pill: { color: '#C8FF4D', padding: 12 } })),
        g.text('caption', 'ALSO YES', 1.46, 0.73, 0.26, mono({ fontSize: 26, color: '#ffffff', pill: { color: '#3A2BFF', padding: 12 } })),
        g.text('caption', 'warning!', 1.15, 0.592, 0.3, mono({ fontSize: 22, color: '#ffffff', align: 'left' })),
        g.text('headline', 'upload\ncomplete', 4.1, 0.08, 0.86, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 150, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.92, stroke: { color: ink, width: 6 }, shadow: { color: '#3A2BFF', blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', '100% · 0 regrets', 4.12, 0.75, 0.5, mono({ fontSize: 28, color: ink, align: 'left' })),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, mono({ color: '#ffffff', pill: { color: '#3A2BFF', padding: 14 } })),
        g.sticker('retro-chrome-sparkle', 0.52, 0.3, 0.14, 10),
        g.sticker('retro-y2k-star', 2.0, 0.42, 0.12, -10),
        g.sticker('retro-orb', 3.0, 0.1, 0.16, 0),
        g.sticker('retro-chrome-sparkle', 4.66, 0.82, 0.18, -8),
        g.sticker('ph-hand-pointing', 1.6, 0.8, 0.09, -20, ink),
        g.sticker('retro-y2k-star', 4.3, 0.86, 0.1, 14),
      ],
    }
  }),
}

const farOut: Idea = {
  occasion: 'photo-dump',
  samples: ['summer/778.jpg', 'summer/517.jpg', 'photo-dump/103.jpg', 'summer/646.jpg', 'year-recap/174.jpg', 'summer/824.jpg'],
  ...designed({ id: 'photo-dump-far-out', name: 'Far out', tags: ['photo-dump', 'retro'], slots: 6, slides: 3 }, (g) => {
    const vin = { filter: 'vintage' as const, shadow: SOFT_SHADOW }
    const brown = '#5A2A12'
    return {
      background: gradient(90, [0, '#FBEBD0'], [0.47, '#FBEBD0'], [0.47, '#F4A300'], [0.53, '#F4A300'], [0.53, '#E85D1F'], [0.59, '#E85D1F'], [0.59, '#B8361E'], [0.65, '#B8361E'], [0.65, brown], [0.71, brown], [0.71, '#FBEBD0'], [1, '#FBEBD0']),
      slots: [
        g.slot(0.44, 0.4, 0.44, 0.54, { ...ARCH, ...vin, frame: 'keyline', borderColor: '#FBEBD0' }),
        g.square(0.84, 0.06, 0.32, { ...ELLIPSE, ...vin }),
        g.slot(1.22, 0.1, 0.36, 0.3, { ...blob(4), ...vin }, -4),
        g.slot(1.3, 0.4, 0.4, 0.52, { ...ARCH, ...vin, frame: 'keyline', borderColor: '#FBEBD0' }),
        g.slot(1.8, 0.58, 0.44, 0.34, { ...round(40), ...vin, frame: 'keyline', borderColor: '#FBEBD0' }, 3),
        g.square(2.42, 0.08, 0.36, { ...ELLIPSE, ...vin }),
      ],
      underlay: [g.sticker('retro-sunburst', 0.74, -0.02, 0.5, 0, '#F4A300')],
      decorations: [
        g.text('headline', 'far\nout.', 0.07, 0.03, 0.8, { fontFamily: 'Abril Fatface', fontSize: 250, color: brown, align: 'left', uppercase: false, lineHeight: 0.92, shadow: { color: '#F4A300', blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('handwritten', 'the october dump', 0.07, 0.76, 0.36, { fontFamily: 'Pacifico', fontSize: 44, color: '#FBEBD0', pill: { color: '#B8361E', padding: 16 } }),
        g.text('caption', 'SWIPE →', 0.72, 0.93, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: '#FBEBD0', pill: { color: brown, padding: 12 } }),
        rotate(g.text('handwritten', 'good vibes,\nmostly', 1.62, 0.12, 0.44, { fontFamily: 'Pacifico', fontSize: 58, color: '#B8361E', lineHeight: 1.15 }), -6),
        g.text('headline', 'keep on\ndumpin’', 2.3, 0.73, 0.66, { fontFamily: 'Abril Fatface', fontSize: 130, color: brown, align: 'left', uppercase: false, lineHeight: 0.95, shadow: { color: '#F4A300', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'PEACE · LOVE · 4,812 PHOTOS', 2.3, 0.405, 0.66, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 5, color: brown, align: 'left' }),
        g.sticker('retro-daisy', 0.36, 0.84, 0.16, 12),
        g.sticker('retro-smiley-flower', 1.06, 0.44, 0.15, -10),
        g.sticker('retro-flower-power', 1.96, 0.36, 0.14, 8),
        g.sticker('retro-rainbow-wave', 2.08, 0.08, 0.24, -6),
        g.sticker('retro-daisy', 1.66, 0.9, 0.1, -14),
      ],
    }
  }),
}

const receipts: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/431.jpg', 'photo-dump/859.jpg', 'photo-dump/163.jpg', 'photo-dump/42.jpg', 'photo-dump/882.jpg', 'photo-dump/691.jpg', 'food/1060.jpg'],
  ...designed({ id: 'photo-dump-the-receipts', name: 'The receipts', tags: ['photo-dump', 'stationery'], slots: 7, slides: 4 }, (g) => {
    const ink = '#1B1B1B'
    const red = '#E63946'
    const pic = { frame: 'line' as const, borderColor: ink, filter: 'fade' as const }
    const m = (text: string, x: number, y: number, w: number, over: Record<string, unknown> = {}) => g.text('caption', text, x, y, w, mono({ fontSize: 26, fontWeight: 400, color: ink, align: 'left', lineHeight: 1.6, ...over }))
    const dash = (x: number, y: number, w: number) => g.text('caption', '- '.repeat(Math.floor((w * 1080) / 27)), x, y, w, mono({ fontSize: 22, fontWeight: 400, color: ink, align: 'left' }))
    const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2]
    let bx = 3.3
    const barcode = bars.map((b, i) => {
      const w = b * 0.0055
      const r = g.shape('rect', bx, 0.74, w, 0.09, i % 2 ? 'rgba(0,0,0,0)' : ink)
      bx += w + 0.004
      return r
    })
    return {
      background: sky('oak_veneer_01', 0.1),
      slots: [
        g.slot(0.12, 0.6, 0.5, 0.29, pic, -2),
        g.slot(0.72, 0.56, 0.48, 0.34, pic, 3),
        g.slot(1.28, 0.4, 0.42, 0.33, pic, -2),
        g.slot(1.8, 0.6, 0.44, 0.31, pic, -4),
        g.slot(2.34, 0.08, 0.5, 0.38, pic, 3),
        g.slot(2.82, 0.62, 0.42, 0.29, pic, 4),
        g.slot(3.4, 0.38, 0.42, 0.3, pic, -2),
      ],
      underlay: [g.shape('paper', 0.05, 0.04, 3.9, 0.92, '#FFFDF6')],
      decorations: [
        g.text('headline', 'HERE ARE\nTHE\nRECEIPTS', 0.12, 0.08, 0.8, { fontSize: 180, color: ink, align: 'left', lineHeight: 0.96, shadow: null }),
        m('ORDER #1031 · OCT 2026\nTABLE FOR ONE', 0.13, 0.48, 0.6, { fontSize: 24, lineHeight: 1.4 }),
        g.text('caption', 'ITEMISED →', 0.66, 0.925, 0.26, mono({ fontSize: 26, color: '#FFFDF6', pill: { color: ink, padding: 12 } })),
        m('1x  LATTE ART ........ 4.50\n3x  BLURRY SELFIE ..... FREE\n1x  RED DOOR (WHY) .... 0.00\n2x  GOLDEN HOUR ...... 12.00\n1x  NAP ............. PRICELESS', 1.28, 0.08, 0.68, { fontSize: 30 }),
        dash(1.28, 0.33, 0.68),
        rotate(g.text('handwritten', 'worth it', 1.74, 0.42, 0.24, { fontFamily: 'Permanent Marker', fontSize: 48, color: red }), -8),
        m('SUBTOTAL ......... 7 PICS\nFILTERS .......... SOME*\nREGRETS .......... 0.00', 2.32, 0.5, 0.5, { fontSize: 24 }),
        dash(2.32, 0.65, 0.5),
        g.text('caption', 'TOTAL: ONE GOOD MONTH', 2.32, 0.69, 0.48, mono({ fontSize: 26, color: ink, align: 'left' })),
        g.text('headline', 'THANK YOU,\nCOME AGAIN', 3.3, 0.08, 0.64, { fontSize: 130, color: ink, align: 'left', lineHeight: 0.98, shadow: null }),
        m('*filters were absolutely used', 3.3, 0.86, 0.62, { fontSize: 22 }),
        ...barcode,
        g.sticker('labels-stamp-solid', 3.66, 0.66, 0.24, -12, red),
        rotate(g.text('caption', 'PAID IN\nFULL', 3.68, 0.736, 0.2, mono({ fontSize: 22, color: '#ffffff', lineHeight: 1.1 })), -12),
        g.tape(0.96, 0.555, -6),
        g.tape(1.98, 0.6, 5),
        g.tape(3.04, 0.62, -4),
        g.sticker('scraps-coffee-ring', 0.6, 0.02, 0.3, 0, 'rgba(120,72,32,0.5)'),
        g.sticker('scribbles-underline', 2.3, 0.575, 0.42, -2, red),
      ],
    }
  }),
}

const looseEnds: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/823.jpg', 'photo-dump/42.jpg', 'photo-dump/859.jpg', 'photo-dump/691.jpg', 'photo-dump/454.jpg', 'city-break/234.jpg', 'photo-dump/797.jpg', 'photo-dump/163.jpg', 'photo-dump/103.jpg', 'city-break/376.jpg', 'photo-dump/431.jpg', 'photo-dump/882.jpg'],
  ...designed({ id: 'photo-dump-loose-ends', name: 'Loose ends', tags: ['photo-dump', 'monochrome'], slots: 12, slides: 7 }, (g) => {
    const ink = '#141414'
    const red = '#FF2A1F'
    const bw = { ...PRINT, filter: 'bw' as const }
    const P: [number, number, number, number, number][] = [
      [0.1, 0.56, 0.5, 0.36, -2],
      [0.74, 0.1, 0.54, 0.34, 2],
      [1.42, 0.12, 0.36, 0.3, -3],
      [1.82, 0.58, 0.4, 0.3, 3],
      [2.3, 0.56, 0.46, 0.36, -2],
      [2.84, 0.08, 0.44, 0.36, 3],
      [3.42, 0.12, 0.34, 0.28, -3],
      [3.82, 0.58, 0.46, 0.32, 2],
      [4.42, 0.6, 0.34, 0.28, -3],
      [4.78, 0.1, 0.48, 0.34, 2],
      [5.3, 0.6, 0.36, 0.3, -2],
      [5.8, 0.56, 0.42, 0.34, 3],
    ]
    return {
      background: gradient(0, [0, '#F2F0EB'], [1, '#E5E2DA']),
      slots: P.map(([x, y, w, h, r]) => g.slot(x, y, w, h, bw, r)),
      underlay: [g.shape('rect', 0, 0.498, 6.74, 0.006, red)],
      decorations: [
        ...P.map(([x, y, , h], i) => g.text('caption', String(i + 1).padStart(2, '0'), x, y < 0.5 ? y + h + 0.012 : y - 0.04, 0.1, mono({ fontSize: 24, color: red, align: 'left' }))),
        ...P.map(([x, y, w, h]) => circle(g, x + w / 2 - 0.012, y < 0.5 ? y + h - 0.01 : y - 0.006, 0.024, red)),
        g.text('headline', 'LOOSE\nENDS.', 0.06, 0.05, 0.66, { fontFamily: 'Bebas Neue', fontSize: 300, color: ink, align: 'left', lineHeight: 0.84, shadow: null }),
        g.text('caption', 'A PHOTO DUMP\nIN 12 PARTS', 0.08, 0.93, 0.4, mono({ fontSize: 22, color: ink, align: 'left', lineHeight: 1.3 })),
        g.text('caption', 'FOLLOW THE THREAD →', 0.62, 0.94, 0.32, mono({ fontSize: 22, color: '#ffffff', pill: { color: red, padding: 12 } })),
        g.text('headline', 'NO THOUGHTS,\nJUST PHOTOS', 2.02, 0.1, 0.78, { fontFamily: 'Bebas Neue', fontSize: 120, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('headline', 'CONTEXT:\nNOT FOUND', 5.3, 0.1, 0.68, { fontFamily: 'Bebas Neue', fontSize: 150, color: red, align: 'left', lineHeight: 0.9, shadow: null }),
        g.text('handwritten', 'probably fine', 1.06, 0.7, 0.5, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 80, color: ink }),
        g.text('handwritten', 'this was\na moment', 3.1, 0.66, 0.6, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 80, lineHeight: 1, color: ink }),
        g.text('headline', 'TIED\nUP.', 6.28, 0.06, 0.66, { fontFamily: 'Bebas Neue', fontSize: 300, color: ink, align: 'left', lineHeight: 0.84, shadow: null }),
        g.text('caption', 'SEE YOU NEXT DUMP', 6.3, 0.9, 0.6, mono({ fontSize: 28, color: ink, align: 'left', letterSpacing: 4 })),
        g.sticker('scribbles-swirl', 6.62, 0.4, 0.22, 0, red),
        g.sticker('scribbles-asterisk', 0.66, 0.38, 0.08, 0, red),
      ],
    }
  }),
}

const coverStory: Idea = {
  occasion: 'photo-dump',
  samples: ['photo-dump/823.jpg', 'photo-dump/431.jpg', 'year-recap/791.jpg', 'photo-dump/859.jpg', 'photo-dump/103.jpg', 'year-recap/639.jpg'],
  ...designed({ id: 'photo-dump-cover-story', name: 'Cover story', tags: ['photo-dump', 'magazine'], slots: 6, slides: 4 }, (g) => {
    const ink = '#160F29'
    const pink = '#FF2D6F'
    const viv = { filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...viv }
    const line = (n: string, title: string, x: number, y: number) => [
      g.text('headline', n, x, y, 0.16, { fontFamily: 'Abril Fatface', fontSize: 84, color: pink, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', title, x + 0.17, y + 0.018, 0.5, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.15 }),
    ]
    const cover = { color: ink, padding: 12 }
    return {
      background: solid('#FFE45C'),
      slots: [
        g.slot(0, 0, 1.24, 1, { ...viv }),
        g.slot(1.32, 0.62, 0.4, 0.3, card, -3),
        g.slot(1.78, 0.42, 0.5, 0.48, card, 2),
        g.slot(2.36, 0.4, 0.36, 0.48, card, -2),
        g.slot(2.8, 0.6, 0.46, 0.32, card, 3),
        g.slot(3.34, 0.06, 0.58, 0.42, card, -2),
      ],
      underlay: [g.shape('rect', 1.24, 0, 0.014, 1, pink)],
      decorations: [
        g.text('headline', 'DUMP', 0.04, 0.0, 0.92, { fontFamily: 'Abril Fatface', fontSize: 330, color: '#ffffff', lineHeight: 1, shadow: { color: 'rgba(22,15,41,0.45)', blur: 24, offsetX: 0, offsetY: 6 } }),
        g.text('caption', 'ISSUE 10 · OCTOBER 2026 · FREE', 0.1, 0.25, 0.8, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 6, color: '#ffffff', shadow: { color: 'rgba(0,0,0,0.6)', blur: 8, offsetX: 0, offsetY: 2 } }),
        g.text('caption', 'EXCLUSIVE', 0.07, 0.4, 0.24, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: ink, pill: { color: '#FFE45C', padding: 12 } }),
        g.text('caption', 'Inside my\ncamera roll', 0.07, 0.46, 0.4, { fontFamily: 'Montserrat', fontSize: 40, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.15, pill: cover }),
        g.text('caption', '31 days, 0 plans', 0.07, 0.62, 0.4, { fontFamily: 'Montserrat', fontSize: 34, fontWeight: 700, color: '#FFE45C', align: 'left', pill: cover }),
        g.text('caption', 'The latte\nthat changed\neverything', 0.6, 0.66, 0.34, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 44, color: '#ffffff', align: 'right', lineHeight: 1.1, shadow: { color: 'rgba(0,0,0,0.7)', blur: 12, offsetX: 0, offsetY: 2 } }),
        g.text('caption', 'TURN THE PAGE →', 0.07, 0.9, 0.34, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 3, color: '#ffffff', pill: { color: pink, padding: 14 } }),
        g.text('headline', 'Contents', 1.32, 0.06, 0.62, { fontFamily: 'Abril Fatface', fontSize: 120, color: ink, align: 'left', uppercase: false, shadow: null }),
        ...line('04', 'The coffee\nchronicles', 1.32, 0.2),
        ...line('12', 'Doors I have\nknown and loved', 1.32, 0.3),
        ...line('27', 'Sky, again.\nA retrospective', 1.32, 0.4),
        g.text('headline', '“I regret\nnothing.”', 2.3, 0.06, 0.66, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 100, color: ink, align: 'left', uppercase: false, lineHeight: 1.05, shadow: null }),
        g.text('caption', '— me, at 2am, posting this', 2.32, 0.28, 0.6, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: ink, align: 'left' }),
        g.text('headline', 'Next issue:\nNovember', 3.3, 0.56, 0.66, { fontFamily: 'Abril Fatface', fontSize: 110, color: ink, align: 'left', uppercase: false, lineHeight: 1.02, shadow: null }),
        g.text('caption', 'on stands whenever I feel like it', 3.32, 0.8, 0.62, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#ffffff', align: 'left', pill: { color: pink, padding: 12 } }),
        g.sticker('labels-seal-starburst', 0.68, 0.36, 0.26, 10, pink),
        rotate(g.text('caption', 'NEW!\nUNSEEN', 0.71, 0.425, 0.2, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: '#ffffff', lineHeight: 1.05 }), 10),
        g.sticker('retro-sparkle-burst', 3.86, 0.86, 0.12, 0, pink),
        g.sticker('scribbles-heart', 2.86, 0.4, 0.14, 8, pink),
      ],
    }
  }),
}

export const IDEAS: Idea[] = [contactSheet, recentWorks, fridgeDoor, afterDark, dumpZip, farOut, receipts, looseEnds, coverStory]

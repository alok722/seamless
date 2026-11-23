# Design template DSL and renderer reference

Source: `src/templates/designed/dsl.ts`, rendering in `src/render/draw.ts`, model types in `src/model/types.ts`. If anything here disagrees with the code, the code wins — fix this file.

## Contents
1. Coordinates
2. `designed()` and layers
3. Photo slots and slot styles
4. Text
5. Stickers
6. Shapes
7. Backgrounds
8. Renderer limits (read this)
9. Faking it — recipes for missing features
10. Small helpers worth copying

## 1. Coordinates

- **x** is in **slide widths** from the left edge of the canvas: `0` … `slides`. Cuts sit at integers. `x 0.7, w 0.6` straddles the 1|2 cut.
- **y** and **h** are **fractions of the canvas height** (0 top, 1 bottom).
- Sizes for `g.square` and stickers are fractions of a slide width / of min(slide width, height).
- Designs are authored at their own `slides`; if a user re-lays out at another slide count, x is scaled proportionally. Always design for the declared count.
- Instagram's profile grid crops each slide to 3:4 (~3% off each side): keep slide-1 headlines ≥ 0.06 from the outer edges.

## 2. `designed()` and layers

```ts
designed({ id, name, tags, slots, slides }, (g) => ({
  background,          // Background (required)
  underlay?: Item[],   // shapes/paper BELOW photos (colour blocks, cards, stripes, waterlines)
  slots: SlotRect[],   // photo frames, length must equal `slots`
  decorations?: Item[] // text, stickers, tape, strips ABOVE photos
}))
```
Draw order: background → underlay (in order) → slots (in order) → decorations (in order). Later items sit on top. Stickers can go in underlay too if they must sit below photos. A slot that would sit as a thin sliver (<40 px) across a cut is auto-trimmed; slots are nudged back inside the canvas.

## 3. Photo slots

- `g.slot(x, y, w, h, style?, rotation?)` — rectangle frame.
- `g.square(x, y, size, style?, rotation?)` — square; side = `size` slide widths, capped at 0.88 × height.
- Rotation is degrees around the slot's centre. Scrapbook range ±2°–±9°; 0° everywhere looks templated; >12° looks messy.

`style` is `Partial<SlotStyle>`:

| Field | Values |
|---|---|
| `frame` | `none`, `print`, `polaroid`, `keyline`, `line`, `film`, `filmstrip`, `tape`, `matte`, `stamp`, `negative`, `corners`, `card`, `instant` |
| `borderColor` | paper colour for paper frames (print/polaroid/matte/card/instant/keyline padding) |
| `borderWidth`, `cornerRadius` | px |
| `mask` | `{kind:'ellipse'}`, `{kind:'arch'}`, `{kind:'heart'}`, `{kind:'blob', seed}`, `{kind:'torn', seed, edges:['top','right','bottom','left']}`, `{kind:'rect'}` |
| `shadow` | `{ color, blur, offsetY }` — also works as a coloured **glow** (offsetY 0, bright colour, blur 24–40) for neon looks |
| `filter` | `none`, `bw`, `noir`, `warm`, `cool`, `film`, `vivid`, `fade`, `vintage`, `matte` |

Presets exported from dsl.ts: `PRINT`, `POLAROID`, `ARCH`, `ELLIPSE`, `HEART`, `FILM`, `FILMSTRIP`, `blob(seed)`, `torn(seed, edges?)`, `round(r, extra?)`, `keyline(colour)`, `SOFT_SHADOW`, `DEEP_SHADOW`. Spread them: `{ ...POLAROID, filter: 'vivid' }`.

Use one filter per design (one deliberate exception allowed, e.g. a bw hero). Mix slot sizes: one big, a few medium, several small.

## 4. Text

`g.text(preset, text, x, y, w, overrides)` — `preset` ∈ `headline` (Anton 160, white, uppercase, soft shadow), `caption` (Inter 44), `date` (Bebas Neue 120, spaced), `location` (Inter 40 bold in a white pill), `handwritten`, `swipe`. Overrides are any `TextStyle` field:

`fontFamily, fontSize (px at 1350 height), fontWeight 400|700, italic, color, align left|center|right, letterSpacing, lineHeight, uppercase, stroke {color,width} | null, shadow {color,blur,offsetX,offsetY} | null, pill {color,padding} | null`

- Fonts: Inter, Poppins, Montserrat, Oswald, Bebas Neue, Anton, Playfair Display, DM Serif Display, Lora, Abril Fatface, Caveat, Dancing Script, Permanent Marker, Pacifico, Space Mono. **Bold exists only for** Inter, Poppins, Montserrat, Oswald, Playfair Display, Lora, Caveat, Dancing Script, Space Mono. **Italic only for** Inter, Poppins, Montserrat, Playfair Display, DM Serif Display, Lora, Space Mono.
- Box height = `fontSize × lineHeight × lines(\n) + 2 × pill.padding`. Only explicit `\n` counts; an automatic wrap overflows the box (and its pill). Put line breaks in yourself and give enough width.
- **Will it fit on one line?** Estimate `width_px ≈ chars × fontSize × ratio + (chars − 1) × letterSpacing`, and keep it ≤ the box width (`w × 1080`) with ~10% slack. Average glyph width as a fraction of fontSize, measured in the browser (pangram average; `uppercase: true` → use the upper column, as `headline` does):

  | Font | 400 lower | 400 UPPER | 700 lower | 700 UPPER |
  |---|---|---|---|---|
  | Inter | 0.49 | 0.61 | 0.50 | 0.61 |
  | Poppins | 0.51 | 0.57 | 0.52 | 0.59 |
  | Montserrat | 0.52 | 0.64 | 0.54 | 0.65 |
  | Oswald | 0.37 | 0.44 | 0.42 | 0.48 |
  | Bebas Neue | 0.35 | 0.35 | – | – |
  | Anton | 0.41 | 0.43 | – | – |
  | Playfair Display | 0.46 | 0.58 | 0.47 | 0.60 |
  | DM Serif Display | 0.46 | 0.54 | – | – |
  | Lora | 0.48 | 0.60 | 0.49 | 0.62 |
  | Abril Fatface | 0.47 | 0.58 | – | – |
  | Caveat | 0.34 | 0.46 | 0.34 | 0.46 |
  | Dancing Script | 0.36 | 0.53 | 0.37 | 0.56 |
  | Permanent Marker | 0.52 | 0.62 | – | – |
  | Pacifico | 0.42 | 0.71 | – | – |
  | Space Mono | 0.61 | 0.61 | 0.61 | 0.61 |

  Example: "SAME TIME NEXT WEEK?" (20 chars) in Anton at 150 px ≈ 20 × 150 × 0.43 ≈ 1290 px → too wide for one slide; break it into two lines. Wide letters (W, M) run over the average — render to confirm.
- Remember the `headline` preset's default shadow; pass `shadow: null` for flat type.
- Outline type: `color: 'rgba(0,0,0,0)'` + `stroke`. Hard offset shadow: `shadow: { color, blur: 0, offsetX: 8, offsetY: 8 }`. Neon: bright colour + same-colour shadow with blur 20–30, offset 0.

## 5. Stickers

`g.sticker(id, x, y, size, rotation?, tint?)` — `size` is a fraction of min(slide width, height); the art sits in a square box, so wide art (washi, underlines) occupies only the middle band of its box — offset y by about `-size × 0.4` to land a strip where you mean.

- `tint` only affects recolourable stickers (the asset script marks them).
- Id families: original packs (`heart`, `sparkle`, `confetti`, `retro-disco-ball`, `washi-*`, `labels-*`, `scraps-*`, `scribbles-*`, `bubbles-*` …), Fluent emoji `fl-<codepoint>` (e.g. `fl-1f382` cake), Phosphor duotone icons `ph-<name>` (recolourable).
- Known bad ones: `retro-orb-ring` is opaque (hides what's beneath); outline `bubbles-*` have no fill — use `bubbles-pastel-*` or solid variants for text; `fl-1f386` fireworks, `fl-1f387` sparkler and `fl-1f320` shooting star render as square app-icon tiles (preview any sticker with `scripts/sheet.mjs stickers` before using it — it draws each on white and on dark); `fl-1f3b6` notes vanish on dark backgrounds (use recolourable `music`). Some emoji need the `-fe0f` suffix (`fl-1f56f-fe0f` candle). Many `ph-` names you'd guess don't exist — search, don't guess.

## 6. Shapes

`g.shape(kind, x, y, w, h, fill, rotation?, extra?)` — `kind` ∈ `rect`, `ellipse`, `line`, `arrow`, `torn-strip`, `paper`, `tape`. `extra`: `{ stroke: {color,width}, cornerRadius }`.
- `rect`/`ellipse`: flat colour blocks (no shadow). `ellipse` with equal-looking sides: `h = w × 1080/1350`.
- `torn-strip`, `paper`: paper pieces with built-in shadow and rough edges.
- `line`/`arrow`: **draw nothing without `extra.stroke`**; they run horizontally — rotate to angle them.
- `g.tape(cx, y, rotation)`: beige washi piece centred at `cx`.
- Rotation is around the shape's own centre (see limits).

## 7. Backgrounds

- `solid('#hex')`
- `gradient(angle, [offset, colour], …)` — **angle 0 runs left→right, 90 runs top→bottom.** Hard stops (two stops at the same offset) make colour blocks/stripes for free and are seamless across cuts.
- `linear(angle, ...colours)` — evenly spaced stops.
- `texture(style, colours, seed)` — style ∈ `paper, linen, kraft, marble, terrazzo, concrete, clouds, mesh, bokeh, watercolor, plaster` (generated, seamless, deterministic).
- `pattern(style, paletteIndex, seed)` — older generated `waves|blobs|radial|grain`.
- `sky(libraryId, dim = 0, blur = 0)` — a CC0 library image covering the whole canvas (skies and fabric/wood/stone textures; ids via the asset script). Most skies are pale/low-contrast: light text needs a dark shadow or pill; `qwantani_night_puresky` turns murky when dimmed; 6–7-slide canvases crop most of a sky's horizon colour.

Keep solid backgrounds rare (≤2–3 per occasion); they read flat.

## 8. Renderer limits (read this)

- **Font size caps at 600 px** (`MAX_FONT_SIZE`, silently clamped). Giant type = 600 max; spell big words one letter per slide instead.
- **Pills span the whole text box width**, not the text — size `w` tightly to the text.
- **Runs of spaces collapse** — align receipt columns with separate left/right-aligned boxes or dot leaders.
- **Rotation is per item, around its own centre** — a card + its text drift apart when rotated unless their centres coincide; keep stationery cards near 0° or compute matching centres.
- **No shape shadows/glow, no gradient shape fills, no dashed strokes, no polygons/arcs, no text skew.**
- **`keyline` frame on a masked slot** paints a square behind the mask — don't combine.
- **Samples fill slots in reading order** — always use `idea()` from `src/templates/ideas/idea.ts`.
- **A repeated sample path in one design leaves an empty slot** (de-duplicated).
- **Integrity bridge check uses unrotated item boxes** — long rotated items may need shortening to pass the on-canvas check, and a wide *text box* crossing a cut counts as a bridge even when no glyph does. Passing the test is not proof of a visible bridge: confirm every cut by eye on the render.
- Integrity and the render script import *every* theme file: a syntax error in any theme breaks them all. Keep files compiling between edits.

## 9. Faking it

| Want | Recipe |
|---|---|
| Dashed / dotted line, perforation | Row of tiny `rect`s or small `ellipse`s (a flight path ≈ 100–150 dots is fine) |
| Diagonal line or segment | `line` with `stroke`, rotated; compute centre/length from endpoints (see `seg` helper below) |
| Stripes, gingham, colour bands | Gradient hard stops (background) or stacked semi-transparent `rect`s |
| Chrome / Y2K type | Pale fill + dark stroke + coloured hard offset shadow |
| Neon tubes | Outline text (transparent fill + bright stroke) + same-colour glow shadow; glow photo frames via slot `shadow` |
| Card shadow under a rect | Offset translucent dark `rect` beneath it, or use `paper` |
| Barcode | 20–40 thin black `rect`s of varied width |
| Ticket / stub | `rect` with `cornerRadius`, notch circles in background colour on the edges, dotted perforation |
| Big word across slides | One giant letter per slide, centred on cuts or slides, photos alternating high/low |
| Constellations, timelines, red-string boards | Round photos/pins + rotated `line` segments between them |

## 10. Small helpers worth copying

```ts
const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const rule = (g: Grid, x: number, y: number, w: number, color: string, width = 3) => g.shape('line', x, y, w, 0.01, 'none', 0, { stroke: { color, width } })
const hard = (color: string, d = 8) => ({ color, blur: 0, offsetX: d, offsetY: d })
const glow = (color: string, blur = 28) => ({ color, blur, offsetX: 0, offsetY: 0 })

function seg(g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width = 4) {
  const W = 1080, H = 1350
  const dx = (x2 - x1) * W, dy = (y2 - y1) * H
  const len = Math.hypot(dx, dy) / W
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2
  return g.shape('line', cx - len / 2, cy - 0.005, len, 0.01, 'none', (Math.atan2(dy, dx) * 180) / Math.PI, { stroke: { color, width } })
}
```
(`seg` assumes the design is rendered at its declared slide count — true for previews and first apply.)

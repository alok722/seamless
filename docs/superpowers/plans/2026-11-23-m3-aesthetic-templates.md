# M3 Aesthetic Templates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Templates that look designed: shaped frames, frame styles, abstract backgrounds, B&W, paper decorations, and themes that multiply the generated layouts into hundreds of distinct templates.

**Architecture:** Everything new is data on the existing document (schema v3) drawn by the shared Canvas2D drawer, so editor, preview, thumbnails and export stay identical. Masks and backgrounds are generated from a kind plus a seed, never stored as bitmaps. A theme is a pure function that restyles a `TemplateLayout`; the catalog crosses layouts with themes and dedupes by signature.

**Tech Stack:** unchanged (React 19, TS, Konva, zustand, Vitest, Playwright).

**Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§7.12, §8, §9 item 3).

## Global Constraints

- Ports: dev 5198, app 5199. Never change them.
- Commits go directly to `main` after tests and a review, ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- No code comments. Minimal changes. A failing test comes before every behaviour.
- Editor, preview, thumbnails and export must render the same pixels: one drawer, deterministic seeds.
- No SCRL assets are copied. Styles are rebuilt in code from public screenshots.
- Numbers shown in the UI come from code or tests, never typed by hand.

## Review Focus

1. **A masked or framed photo straddling a cut**: the halves line up in export (±2 per channel), like text and stickers.
2. **Opening an M2 project**: migration to v3 keeps its look exactly (the same pixels in export).
3. **Crop inside a non-rectangular mask**: pan and zoom still cover the mask's bounding box. The photo never shows gaps inside the shape.
4. **Theme switch**: a user's own text, stickers and background stay; theme decorations are replaced (spec §7.12).
5. **Catalog size and speed**: 10 photos on 4 slides lists ≥ 200 visibly distinct templates in < 400 ms, and thumbnails stay lazy.

---

### Task 1: Schema v3 and model

**Files:** `src/model/types.ts`, `src/model/migrate.ts`, `src/model/project.ts`, tests beside them.

**Produces:**
- `PhotoItem` gains:
  - `mask: Mask`, where `Mask = { kind: 'rect' } | { kind: 'ellipse' } | { kind: 'arch' } | { kind: 'heart' } | { kind: 'blob'; seed: number } | { kind: 'torn'; seed: number; edges: ('top' | 'right' | 'bottom' | 'left')[] } | { kind: 'path'; d: string }`. The `path` `d` is in a 0–1 unit box.
  - `frame: FrameStyle`, where `FrameStyle = 'none' | 'print' | 'polaroid' | 'keyline' | 'line' | 'film' | 'filmstrip'`. These are the variants in SCRL's public Frames picker. The frame's paper colour is the existing `borderColor`.
  - `shadow: { color: string; blur: number; offsetY: number } | null`.
  - `filter: 'none' | 'bw'`.
- New `ShapeItem { kind: 'shape'; shape: 'torn-strip' | 'paper' | 'tape'; fill: string; seed: number }`, added to `Item`.
- `Background` gains `{ kind: 'pattern'; style: 'waves' | 'blobs' | 'radial' | 'grain'; colors: string[]; seed: number }` and multi-stop linear (already possible).
- Defaults: `mask {kind:'rect'}`, `frame 'none'`, `shadow null`, `filter 'none'`. `migrateDoc` maps v2 to v3 with these; `ProjectDoc.schemaVersion: 3`.
- `PHOTO_STYLE` includes the new defaults.

**Tests:** migrate v2→v3 adds the defaults and keeps every other field; v1→v3 works; an unknown version throws.

### Task 2: Drawing masks, frames, shadow, filter, shapes, pattern backgrounds

**Files:** `src/render/masks.ts` (new), `src/render/patterns.ts` (new), `src/render/draw.ts`, `src/render/draw.browser.test.ts`.

**Produces:**
- `maskPath(mask, w, h): Path2D`:
  - torn edges: a seeded jagged polyline, about 10 px amplitude scaled by `min(w,h)/600`;
  - blob: a seeded closed spline;
  - path: `d` scaled to `w,h`.
- `drawPhoto` clips with `maskPath` instead of the rounded rect:
  - `cornerRadius` still applies to `rect`;
  - the border strokes the same path;
  - `filter: 'bw'` uses `ctx.filter = 'grayscale(1)'` for the image draw only.
- Frame styles are drawn around the image inside the item box:
  - print: an even 5% paper border;
  - polaroid: 5% sides/top and 20% bottom;
  - keyline: a 5% paper border plus a 0.6% dark line at the image edge;
  - line: a 0.8% outline only, with no paper;
  - film: a near-black 35mm negative border, rough inner edge, and orange edge markings on the long side;
  - filmstrip: a near-black band with sprocket holes along both long sides.
  - The image area shrinks accordingly. Crop covers the image area, not the item box.
- Shadow: drawn under the frame/mask outline with `shadowBlur` scaled by the transform, as text does.
- `drawShape(ctx, item)`:
  - `torn-strip`: a band with both long edges torn;
  - `paper`: a card with a slight torn edge and faint grain;
  - `tape`: a translucent strip with zigzag ends.
- `drawBackground` for `pattern`:
  - waves: 3 layered sine-sum curves, colours from `colors`, like the home illustration;
  - blobs: soft radial blobs;
  - radial: a centred wash;
  - grain: paper noise from a seeded value noise.
  - All are drawn over the full canvas so they continue across cuts.

**Tests (browser):**
- `masked photo across a cut lines up` for torn and path masks, ±2.
- `ellipse mask leaves corners transparent`.
- `polaroid bottom margin is thicker than top`.
- `bw filter removes colour`: a red photo gives r≈g≈b.
- `pattern background is seeded`: the same seed is pixel-identical and a different seed differs.
- `waves continue across a cut`.

### Task 3: Editor UI for frames, decorations and patterns

**Files:**
- `src/ui/editor/PropertiesPanel.tsx`: a Frame section with a shape picker grid, frame style, shadow toggle and B&W toggle.
- `src/ui/editor/nodes/ShapeNode.tsx` (new), plus a new tab or section in `ElementsPanel` for paper shapes.
- `src/ui/editor/BackgroundPanel.tsx`: pattern presets, palette swatches and a Shuffle seed button.
- `CanvasView.tsx`.

**Behaviour:**
- Each control is one undo step (the Task 3 M2 field pattern).
- Shapes are added like stickers: 900×180 strips and 600×700 paper, at the slide nearest the viewport centre, with all 8 transform anchors.
- Test ids: `prop-mask-<kind>`, `prop-frame-<style>`, `prop-shadow-photo`, `prop-bw`, `shape-<shape>`, `bg-pattern-<style>`, `bg-pattern-shuffle`.

**e2e:** in `e2e/aesthetic.spec.ts`:
- `set arch mask and polaroid, undo`;
- `add torn strip across a cut and export lines up`;
- `waves background with shuffle changes pixels`;
- `bw filter exports grey`.

### Task 4: New layout families

**Files:** `src/templates/families/{curves,tornBands,insetPrints,polaroidWall}.ts`, the catalog and its tests.

**Behaviour:**
- **curves:** 2–3 horizontal bands across the whole canvas, separated by S-curves crossing cuts. Each band is one or more photo slots with `path` masks, so a band's outline follows the curve, with a gap of 0–24 px. This mirrors the owner's first reference.
- **tornBands:** full-width horizontal bands per slide row with torn top/bottom edges plus a `torn-strip` decoration on each seam. This mirrors the owner's second reference.
- **insetPrints:** one full-bleed photo per 1–2 slides, with keyline or polaroid prints inset and crossing the cuts. This mirrors SCRL's screenshots.
- **polaroidWall:** rotated polaroid frames with tape on a paper/grain background.
- Families may return per-slot `style` overrides for mask/frame (the M2 `SlotRect.style` extended), and decorations of kind `shape`.

**Tests:**
- the existing catalog invariants hold: in bounds, minimum size, no sliver crossing;
- each new family yields at least one layout for 8/3, 10/4 and 15/6 portrait;
- curve masks of neighbouring bands don't overlap by more than 1% area (sampled raster test in the browser project).

### Task 5: Themes

**Files:** `src/templates/themes.ts` (new), `catalog.ts`, `apply.ts`, `TemplatesPanel.tsx`, `TemplateBrowserScreen.tsx`, tests.

**Produces:**
- `THEMES: Theme[]`, where `Theme = { id; name; apply(layout: TemplateLayout, p: GenParams): TemplateLayout }`.
- The theme set: minimal, bw, soft-waves, scrapbook, polaroid, film, torn, pastel, party, editorial, vintage, midnight.
- A theme sets the background (solid, gradient or pattern with a palette) and slot style (radius, border, frame, mask, shadow, filter). It may add decorations: theme text from the M2 presets, stickers, tape and torn strips. It never changes the slot rectangles.
- `listTemplates` returns the plain layouts followed by layouts × themes, with id `family:variant@theme`, deduped by signature, which now includes mask/frame/filter/background.
- `templateById` parses `@theme`.
- Panel and browser get a second chip row for themes (`tpl-theme-<id>`) next to the layout styles.

**Tests:**
- ≥ 200 distinct templates for 10/4 portrait, and in < 400 ms;
- every theme × family is valid;
- applying a theme keeps user items and replaces template decorations;
- the id round-trips through `templateById`.

### Task 6: Verification

- e2e `m3-flows.spec.ts`: apply the soft-waves theme with curves to 10 photos, export, and check the cuts line up and the background continues. Then switch to the polaroid theme; user text stays.
- Full run; whole-milestone review by a fresh reviewer; browser walkthrough with screenshots of 8 themed templates.
- No pause. The owner asked to continue straight into M4.

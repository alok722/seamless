# M5 Photo Adjustments Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Per-photo adjustments and one-click filter presets with an intensity slider. They preview live, and the export matches the preview.

**Architecture:**
- Adjustments are data on `PhotoItem`.
- A pure pixel function (`src/render/adjust.ts`) turns a source image plus adjustments into an adjusted canvas. A small cache keyed by source and adjustment key keeps redraws cheap.
- `drawPhoto` draws the adjusted canvas instead of the raw image, so canvas, export, preview and thumbnails stay on the one drawer.
- Vignette is drawn as a radial overlay inside the photo's inner path, so it does not depend on resolution.

**Tech Stack:** unchanged. **Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§7.5, §7.12, §9 item 5).

## Global Constraints

Same as M3 and M4:
- ports 5198/5199 are fixed;
- commits go to main after tests;
- no code comments;
- write a failing test first;
- one drawer for all rendering;
- every commit ends with the co-author line.

Agents in a worktree:
- link `node_modules`;
- use a scratch Playwright config on the port the brief names;
- never use 5198 or 5199.

## Review Focus

1. **Export parity:** a photo with a preset at 60% plus exposure +30 looks the same on the canvas, in preview and in export. Sampled colours stay within ±6 per channel at the same relative point.
2. **Template switch and photo swap:** adjustments, filter and intensity travel with the photo (spec §7.12). Slot styles come from the new template.
3. **Slider drag:** one drag is one undo step. The canvas stays responsive, with no more than one pixel pass per animation frame.
4. **Old projects:** a project with `filter: 'bw'` and no adjustments renders grey exactly as before (Rec. 709 luma).
5. **Memory:** 20 photos with distinct adjustments do not keep more than 2 adjusted canvases per source alive.

---

### Task 1: Model and pixel pipeline

**Files:**
- `src/model/types.ts`
- `src/render/adjust.ts` (new)
- `src/render/filters.ts` (new)
- `src/render/adjust.test.ts`

**Produces:**
- `interface Adjustments`:
  - `exposure`, `contrast`, `saturation`, `warmth`, `tint`, `highlights`, `shadows`: each from −100 to 100;
  - `fade`, `vignette`, `sharpen`, `grain`: each from 0 to 100.
- `ZERO_ADJUST`.
- `PhotoItem`:
  - `filter` widens to `FilterId`;
  - `filterAmount?: number` (0–100, default 100);
  - `adjust?: Partial<Adjustments>`.
  - No schema bump: the new fields are optional, and 'none' and 'bw' stay valid.
- `FILTER_PRESETS: { id: FilterId; name: string; adjust: Partial<Adjustments>; mono?: boolean }[]`:
  - none, bw (mono), noir (mono, contrast +35), warm, cool, film (fade 25, grain 20, warmth 10, contrast −10), vivid (saturation 35, contrast 15), fade, vintage, matte;
  - at least 10 presets.
- `effectiveAdjust(item): { adjust: Adjustments; mono: number }`. It returns the preset scaled by `filterAmount/100`, plus the user's adjustments, each clamped to its range.
- `adjustPixels(data: Uint8ClampedArray, w: number, h: number, a: Adjustments, mono: number, seed: number): void`:
  - works in place, in sRGB space;
  - runs in this order: exposure (×2^(e/50)), contrast around 128, highlights/shadows (luma-weighted), warmth (+R/−B), tint (+G/−RB), saturation (lerp to luma), mono (lerp to Rec. 709 luma), fade (lift blacks toward 40), grain (seeded, ±grain·0.4);
  - sharpen is a 3×3 unsharp mask, run first, on a copy.
- `adjustKey(a, mono): string`. It returns `''` when the adjustments are the identity.

**Tests (unit, plain arrays):**
- The identity leaves pixels unchanged.
- Exposure +50 doubles mid-grey (64 → 128).
- Saturation −100 gives equal channels.
- Warmth +50 raises R and lowers B.
- bw gives the Rec. 709 luma of (200, 100, 50).
- A preset at amount 50 equals half its adjustments.
- Grain is identical for the same seed.
- Clamping holds: values stay within 0–255.

### Task 2: Rendering and cache

**Files:**
- `src/render/adjustCache.ts` (new)
- `src/render/draw.ts`
- `src/render/adjust.browser.test.ts`

**Produces:**
- `adjustedSource(img: ImageSource, item: PhotoItem): ImageSource`:
  - returns `img` itself when the key is `''`;
  - otherwise keeps a `WeakMap<ImageSource, Map<string, HTMLCanvasElement>>` holding at most 2 keys per source, evicting the oldest;
  - the grain seed is `hashString(item.id)`.
- `drawPhoto` uses `adjustedSource` in place of the `ctx.filter = 'grayscale(1)'` line. It draws the vignette after the image, inside `inner`: a radial gradient from transparent at 45% to `rgba(0,0,0,vignette/100*0.6)` at the corner.

**Tests (browser):**
- A 'warm' photo drawn with drawItem has a higher R/B ratio than with 'none'.
- A vignette darkens the corners and leaves the centre within ±2.
- 'bw' still gives equal channels.
- The same item drawn at scale 1 and at scale 0.5 (sampled at the same relative points) stays within ±6.
- Repeated draws reuse the cache: `adjustedSource` returns the same canvas instance for the same item and adjustments, and a third distinct key evicts the first.

### Task 3: Adjust UI

**Files:**
- `src/ui/editor/AdjustPanel.tsx` (new, rendered inside PropertiesPanel's photo section, replacing the B&W toggle)
- `src/store/editorStore.ts`
- `src/templates/apply.ts`
- `src/styles.css`
- `e2e/adjust.spec.ts`

**Behaviour:**
- **Preset strip:**
  - swatches are 56 px thumbnails of the selected photo's preview, drawn through `adjustPixels` on a 56 px copy;
  - clicking a swatch sets `filter`.
- **Intensity slider:** shown when the filter is not none.
- **Sliders for all 11 adjustments:**
  - double-clicking a slider's label resets it;
  - a "Reset" button clears `adjust` and the filter.
- **One undo step per slider drag.** Use `beginGesture` on pointerdown and `endGesture` on pointerup or change. Store writes are rAF-throttled.
- **"Apply to all photos"** copies `filter`, `filterAmount` and `adjust` to every photo item in one undo step.
- **Multi-selected photos:** the panel edits all of them.
- **Template switch and photo swap** carry `filter`, `filterAmount` and `adjust` with the photo (spec §7.12). Extend `applyTemplate`'s carry-over list and the swap action.

**e2e:**
- Pick Film at 50%, then export. The slide pixels differ from a 'none' export and match a canvas sample within ±6.
- A slider drag plus undo is one step.
- Apply to all changes all 10 photos.
- A template switch keeps a photo's preset.

### Task 4: Verification

- Full unit/browser and e2e runs.
- A fresh whole-milestone review.
- A browser walkthrough.

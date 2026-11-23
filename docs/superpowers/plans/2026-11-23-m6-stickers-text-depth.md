# M6 Stickers and Text Depth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Basic shapes, sticker uploads ("My stickers"), more drawn sticker packs with recolour, custom font upload, and italic faces.

**Architecture:**
- Uploaded stickers and fonts are Dexie records (version 2 adds `stickers` and `fonts` tables). Each record is a Blob plus metadata.
- `StickerRef` gains `{ set: 'user'; id }`. Uploaded fonts register through `FontFace` at app start and on upload.
- All drawing stays in `src/render/draw.ts`.

**Tech Stack:** unchanged. **Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§7.6, §7.7, §9 item 6).

## Global Constraints

The same as M5, plus:
- New sticker SVGs are drawn for this project: simple, original and flat. No third-party or SCRL art.
- Fonts come only from @fontsource (OFL). Add every new source to `CREDITS.md`.

## Review Focus

1. **A deleted "My sticker" still used in a project:** the project still renders and exports it.
2. **An uploaded font used in text:** the text exports in that font after a reload. `ensureFonts` waits for it.
3. **Italic:**
   - the edit overlay, the canvas and the export use the same face;
   - a family without a true italic gets a synthetic oblique, the same in all three places.
4. **Recoloured stickers:** they keep their alpha edges, and they match between canvas and export.
5. **A malicious SVG upload:** scripts and external references never execute or load. The SVG is rasterised from an `<img>` element only.

---

### Task 1: Shapes

**Files:** `src/model/types.ts`, `src/render/draw.ts`, `ElementsPanel.tsx`, `PropertiesPanel.tsx` (ShapeProps), tests.

**Produces:**
- `ShapeItem.shape` adds `'rect' | 'ellipse' | 'line' | 'arrow'`.
- New optional fields: `stroke?: { color: string; width: number }` and `cornerRadius?: number`.
- Lines and arrows draw along the box's horizontal midline. The arrow head is 3× the stroke width.
- The Elements panel gets a "Shapes" section with four buttons.
- ShapeProps adds:
  - a fill colour, with "none" allowed for rect and ellipse;
  - a stroke colour and width;
  - a corner radius for rect.

**Tests:**
- browser draw tests for each shape;
- e2e: add an arrow, set the stroke to 12, then export. The arrow pixels are present.

### Task 2: More packs and recolour

**Files:**
- `src/stickers/builtin/*.svg`: at least 36 new files;
- `src/stickers/builtin.ts`;
- `src/model/types.ts`;
- `draw.ts`, `ElementsPanel.tsx`, `PropertiesPanel.tsx` (StickerProps).

**Produces:**
- Packs: travel, party, doodles, arrows, hearts, sparkles, frames (film-frame borders), paper.
- `BUILTIN_STICKERS` entries gain `pack: string` and `recolor: boolean`. `recolor` is true for single-colour line or flat art.
- `StickerItem.tint?: string`. When it is set and the sticker allows recolour, `drawSticker` fills the tint colour through the sticker's alpha on an offscreen canvas.
- The Elements panel shows pack chips. StickerProps shows a colour control when the sticker allows recolour.

**Tests:**
- unit: every pack has at least 5 stickers;
- browser: a tinted sticker has the tint colour where the sticker is opaque and stays transparent elsewhere;
- e2e: recolour a heart, then export.

### Task 3: My stickers

**Files:**
- `src/storage/db.ts` (version 2: `stickers: 'id, createdAt'`, `fonts: 'id, family'`);
- `src/storage/assetsRepo.ts` (new);
- `src/stickers/builtin.ts` (`stickerUrl` for user stickers is an object URL from the blob);
- `ElementsPanel.tsx` (a "My stickers" tab with an upload button that accepts .png, .svg and .webp, up to 5 MB each).

**Behaviour:**
- PNG and WebP files are stored as uploaded.
- SVG files are rasterised through an `<img>` element to a 1024 px PNG at upload. Only the PNG is stored, so no SVG is ever parsed into the DOM.
- Deleting a sticker sets `deleted: true`. Deleted stickers are hidden from the tab but stay loadable for projects that use them.

**Tests:**
- repo unit tests;
- e2e:
  - upload a PNG, add it, reload: it still renders;
  - delete it from the tab: the project still exports it;
  - upload an SVG with an `onload` script: no dialog or script effect.

### Task 4: Custom fonts and italic

**Files:**
- `src/text/fonts.ts`: italic @fontsource imports for the families that ship them (Inter, Montserrat, Playfair Display, Lora, Poppins, and others available locally) and `FONTS[].italic: boolean`;
- `src/text/userFonts.ts` (new): `registerUserFonts()` and `addUserFont(file)`;
- `TextStyle.italic?: boolean`;
- `layout.ts`, `draw.ts`, `TextEditOverlay.tsx` (font strings include `italic`);
- `TextProps.tsx` (an italic toggle and a "My fonts" group with an "Upload font" button for .ttf, .otf, .woff and .woff2, up to 10 MB);
- `CREDITS.md`.

**Behaviour:**
- Uploaded fonts get family names exactly as the user's file names them, with a de-duplicated suffix on conflict.
- `ensureFonts` includes the italic and the user families.

**Tests:**
- e2e: italic text exports with slanted glyphs. Compare the column-bounding box with the upright version: the export differs, and the canvas and the export agree within ±6.
- e2e: upload `tests/fixtures/` font (add a small OFL font file from node_modules @fontsource woff2), use it, reload, then export.

### Task 5: Verification

- Full unit/browser and e2e runs.
- A fresh whole-milestone review.
- A browser walkthrough.

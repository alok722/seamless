# M8 Sticker Library Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Grow stickers from 63 to well over a thousand. The new stickers come from two open-licensed packs and about 150 new original decorative stickers. The panel gets search and a Recent row so the library stays usable.

**Architecture:**
- **Open packs** are copied at build time, the same way as emoji. `scripts/prepare-stickers.mjs` copies a curated subset of two packages into `public/stickers/fluent/` and `public/stickers/phosphor/`, which are gitignored:
  - `@lobehub/fluent-emoji-flat`: Microsoft Fluent Emoji, flat SVG, MIT;
  - `@phosphor-icons/core`: duotone weight, MIT.
- The script also writes `src/stickers/packData.json`, which is committed: `{ id, label, pack, recolor, tags, url }[]`.
- `BUILTIN_STICKERS` merges the originals with `packData`. Refs stay `{ set: 'builtin', id }`, so there is no schema change and backups are unaffected. Ids are prefixed `fl-` and `ph-`.
- The new originals are hand-drawn SVGs in `src/stickers/builtin/`, in six new packs.
- The panel gets:
  - a search box over all sticker labels and tags;
  - a Recent row, a per-viewer convenience kept in localStorage behind try/catch;
  - grouped pack chips;
  - lazy-loaded thumbnails.

**Tech Stack:** unchanged, plus 2 devDependencies with exact pins. **Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§3 licences, §7.7, offline rule).

## Global Constraints

The same as M5, plus:
- Third-party assets must be free-licensed. Each one is listed in `CREDITS.md`.
- Everything is local and precached for offline use. There are no CDN fetches.
- An SVG is never inserted into the DOM: thumbnails use `<img>`, and rendering goes through an `<img>` and a canvas. The prepare script skips any SVG that contains `<script`, `foreignObject`, `on*=` attributes or an external `href`.
- New original art is original, with no traced third-party or SCRL art.

## Review Focus

1. **Search:** it hits labels and tags across originals, Fluent and Phosphor. Originals rank first.
2. **Recolour:** a Phosphor sticker tinted a colour exports in that colour, and the duotone layer keeps its translucency. Fluent stickers are not recolourable.
3. **Old projects:** projects that use the original 63 stickers still render, with the same ids.
4. **Offline:** after the first load, every sticker in the panel loads with the network off (workbox `globPatterns: ['**/*']`).
5. **Panel performance:** opening a pack of more than 500 stickers does not freeze. Thumbnails use `loading="lazy"`.

---

### Task 1: Pack pipeline

**Files:** `scripts/prepare-stickers.mjs`, `package.json` (scripts and devDependencies), `.gitignore`, `src/stickers/packData.json`, `src/stickers/builtin.ts`, `src/stickers/builtin.test.ts`, `CREDITS.md`.

**Curation:**
- **Fluent** uses the emoji-datasource categories:
  - Smileys & Emotion becomes `faces`;
  - Animals & Nature is split into `animals` and `plants`;
  - Food & Drink becomes `food`;
  - Travel & Places becomes `places`;
  - Activities becomes `activities`;
  - Objects becomes `objects`.
- People, Symbols, Flags and skin-tone variants are skipped.
- **Phosphor** duotone keeps icons in the arrows, nature, weather, maps & travel, games, health & wellness, media, objects, people, commerce, communication and design categories. They form one `icons` pack, all recolourable.

**Tests:**
- More than 500 Fluent and more than 500 Phosphor entries;
- ids are unique across all stickers;
- every `packData` url file exists under `public/`;
- no copied SVG contains a script, foreignObject, an on-handler or an external href;
- the original 63 ids are unchanged.

### Task 2: Search and Recent

**Files:** `src/stickers/search.ts` (new): `searchStickers(q): Sticker[]`, ranked originals → Fluent → Phosphor, with every term matching the label or tags. `src/stickers/recent.ts` (new): `recentStickers(): StickerRef[]` and `pushRecent(ref)`. Recent keeps up to 16 entries, de-duplicated with the newest first, and stays safe when localStorage throws.

**Tests:**
- 'coffee' finds both a Fluent and a Phosphor sticker;
- 'heart' ranks an original first;
- pushRecent de-duplicates and caps at 16;
- a throwing localStorage gives an empty list.

### Task 3: Panel

**Files:** `ElementsPanel.tsx`, `styles.css`, `e2e/stickers-library.spec.ts`.

**Behaviour:**
- **Stickers tab:**
  - a search box at the top; while a query is set, it shows results only;
  - a Recent row when there is anything to show; it holds builtin stickers and emoji;
  - Shapes, then Paper and tape;
  - pack chips in three groups: Originals (default chip "Featured", which shows all originals), Illustrated (the Fluent packs) and Icons.
- Every thumbnail uses `loading="lazy"`.

**e2e:**
- search 'coffee', add the Fluent result, then export: the slide has its pixels;
- after a reload, the Recent row shows it;
- tint a Phosphor sticker red, then export: red pixels.

### Task 4: Original decorative packs

Six new packs of at least 20 stickers each, drawn in the existing style (viewBox 0 0 100 100, flat, no text glyphs):
- `washi`: patterned tapes;
- `labels`: tags, ribbons, banners, stamps, postmarks;
- `scribbles`: hand-drawn arrows, circles, brackets, crosses;
- `bubbles`: speech and thought bubbles, bursts;
- `scraps`: torn notes, receipts, envelopes, ticket stubs;
- `retro`: 70s flowers, Y2K stars, checkers, rainbows.

**Tests:** the pack test lists the 14 original packs, with at least 5 in each.

### Task 5: Verification

- Full unit/browser and e2e runs.
- A fresh Opus review.
- A browser walkthrough.

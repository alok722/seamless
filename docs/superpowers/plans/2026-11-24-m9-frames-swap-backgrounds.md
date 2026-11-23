# M9 Frames, Drop-to-Swap, Background Images and Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Owner feedback after M8:
1. Frames you can add, plus more frame styles.
2. Drop-to-swap photos on the canvas, and an obvious way to reposition a picture inside its frame.
3. Real background images: a generated texture library, CC0 photos (lazy-loaded) and your own uploads.
4. Fix the known small issues from M8.

**Architecture:**
- **Frames:** an added frame is an ordinary `PhotoItem` with `photoId: null`, so filling, swapping, export and backup already work. New looks become new `FrameStyle` values, drawn in `src/render/draw.ts` with insets from `src/render/masks.ts` `frameInsets`. Nothing renders outside the one drawer.
- **Swap:** `CanvasView` `onDragEnd` swaps when a single dragged photo is released over another photo slot (`hitPhotoSlot`), with no modifier. Alt-drag now means "move, never swap". A drop-target highlight shows during the drag.
- **Backgrounds:**
  - A new `Background` kind: `{ kind: 'image'; source: { set: 'library' | 'user'; id: string }; fit: 'cover' | 'tile'; scale: number; blur: number; dim: number }`.
  - Generated textures extend `PatternStyle`.
  - Library images are committed under `public/backgrounds/library/`. Full-size files are excluded from the workbox precache and runtime-cached CacheFirst; thumbnails are precached.
  - User uploads live in Dexie v4 `backgrounds`, are soft-deleted like stickers, and are carried in backups.

**Tech Stack:** unchanged. `sips` (macOS) resizes the downloaded CC0 images once; this is a dev-only script and is not part of the build.

**Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§7.4 background, §7.5 photos, §7.7, offline rule, §3 licences).

## Global Constraints

- Ports 5198 and 5199 are fixed. Worktree agents use their own e2e port: frames 5334, swap 5335, backgrounds 5336.
- No code comments. Write the failing test first. Keep changes minimal. Use the one drawer for canvas, export, preview and thumbnails.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Third-party assets are free-licensed and listed in `CREDITS.md` and in the in-app credits (`src/credits.ts`).
- Never fetch at runtime from a third-party host. Library images are served from the app's own origin.

## Review Focus

1. **Drop-to-swap does not swap by accident:**
   - dragging a photo partly over a neighbour for a collage overlap still moves it, because the hit test uses the pointer over the target's slot;
   - multi-selection drags never swap;
   - locked or hidden targets never swap.
2. **Frame parity:** each new frame style looks the same on the canvas and in the export, with sampled pixels within ±6. Crop and reposition line up with the visible photo area of every new frame.
3. **Background image across 4 slides:**
   - cover mode spans the whole canvas with no seam at the cuts;
   - tile mode repeats seamlessly;
   - blur and darken match in export;
   - a library image picked while online still renders offline after a reload.
4. **A backup** of a project that uses an uploaded background imports with that background, including after the upload was deleted from "My backgrounds".
5. **Old projects:** solid, linear, photo and pattern backgrounds and the 7 old frame styles render exactly as before.

---

### Task 1: Frames (agent, worktree, port 5334)

- **New `FrameStyle` values:**
  - `tape`: two washi strips over the top corners;
  - `matte`: a thick white mat with a thin inner keyline;
  - `stamp`: a perforated postage-stamp edge;
  - `negative`: an orange film-negative border with sprocket holes;
  - `corners`: scrapbook photo corners;
  - `card`: a rounded white card with a soft shadow;
  - `instant`: a square instant-film border with a wide bottom.
- **Elements → new "Frames" tab** with at least 18 presets combining mask, frame and size:
  - with no photo selected, a click adds an empty frame centred near the view;
  - with photos selected, a click restyles them (frame + mask);
  - this behaviour is stated in a panel hint.
- **The Properties Frame picker** becomes visual thumbnails (MiniCanvas) of every style.
- **Tests:**
  - browser draw tests per new style, with inset geometry and visible pixels;
  - e2e: add a polaroid frame, drop a photo from the Photos panel into it, export, and check the frame and photo pixels;
  - e2e: restyle a selected photo with `stamp`.

### Task 2: Drop-to-swap and reposition (agent, worktree, port 5335)

- Swap on release over another visible, unlocked photo slot, with no modifier. Alt-drag moves only.
- While dragging a single photo, the would-be target gets an accent outline (a Konva rect, not exported).
- A "Reposition" button in the photo Properties, a "Reposition photo" context-menu item, and `Enter` on a selected photo all enter crop mode. `Esc` exits.
- **e2e:**
  - a plain drag onto a photo swaps;
  - a drag to empty canvas moves;
  - an Alt-drag onto a photo moves without swapping;
  - a locked target is not swapped;
  - the Reposition button enters crop and the drag pans the crop.

### Task 3: Background images (agent, worktree, port 5336)

- **`scripts/fetch-backgrounds.mjs`** (dev-only): about 20 Poly Haven `*_puresky` tonemapped JPGs and about 16 tileable textures (fabric, plaster, wood, sand, stone, paper), all CC0.
  - Skies are resized with `sips` to a 4096 px wide horizon band of about 0.6 MB. Textures become 1024 px tiles of about 0.2 MB. Each gets a 320 px thumbnail.
  - It writes `src/backgrounds/library.json` (`id`, `name`, `group: 'skies' | 'textures'`, `fit`, `width`, `height`, `source`).
  - It downloads into the scratchpad, never into the repo.
- **At least 10 generated texture styles** (paper, linen, kraft, marble, terrazzo, concrete, clouds, mesh, bokeh, grain), each with presets: at least 30 in total. They are deterministic by seed, seamless across cuts, and cached so a redraw doesn't recompute.
- **"My backgrounds":** upload JPG, PNG or WebP up to 25 MB, downscaled to 6000 px on the long edge. Soft delete. Included in backups.
- **Panel order:** Colour, Gradient, Textures (generated), Library (Skies, Textures, lazy thumbnails), My backgrounds, Your photos (existing), Abstract (existing). Blur, Darken and Scale (tile) controls apply to image kinds.
- **Workbox:** `globIgnores` covers the full-size library images, and a CacheFirst runtime cache serves `/backgrounds/library/`.
- **Tests:**
  - unit: the background model, library JSON integrity, and backup re-id of a user background;
  - browser: cover spans the canvas, tile repeats, and texture drawing is deterministic;
  - e2e: pick a sky, then export 4 slides (the cut columns continue); upload a background, back up, delete it, import, and it renders.

### Task 4: Known small issues (main session)

- Sticker search defers its input. Results are capped at 120, with "Show all N". `StickerGrid` is memoised and `add` is stable.
- Recent-row keys and test ids use `stickerKey`, and emoji get their real names.
- An in-app Credits dialog (from the home footer) is driven by `src/credits.ts`, which mirrors `CREDITS.md`.
- A Vite plugin runs both prepare scripts at `buildStart` and `configureServer`, so a plain `vite build` works.
- The prepare scripts compare file contents and prune stale files.

### Task 5: Verification

- Merge the three branches with `--no-ff`.
- Full unit/browser and e2e runs.
- A fresh Opus review, with one fix pass on Critical/Important findings.
- A browser walkthrough.

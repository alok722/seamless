# Seamless — Milestone 2: Postable Dump Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the M1 core loop into something the owner can post from. Specifically:
- a redesigned landing page
- generated seamless templates that photos flow into
- crop inside a frame, plus swap and replace
- rounded and bordered frames
- solid, gradient and blurred-photo backgrounds
- text in bundled fonts
- emoji and stickers

**Architecture:**
- **One drawing module** (`src/render/draw.ts`) draws every item kind and the background into a plain `CanvasRenderingContext2D`.
  - The export renderer calls it directly.
  - The Konva editor calls it from `Shape.sceneFunc` through `context._context`.
  - This gives editor/export parity by construction rather than by two parallel implementations.
- **Templates** are pure generator functions. Each takes (photo count, slides, format, variant) and returns slot rectangles plus optional background and decorations. `applyTemplate` turns one into a new document following spec §7.12.
- **The document schema** moves to version 2 with a migration. Every load path runs it, so M1 projects keep opening.

**Tech Stack:**
- Kept from M1: React 19, TypeScript strict, Vite 8, react-konva/Konva 10, zustand + immer, Dexie, Vitest (unit + browser), Playwright.
- New:
  - `lucide-react` (ISC): icons
  - `@fontsource/*` (OFL-1.1 / Apache-2.0): fonts, latin subset
  - `@twemoji/svg` (graphics CC-BY 4.0): emoji images
  - `emoji-datasource` (MIT, devDependency): emoji names and categories at build time

**Spec:** [docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md](../specs/2026-11-23-seamless-carousel-editor-design.md). This plan covers M2 ("Postable dump") in the revised §9. Read these sections before starting: §7.1 (visual design), §7.3–§7.8, §7.11, §7.12, §8. The M1 plan ([2026-11-23-m1-core-loop.md](2026-11-23-m1-core-loop.md)) describes the existing code.

## Global Constraints

- All M1 global constraints still hold:
  - slide width 1080; heights 1350/1080/1920/566
  - 1–20 slides
  - export names `01.jpg`…
  - ports 5199 (real data) and 5198 (dev), never changed
  - no runtime network calls
  - no code comments
- Git: commit directly on `main`, local only (owner's decision). Before each task's commit, an independent reviewer agent reviews that task's diff. Fix its findings, then commit.
- Every commit message ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Everything must work offline after first load: fonts, emoji and stickers are bundled and precached, never fetched from a CDN.
- Third-party assets must be OFL, Apache, MIT, ISC or CC-BY. Record each one in `CREDITS.md` at the repo root (name, licence, source) in the task that adds it.
- Existing `data-testid` values stay stable. Existing e2e specs must stay green; update a selector only when the element it targets is intentionally redesigned.
- The milestone ends with the builder verifying in the browser, then pausing for the owner (spec §12).

## Review Focus

1. **Opening an M1 project after the upgrade**, from IndexedDB or from a pending localStorage journal. It opens, looks the same and exports the same. Tested in Task 2.
2. **Exporting right after a reload**, before any font has been used on the page. The ZIP shows text in the chosen font, not a fallback. Tested in Task 7.
3. **Text or a sticker straddling a slide cut.** The two halves line up exactly across the exported slides. Tested in Tasks 7 and 8.
4. **Removed (hidden) photos and the template photo list.** A photo the user removed from the Photos panel must not reappear when a template is applied. Tested in Task 6.
5. **Emoji whose codes contain FE0F or ZWJ sequences** (❤️, 👩‍❤️‍👨, 🏳️‍🌈). The picker shows them, and the canvas and export draw them. Tested in Task 8.

---

## File Structure

```
CREDITS.md                         third-party asset licences
scripts/prepare-emoji.mjs          copies Twemoji SVGs to public/emoji/, writes src/stickers/emojiData.json
src/
  theme.ts                         Theme type, readTheme/applyTheme (localStorage 'seamless:theme')
  styles.css                       new tokens (light + dark), restyled home and editor chrome
  model/
    types.ts                       schema v2: BaseItem, PhotoItem, TextItem, StickerItem, Background union, TemplateRef
    migrate.ts                     migrateDoc(raw) -> ProjectDoc (v1 -> v2)
    geometry.ts                    + panCrop, zoomCrop, hitPhotoSlot
  render/
    draw.ts                        drawBackground, drawPhoto, drawText, drawSticker, drawItem, roundedRectPath
    assets.ts                      Assets type, blurredCover (cached), loaders for photos/stickers
    renderSlide.ts                 refactored onto draw.ts
  templates/
    types.ts                       SlotRect, TemplateLayout, TemplateFamily, TemplateOption, GenParams
    random.ts                      seeded rng (mulberry32)
    families/*.ts                  panorama, hero, grid, film, scattered, staggered, fullbleed
    catalog.ts                     listTemplates, templateById, signature/dedupe
    apply.ts                       applyTemplate (spec §7.12), photoOrder
  text/
    fonts.ts                       FONTS list, ensureFonts(doc)
    layout.ts                      layoutText(ctx, item) -> lines + height
    presets.ts                     TEXT_PRESETS
  stickers/
    emojiData.json                 generated: [{c: category, n: name, k: keywords, u: file code}]
    emoji.ts                       twemojiFile(unified), EMOJI_CATEGORIES, searchEmoji
    builtin/*.svg                  24 hand-drawn stickers (made for this project)
    builtin.ts                     BUILTIN_STICKERS, stickerUrl(ref), loadStickerImage(ref, px)
  store/editorStore.ts             + applyTemplate, setBackground, swapPhotos, setPhoto, cropId/setCropId
  ui/
    Icon re-exports from lucide-react used directly; ThemeToggle.tsx
    home/                          HomeScreen, HeroDrop, ProjectCard, EmptyTiles (restyled/new)
    templates/                     TemplateBrowserScreen.tsx (route /templates), TemplateThumb.tsx
    editor/
      LeftRail.tsx                 Templates, Photos, Text, Elements, Background
      TemplatesPanel.tsx, TextPanel.tsx, ElementsPanel.tsx, BackgroundPanel.tsx
      nodes/PhotoNode.tsx, TextNode.tsx, StickerNode.tsx, BackgroundNode.tsx
      CropOverlay.tsx, TextEditOverlay.tsx
      fields/SliderField.tsx, ColorField.tsx      gesture-aware inputs
      PropertiesPanel.tsx          per-kind sections
```

---

### Task 1: Design system and landing page

**Files:**
- Create: `src/theme.ts`, `src/theme.test.ts`, `src/ui/ThemeToggle.tsx`, `src/ui/home/HeroDrop.tsx`, `src/ui/home/EmptyTiles.tsx`, `CREDITS.md`
- Modify: `src/styles.css`, `src/main.tsx`, `src/App.tsx`, `src/ui/home/HomeScreen.tsx`, `src/ui/home/ProjectCard.tsx`, `src/ui/home/NewProjectButtons.tsx` (folded into HeroDrop, then deleted), `src/ui/editor/TopBar.tsx`, `src/ui/editor/LeftRail.tsx`, `e2e/home.spec.ts`, `package.json`

**Interfaces:**
- Produces:
  - `type Theme = 'system' | 'light' | 'dark'`
  - `readTheme(): Theme` (reads localStorage `seamless:theme`; anything invalid or a throwing localStorage gives `'system'`)
  - `applyTheme(t: Theme): void` (sets `document.documentElement.dataset.theme` and writes storage inside try/catch)
  - CSS tokens: `--bg --surface --surface-2 --line --text --muted --faint --accent --accent-soft --danger --radius-sm (8px) --radius (16px) --pill (999px)`
  - Button classes: `.btn`, `.btn--primary`, `.btn--ghost`, `.btn--pill`, `.btn--icon`

Design values (owner asked for the reference's look; the builder chose these values):
- light: `--bg #fafafa`, `--surface #ffffff`, `--surface-2 #f4f4f5`, `--line #e4e4e7`, `--text #0a0a0a`, `--muted #52525b`, `--faint #a1a1aa`, `--accent #16a34a`, `--accent-soft #dcfce7`
- dark: `--bg #0a0a0a`, `--surface #141414`, `--surface-2 #1c1c1e`, `--line #2a2a2e`, `--text #fafafa`, `--muted #a1a1aa`, `--faint #71717a`, `--accent #22c55e`, `--accent-soft #14532d`
- Font: the system stack (`-apple-system, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`).
- Primary button: `--text` background with `--bg` text, so it is black in light mode. The editor's selection colour stays `--accent`.

Page structure (spec §7.1):
- Top bar 64px: app mark (lucide `GalleryHorizontal` in a 32px rounded square) and "Seamless" on the left, `ThemeToggle` on the right.
- `HeroDrop` card: max-width 448px, padding 48px, 1px `--line` border, radius 16px, centred.
  - It contains: stacked-cards illustration (CSS only), "Create your carousel" (20px/500), "Drag & drop photos here" (14px muted), pill "Browse photos" (`data-testid="new-with-photos"`), formats line "JPG, PNG, WebP, HEIC" (12px faint), and a row of two text links: "Start from a template" (`data-testid="new-from-template"`, links to `/templates`) and "Blank project" (`data-testid="new-blank"`).
  - While importing, the browse button reads "Importing…" and is disabled.
- "Your projects" heading (30px/700, letter-spacing -0.75px) with the project grid.
  - Cards are bordered with 16px radius. The thumbnail area is `--surface-2`.
  - Actions are icon buttons (lucide `Pencil`, `Copy`, `Trash2`) with aria-labels "Rename", "Duplicate", "Delete", keeping the existing `card-*` test ids.
- With no projects, `EmptyTiles` shows three cards:
  - "Drop your photos": "8–15 shots from the trip or the party."
  - "Pick a layout": "Photos flow across slides into a seamless panorama."
  - "Export the ZIP": "Upload the slides to Instagram in order."
  - Each has a 36px `--accent-soft` icon tile (lucide `ImagePlus`, `LayoutTemplate`, `Download`).
- The install hint becomes a slim bordered notice under the hero.
- Editor chrome reuses the tokens. TopBar undo/redo/zoom buttons become lucide icons (`Undo2`, `Redo2`, `ZoomIn`, `ZoomOut`, `Maximize`) and keep their aria-labels. Rail buttons get icons.

- [ ] **Step 1: Write failing unit tests** in `src/theme.test.ts`:
  - `readTheme returns 'system' when storage is empty or holds 'purple'`
  - `applyTheme('dark') sets data-theme="dark" and readTheme then returns 'dark'`
  - `readTheme returns 'system' when localStorage.getItem throws` (stub with `vi.spyOn(Storage.prototype, 'getItem')`)
- [ ] **Step 2: Run** `npm run test:unit -- src/theme.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement `src/theme.ts`.** Call `applyTheme(readTheme())` in `main.tsx` before render. `ThemeToggle` cycles system → light → dark using lucide `Monitor`/`Sun`/`Moon`, with `aria-label="Theme: <name>"` and `data-testid="theme-toggle"`.
- [ ] **Step 4: Run** unit tests. Expected: PASS.
- [ ] **Step 5: Write failing e2e tests** in `e2e/home.spec.ts` (keep the existing tests):
  - `home shows the hero drop card`: the text "Create your carousel" is visible, and `new-with-photos`, `new-from-template` and `new-blank` are visible.
  - `empty home shows three getting-started tiles`: after `resetDb`, `[data-testid=empty-tile]` has count 3.
  - `theme toggle persists across reload`: click `theme-toggle` until `html[data-theme=dark]`, reload, and it is still dark.
- [ ] **Step 6: Run** `npx playwright test e2e/home.spec.ts`. Expected: the new tests FAIL.
- [ ] **Step 7: Install `lucide-react`.** Restyle `styles.css` (replace the M1 tokens; keep class names the editor uses), build `HeroDrop`, `EmptyTiles` and `ThemeToggle`, and restyle `ProjectCard`, `TopBar` and `LeftRail`. Delete `NewProjectButtons.tsx` once `HeroDrop` owns the file input. Add a `/templates` route that renders a placeholder heading "Templates" until Task 6. Start `CREDITS.md` with lucide.
- [ ] **Step 8: Run** `npm run typecheck && npm run lint && npm test && npm run test:e2e`. Expected: all PASS.
- [ ] **Step 9: Visual check.** Run `npm run dev`. Screenshot the home page empty, with 3 projects, and in dark mode, at 1440×900 and 1024×768. Fix anything misaligned. Screenshot the editor in both themes.
- [ ] **Step 10: Reviewer agent on the diff, fix, commit:** `feat: redesign landing page and app theme`.

---

### Task 1b: Home redesign v2, import progress, Instagram-ready export

Added on 2026-11-23 after the owner saw Task 1. The owner said the reference was only a starting point and asked for:
- a beautiful, minimal, enterprise-quality home page that does not feel machine-made, with good contrast
- visible upload (import) progress
- export settings that give Instagram the highest-quality upload it accepts

Design (builder's call, owner to judge):
- **Font and contrast:** UI font is Inter Variable (`@fontsource-variable/inter`, OFL, bundled), with tabular numbers for counts. Every text colour meets WCAG AA (4.5:1) on its background. `--faint` is reserved for borders and decoration, never body text.
- **Colour:** an ink-black primary, plus one blue accent used only for focus, selection and progress: light `#0a6cdb`, dark `#4ea1ff`.
- **No generic layout:** no feature-tile rows or icon-tile marketing blocks (the three getting-started tiles are removed).
- **The new-carousel drop zone is the product's own idea:**
  - a panoramic strip of slide frames joined edge to edge, with dashed cut lines and slide numbers
  - a soft continuous gradient running across every cut
  - a format segmented control (Portrait 4:5, Square 1:1, Story 9:16, Landscape 1.91:1) that reshapes the strip live and sets the new project's format
  - drop and browse, then "Start from a template" and "Blank canvas"
- **Drag over:** the accent outline appears and the copy reads "Release to import N photos".
- **During import:** the strip shows "Importing k of N", the current file name, a progress bar and each photo's thumbnail as it finishes.
- **Projects:**
  - "Recent" heading with a count and a name filter
  - wide cards whose thumbnail is the panorama strip with slide-cut overlays
  - name, "6 slides · Portrait", and relative time ("Edited 2 hours ago")
  - icon actions revealed on hover or focus
- **Editor:** importing shows a floating progress pill ("Importing 3 of 10") at the bottom centre.
- **Install hint and footer:** the install hint becomes a quiet footer line: storage status and "Stored on this Mac · works offline".

Interfaces:
- `importFiles(files, projectId, onProgress?: (p: { done: number; total: number; name: string; photo?: PhotoRecord }) => void)`
- `useImportProgress` zustand store: `{ active, done, total, name, thumbs: Blob[] }` with `start(total)`, `step(p)` and `finish()`
- `createProjectFromFiles(files, format = 'portrait')`
- `exportZip` options gain `maxBytes` (default `8 * 1024 * 1024`). For JPEG, a slide over the limit is re-encoded at quality −0.05 per step, down to a floor of 0.8. 2D contexts are created with `{ colorSpace: 'srgb' }`.
- The export dialog defaults to JPEG at 95%, with the note "Instagram-ready: 1080 px wide (Instagram's maximum), sRGB, under 8 MB per slide".

Tests:
- unit: `importFiles reports progress per file including failures`
- browser: `exportZip re-encodes a slide above maxBytes`
- e2e: `home shows import progress while importing` (assert `import-progress` visible with "of 3")
- e2e: `format picker sets the new project's format`
- e2e: `project filter narrows the list`
- update `home.spec` for the removed tiles

---

### Task 2: Schema v2, migration and shared drawing module

**Files:**
- Create: `src/model/migrate.ts`, `src/model/migrate.test.ts`, `src/render/draw.ts`, `src/render/draw.browser.test.ts`, `src/render/assets.ts`
- Modify: `src/model/types.ts`, `src/model/project.ts`, `src/model/testHelpers.ts`, `src/storage/projectsRepo.ts`, `src/storage/journal.ts`, `src/render/renderSlide.ts`, `src/render/renderSlide.browser.test.ts`, `src/export/exportZip.ts`, `src/ui/editor/ExportDialog.tsx`, `src/ui/editor/EditorScreen.tsx` (thumbnail)

**Interfaces:**
- Produces (`src/model/types.ts`):

```ts
interface BaseItem { id: string; x: number; y: number; width: number; height: number; rotation: number; opacity: number; origin: 'template' | 'user' }
interface PhotoItem extends BaseItem { kind: 'photo'; photoId: string | null; crop: Crop; cornerRadius: number; borderWidth: number; borderColor: string }
interface TextStyle { fontFamily: string; fontSize: number; fontWeight: 400 | 700; color: string; align: 'left' | 'center' | 'right'; letterSpacing: number; lineHeight: number; uppercase: boolean; stroke: { color: string; width: number } | null; shadow: { color: string; blur: number; offsetX: number; offsetY: number } | null; pill: { color: string; padding: number } | null }
interface TextItem extends BaseItem { kind: 'text'; text: string; style: TextStyle }
type StickerRef = { set: 'emoji'; code: string } | { set: 'builtin'; id: string }
interface StickerItem extends BaseItem { kind: 'sticker'; ref: StickerRef; flipX: boolean }
type Item = PhotoItem | TextItem | StickerItem
type Background =
  | { kind: 'solid'; color: string }
  | { kind: 'linear'; angle: number; stops: { offset: number; color: string }[] }
  | { kind: 'photo'; photoId: string; blur: number; dim: number }
interface TemplateRef { templateId: string; background: Background | null }
ProjectDoc.schemaVersion: 2; ProjectDoc.templateRef: TemplateRef | null
```

- Produces:
  - `migrateDoc(raw: unknown): ProjectDoc`. For v1, adds `opacity: 1`, `cornerRadius: 0`, `borderWidth: 0` and `borderColor: '#ffffff'` to every photo item and sets `schemaVersion: 2`. A v2 document passes through unchanged (same reference). Anything else throws `Error('Unsupported project version')`.
- Produces (`src/render/assets.ts`):
  - `interface Assets { photos: Map<string, ImageSource>; stickers: Map<string, ImageSource>; blurred(photoId: string, w: number, h: number, blur: number): HTMLCanvasElement | null }`
  - `stickerKey(ref: StickerRef): string` (`emoji:<code>` / `builtin:<id>`)
  - `blurredCover(img, w, h, blur): HTMLCanvasElement`. It renders at long edge ≤ 1600, draws the image "cover" with an overscan of `1 + 4 * blur / min(w, h)` so blurred edges do not fade, applies `ctx.filter = blur(<blur × scale>px)`, and is memoised by `photoId|w|h|blur`.
- Produces (`src/render/draw.ts`):
  - `roundedRectPath(ctx, w, h, r)`
  - `drawBackground(ctx, doc, assets, w, h)`:
    - `linear`: the angle is in degrees, 0 = left→right, across the whole canvas.
    - `photo`: the blurred cover, then black at `dim` alpha.
  - `drawPhoto(ctx, item, img | undefined)`:
    - local coordinates; clips to the rounded rect; draws the cover crop via `coverSourceRect`
    - border drawn **inside**: rounded rect inset by `borderWidth / 2`, `lineWidth = borderWidth`, radius `max(0, cornerRadius - borderWidth / 2)`
    - draws nothing for the image when `img` is undefined
  - `drawItem(ctx, item, assets)`: translate to the centre, rotate, `globalAlpha *= opacity`, translate to the top-left, then dispatch. Text and sticker dispatch to no-ops until Tasks 7 and 8.
- Consumes: M1 `coverSourceRect`, `isParked`, `renderSlide`, `renderStrip`, `exportZip`.
- Changes: `exportZip(doc, loadAssets: (doc) => Promise<Assets>, opts)` replaces the per-photo `loadImage` callback. The export dialog gains a warning: "N empty photo frames will export as background" when photo items have `photoId === null`.

- [ ] **Step 1: Failing unit tests** in `migrate.test.ts`:
  - `migrates a v1 photo item with default style fields`: exact v2 shape for a fixture v1 doc.
  - `returns v2 docs unchanged`, using `toBe`.
  - `throws on schemaVersion 3`.
  - `getProject returns migrated docs`: put a raw v1 record into fake-indexeddb with `db.projects.put` and read it back through `getProject`.
  - `readJournal migrates a v1 journal entry`.
- [ ] **Step 2: Failing browser tests** in `draw.browser.test.ts`:
  - `rounded corner leaves background pixels`: red photo, 100×100, cornerRadius 40, on white. Pixel (2,2) is white and (50,50) is red.
  - `border is drawn inside the frame`: borderWidth 10 in black. Pixel (5,50) is black, and pixel (-1,50) of a larger canvas stays background.
  - `opacity 0.5 halves the alpha`: on transparent, alpha at the centre is ≈128 ± 2.
  - `linear gradient spans the whole canvas`: a 3-slide doc, angle 0, stops black→white. Slide 1's left edge is ≈0, slide 3's right edge is ≈255, and the middle of slide 2 is ≈128 ± 4.
  - `blurred photo background has no dark fade at the edges`: a uniform red photo with blur 60. The corner pixel equals the centre pixel ± 3.
- [ ] **Step 3: Run** `npm test -- migrate draw`. Expected: FAIL.
- [ ] **Step 4: Implement** the types, `migrateDoc`, `assets.ts` and `draw.ts`, and refactor `renderSlide`/`renderStrip` onto `drawBackground` + `drawItem`.
  - Update `createProject`/`newPhotoItem`/`stripLayout` to v2 defaults.
  - Call `migrateDoc` in `getProject`, `listProjects`, `readJournal` and `duplicateProject`.
  - `EditorScreen` and `ExportDialog` build `Assets`: photos from the full blobs for export, from previews for thumbnails.
- [ ] **Step 5: Run** `npm run typecheck && npm test`. Expected: all PASS, including the existing M1 renderSlide/export tests.
- [ ] **Step 6: E2E** `e2e/migration.spec.ts`, `opens an M1 project`: seed IndexedDB through `page.evaluate` with a v1 doc plus a photo record (reuse the red.jpg fixture through the app's import, then rewrite the stored doc to v1 shape). Open it, then assert the item count and that export produces 1 file. Run it. Expected: PASS.
- [ ] **Step 7: Reviewer agent, fix, commit:** `feat: schema v2 with migration and shared drawing module`.

---

### Task 3: Editor nodes on the shared drawer; frame styling; Background panel

**Files:**
- Create: `src/ui/editor/nodes/PhotoNode.tsx` (moved from `src/ui/editor/PhotoNode.tsx`), `src/ui/editor/nodes/BackgroundNode.tsx`, `src/ui/editor/fields/SliderField.tsx`, `src/ui/editor/fields/ColorField.tsx`, `src/ui/editor/BackgroundPanel.tsx`
- Modify: `src/ui/editor/CanvasView.tsx`, `src/ui/editor/PropertiesPanel.tsx`, `src/ui/editor/LeftRail.tsx`, `src/ui/editor/EditorScreen.tsx`, `src/store/editorStore.ts`, `src/store/editorStore.test.ts`, `e2e/editor.spec.ts`

**Interfaces:**
- Consumes: `drawPhoto`, `drawBackground`, `Assets`, `blurredCover` (Task 2).
- Produces:
  - store `setBackground(bg: Background): void` (one commit)
  - store `updateItems(ids: string[], patch: Partial<PhotoItem> | Partial<StickerItem> | Partial<TextItem>): void`
  - `SliderField({label, testId, min, max, step, value, onGesture(v)})`: `beginGesture` on pointerdown/focus, `updateGesture` on input, `endGesture` on pointerup/blur/change. Keyboard arrows commit one step each.
  - `ColorField({label, testId, value, onGesture(v)})`: native `<input type=color>` plus a hex text box. An eyedropper button appears only when `'EyeDropper' in window`.
  - `PanelKey = 'templates' | 'photos' | 'text' | 'elements' | 'background'`.

Approach:
- `PhotoNode` becomes a Konva `Shape` (name `item`, id = item id).
  - `sceneFunc` calls `drawPhoto(ctx._context, {...item, width: shape.width(), height: shape.height()}, img)`, so the live transform needs no special crop code.
  - `hitFunc` is the full rect.
  - An empty slot or an unloaded image shows an editor-only placeholder as a sibling Group: `--surface-2`-coloured rect with a 48px "+" (lucide `ImagePlus` drawn as a Konva `Path`). It does not listen to events.
- `BackgroundNode` is a non-listening `Shape` calling `drawBackground` under the existing `canvas-bg` hit rect.
- Properties for a photo: existing fields, plus "Corner radius" 0–300 (`prop-radius`), "Border" width 0–80 (`prop-border`) with colour (`prop-border-color`), and "Opacity" 0–100% (`prop-opacity`).
- Background panel (`rail-background`):
  - Solid: 12 swatches (`bg-solid-<i>`: `#ffffff #f5f0e8 #fde2e4 #e2ece9 #dbe7f6 #fff1c1 #111111 #2b2b2b #1f3a5f #3d2c2e #c9ada7 #84a59d`) plus a ColorField.
  - Gradient: 8 presets of two stops each (`bg-gradient-<i>`), plus an angle slider 0–360 and two ColorFields.
  - Photo: thumbnails of the project's photos (`bg-photo-<i>`); clicking one sets `{kind:'photo', blur: 40, dim: 0.1}`; blur slider 0–120 and dim slider 0–60%.

- [ ] **Step 1: Failing store tests:**
  - `setBackground is one undo step`
  - `updateItems patches several items in one commit`
  - `slider gesture produces a single undo step`: begin, three updates, end, undo restores the original.
- [ ] **Step 2: Run** `npm run test:unit -- editorStore`. Expected: FAIL.
- [ ] **Step 3: Implement the store actions.** Run again. Expected: PASS.
- [ ] **Step 4: Failing e2e tests** in `e2e/editor.spec.ts`:
  - `corner radius slider rounds the frame`: select an item, set `prop-radius` to 120, then read the canvas pixel at the item's top-left corner via `page.evaluate` on the Konva stage `toCanvas()`. It is background-white.
  - `background panel gradient applies and undoes`: open `rail-background`, click `bg-gradient-0`, `state().background.kind === 'linear'`, then Cmd+Z returns `'solid'`.
  - `blurred photo background`: click `bg-photo-0` and assert `state().background.kind === 'photo'`.
- [ ] **Step 5: Run** them. Expected: FAIL.
- [ ] **Step 6: Implement** the nodes, fields, panel and properties.
- [ ] **Step 7: Run** `npm run typecheck && npm run lint && npm test && npm run test:e2e`. Expected: all PASS (the M1 resize-handle and drag tests included).
- [ ] **Step 8: Reviewer agent, fix, commit:** `feat: frame styling and backgrounds on the shared drawer`.

---

### Task 4: Crop inside a frame, replace, swap and fill empty frames

**Files:**
- Modify: `src/model/geometry.ts`, `src/model/geometry.test.ts`, `src/store/editorStore.ts`, `src/store/editorStore.test.ts`, `src/ui/editor/nodes/PhotoNode.tsx`, `src/ui/editor/CanvasView.tsx`, `src/ui/editor/PhotosPanel.tsx`, `src/ui/editor/PropertiesPanel.tsx`, `src/ui/editor/useShortcuts.ts`
- Create: `src/ui/editor/CropOverlay.tsx`, `e2e/crop.spec.ts`

**Interfaces:**
- Produces (`geometry.ts`):
  - `panCrop(img: Size, box: Size, crop: Crop, dx: number, dy: number): Crop`. Here `dx, dy` is the image movement in box pixels: dragging right shows more of the left. Focus is clamped so the cover rect stays inside the image.
  - `zoomCrop(img: Size, box: Size, crop: Crop, factor: number): Crop`. Zoom is clamped to [1, 5], then focus is re-clamped.
  - `hitPhotoSlot(items: Item[], canvasWidth: number, p: {x: number; y: number}): PhotoItem | null`. Returns the topmost non-parked photo item whose rotated box contains `p`.
- Produces (store):
  - `cropId: string | null` and `setCropId(id: string | null)`. Entering crop calls `beginGesture`; leaving calls `endGesture`, so a whole crop session is one undo step.
  - `cropBy(dx, dy)` / `cropZoom(factor)`, both via `updateGesture`.
  - `setPhoto(itemId, photoId)`: sets the photo and resets crop to `{0.5, 0.5, 1}`; one commit.
  - `swapPhotos(aId, bId)`: swaps `photoId` and `crop` (crop travels with the photo, §7.12); one commit.
  - `fillEmpty(photoIds: string[])`: fills empty frames in reading order (sorted by `y` band of 100px, then `x`); one commit.

Interaction:
- Double-click a photo with a photo enters crop mode. While in crop mode:
  - `CropOverlay` draws the whole image at 35% opacity outside the frame, plus the frame outline.
  - Dragging pans; wheel or pinch zooms (`cropZoom(1.0015 ** -deltaY)`).
  - Enter, Escape, a click outside or a double-click exits.
  - `useShortcuts` routes Escape and Enter to exiting crop and ignores Delete and the arrows while cropping.
- Double-click an empty frame: opens the file picker, imports, then `setPhoto`.
- Drop from the Photos panel or Finder onto a frame: `hitPhotoSlot` at the drop point. A hit calls `setPhoto` (Finder: the first file goes to the frame, the rest are added as free photos). A miss keeps the M1 behaviour.
- Option-drag a frame: on drag end over another frame (`hitPhotoSlot` at the pointer, excluding itself), call `swapPhotos` and snap the dragged frame back to its start position, all in one undo step. Without Option, the M1 move behaviour.
- Properties for a photo add three buttons: "Crop" (`prop-crop`), "Replace photo" (`prop-replace`, opens the picker) and "Fill empty frames" (`prop-fill-empty`, shown only when the project has empty frames and unused photos). The Photos panel shows the same "Fill empty frames" action when nothing is selected.

- [ ] **Step 1: Failing unit tests:**
  - `panCrop moves focus opposite to drag`: 2000×1000 image in a 500×500 box, crop centre zoom 1, `dx=+100` → `focusX` < 0.5.
  - `panCrop clamps at the image edge`: a huge `dx` gives a focus that makes `coverSourceRect(...).sx === 0`.
  - `zoomCrop clamps to 1..5`.
  - `hitPhotoSlot returns topmost and skips parked`.
  - Store: `crop session is one undo step`, `swapPhotos swaps photo and crop`, `setPhoto resets crop`, `fillEmpty fills in reading order and skips filled frames`.
- [ ] **Step 2: Run** them. Expected: FAIL.
- [ ] **Step 3: Implement** the geometry and store functions. Run. Expected: PASS.
- [ ] **Step 4: Failing e2e tests** in `e2e/crop.spec.ts`:
  - `double-click enters crop, drag pans, Escape exits, undo restores`: crop focus changes after the drag; one Cmd+Z restores the original crop.
  - `drop panel photo on a frame replaces its photo`.
  - `option-drag swaps two frames`: photoIds swap, positions are unchanged.
  - `double-click empty frame fills it from the file chooser`: use `page.waitForEvent('filechooser')`.
- [ ] **Step 5: Run.** Expected: FAIL. **Implement the UI. Run** the full suite plus e2e. Expected: PASS.
- [ ] **Step 6: Reviewer agent, fix, commit:** `feat: crop inside frames, replace, swap, fill empty frames`.

---

### Task 5: Template engine

**Files:**
- Create: `src/templates/types.ts`, `random.ts`, `families/panorama.ts`, `families/hero.ts`, `families/grid.ts`, `families/film.ts`, `families/scattered.ts`, `families/staggered.ts`, `families/fullbleed.ts`, `catalog.ts`, `catalog.test.ts`, `apply.ts`, `apply.test.ts`
- Modify: `src/store/editorStore.ts`, `src/store/editorStore.test.ts`

**Interfaces:**
- Produces:

```ts
type Style = 'panorama' | 'hero' | 'grid' | 'film' | 'scattered' | 'staggered' | 'fullbleed'
interface GenParams { photoCount: number; slides: number; format: Format; variant: number }
interface SlotRect { x: number; y: number; width: number; height: number; rotation: number }
interface TemplateLayout { slots: SlotRect[]; slotStyle: { cornerRadius: number; borderWidth: number; borderColor: string }; background: Background | null; decorations: Item[] }
interface TemplateFamily { id: Style; name: string; variants: number; generate(p: GenParams): TemplateLayout | null }
interface TemplateOption { id: string; family: Style; name: string; layout: TemplateLayout }
listTemplates(photoCount: number, slides: number, format: Format): TemplateOption[]
templateById(id: string, photoCount: number, slides: number, format: Format): TemplateOption | null
photoOrder(doc: ProjectDoc, allPhotoIds: string[]): string[]
applyTemplate(doc: ProjectDoc, option: TemplateOption, photoIds: (string | null)[]): ProjectDoc
```

- `id` is `<family>:<variant>`. `generate` returns exactly `photoCount` slots, or `null` when the family cannot fit.
- `rng(seed)` is mulberry32. Seed = `variant * 7919 + photoCount * 31 + slides`.
- Variants pick gap ∈ {0, 16, 32}, outer margin ∈ {0, 48} and cornerRadius ∈ {0, 24} from the variant index, plus a seeded arrangement. Each family has 6 variants.
- Dedupe: a signature built from slots rounded to 20px plus the style values. Drop exact signature repeats.
- Sort order:
  1. family order panorama, hero, grid, staggered, fullbleed, film, scattered
  2. variant ascending

Family algorithms (W = slides × 1080, H = format height, g = gap, m = margin):
- **panorama**:
  - Rows r = 1 if photos/slides ≤ 2, otherwise 2.
  - Split photos across rows evenly (earlier rows take the extra).
  - In each row, widths are proportional to seeded weights in [0.7, 1.3] across `W - 2m`.
  - Nudge boundaries so none lies within 80px of a slide cut. Photos straddle cuts on purpose.
  - Odd variants inset rows vertically by a seeded 0–12% of H.
- **hero**:
  - k = min(slides, ceil(photos / 3)) heroes, centred on slides spread evenly, each 64% of H tall and 820px wide.
  - The remaining photos are equal frames in the other band (bottom on even variants, top on odd), centred on slide cuts and spread evenly across the canvas.
  - Returns null when photos < slides / 2.
- **grid**:
  - Rows r = max(1, round(sqrt(photos × H / W))).
  - Distribute photos per row evenly; each row splits `W - 2m` evenly.
  - Mosaic variants (3–5) use seeded row heights and cell weights in [0.6, 1.4].
- **film**:
  - Background `#111111`; frames 74% of H tall in one row, equal widths, white `borderWidth` 0, gap ≥ 24.
  - Returns null when photos/slides > 4.
- **scattered**:
  - Background `#f5f0e8`; jittered grid cells; frames 70% of the cell, rotation in seeded ±8°, white border 24, radius 0.
  - Overlap is allowed. Rotated bounds must stay inside the canvas.
- **staggered**:
  - One column per photo across W, column height alternating 72% / 86% of H, aligned top and bottom alternately.
  - Returns null when photos/slides > 3.
- **fullbleed**:
  - Slot 0 covers the whole canvas.
  - The other photos are inset frames 380–520px wide (seeded) with white border 16, centred on alternating slides at varied heights, never on a cut.
  - With 1 photo, a single slot.

`applyTemplate` rules (spec §7.12, with one ruling):
- Remove every `origin: 'template'` item, plus every photo item whose `photoId` is in `photoIds`. Ruling: a photo appears at most once, so free photos of placed photos move into slots.
- Add one photo item per slot (`origin: 'template'`, slotStyle, `photoId = photoIds[i] ?? null`). Crop is copied from the removed item that held the same photo, otherwise the default.
- Then the template decorations (`origin: 'template'`), then the kept user items, which stay on top.
- Background:
  - If `doc.background` deep-equals `doc.templateRef?.background ?? {kind:'solid', color:'#ffffff'}`, the user has not changed it, so it becomes `layout.background ?? {kind:'solid', color:'#ffffff'}`.
  - Otherwise it is kept.
- `templateRef = { templateId: option.id, background: layout.background }`.
- `photoOrder`: photos currently in photo items sorted in reading order (same banding as `fillEmpty`), then the remaining `allPhotoIds` in the given order, without duplicates.

- [ ] **Step 1: Failing tests** in `catalog.test.ts`:
  - `at least 30 visibly distinct templates for travel and party dumps`: `listTemplates(10, 4, 'portrait')`, `listTemplates(8, 3, 'portrait')`, `listTemplates(15, 6, 'portrait')`, `listTemplates(12, 5, 'square')` each have length ≥ 30.
  - `every template has exactly N slots`.
  - `several options across the supported range`: for every n in 1..40 and slides in 1..20 with 0.5 ≤ n/slides ≤ 4, every format, length ≥ 5.
  - `always at least one option`: n = 40, slides = 1 → length ≥ 1.
  - `slots stay inside the canvas`: rotated bounds within [-1, W+1] × [-1, H+1] for every option in the grid above.
  - `frames are big enough to see`: every slot is ≥ 60 × 60 when n/slides ≤ 4.
  - `non-scattered families do not overlap`: pairwise intersection area ≤ 1px² for unrotated slots.
  - `panorama layouts cross slide cuts`: for slides > 1, some slot has `x < k×1080 < x + width` for some k.
  - `deterministic`: two calls give equal results.
  - `fast enough`: `listTemplates(40, 20, 'story')` takes < 300 ms.
- [ ] **Step 2: Failing tests** in `apply.test.ts`:
  - `fills slots in order and leaves extra slots empty`
  - `keeps user text and stickers above slots`
  - `replaces template decorations`
  - `crop travels with the photo`
  - `background follows the template unless the user changed it`
  - `photoOrder reads current slots first`
  - Store: `applyTemplate is one undo step`
- [ ] **Step 3: Run** `npm run test:unit -- templates editorStore`. Expected: FAIL.
- [ ] **Step 4: Implement** the families, catalog, apply and the store action `applyTemplate(option, photoIds)`.
- [ ] **Step 5: Run.** Expected: PASS. If a family misses the ≥ 5 or ≥ 30 bars, add variants to that family. Never lower the bar.
- [ ] **Step 6: Reviewer agent, fix, commit:** `feat: template engine with seven generated families`.

---

### Task 6: Templates panel, photos-first flow and template browser

**Files:**
- Create: `src/ui/editor/TemplatesPanel.tsx`, `src/ui/templates/TemplateThumb.tsx`, `src/ui/templates/TemplateBrowserScreen.tsx`, `e2e/templates.spec.ts`
- Modify: `src/ui/home/createFromPhotos.ts`, `src/App.tsx`, `src/ui/editor/EditorScreen.tsx`, `src/ui/editor/LeftRail.tsx`, `src/storage/projectsRepo.ts`

**Interfaces:**
- Consumes: `listTemplates`, `templateById`, `applyTemplate`, `photoOrder` (Task 5); `renderStrip` and `Assets` (Task 2).
- Produces:
  - `TemplateThumb({option, doc, assets, height})`: renders `renderStrip(applyTemplate(doc, option, ids), assets, height)` into a canvas, using photo **thumbs** (400px) for speed.
  - Route `/templates` renders the template browser.
  - Editor URL `/p/:id?panel=<PanelKey>` opens that panel.

Behaviour:
- **TemplatesPanel** (rail icon lucide `LayoutTemplate`, test id `rail-templates`):
  - Header: "N photos · S slides". N counts project photos that are not hidden (Review Focus 4).
  - Style chips: All plus the seven families (`tpl-filter-<style>`).
  - A "Shuffle" button (`tpl-shuffle`) applies the current template with a seeded shuffle of `photoOrder`.
  - A 2-column list of thumbnails (`tpl-<id>`), 96px tall, lazily rendered with IntersectionObserver.
  - Clicking one applies it as one undo step and marks it as current (`aria-pressed`).
  - Changing slide count or format re-lists. No automatic re-apply; that is M6's "Re-layout".
- **Photos-first:** `createProjectFromFiles` applies `listTemplates(n, suggestSlides(n), 'portrait')[0]` instead of `stripLayout`, then navigates to `/p/:id?panel=templates`.
- **Template browser** `/templates`:
  - The page uses the Task 1 styling. Controls: format segmented control, slides stepper 1–20 (default 4), photos stepper 1–40 (default 10), style chips.
  - Thumbnails show grey frames on the template background.
  - Clicking one creates a project named "Untitled" with that layout and all frames empty, then navigates to `/p/:id?panel=photos`.
  - A back link returns home.

- [ ] **Step 1: Failing e2e tests** in `e2e/templates.spec.ts`:
  - `photos-first opens templates panel with a template applied`: import 10 copies of `tests/fixtures/gradient.jpg`. The URL has `panel=templates`, `state().templateRef` is not null, and the panel shows ≥ 30 thumbs.
  - `clicking another template reflows the same photos and undo restores`: the set of photoIds is unchanged, the positions change, one Cmd+Z restores the earlier positions.
  - `removed photos are not pulled back in`: remove an unused photo (add one extra, then remove it), apply a template, and that photo is not in any item.
  - `template-first creates empty frames`: home → `new-from-template` → pick the first thumb. The editor shows the expected number of items, all with `photoId === null`. Then import 3 photos, click `prop-fill-empty` in the Photos panel, and 3 frames are filled.
  - `style filter narrows the list`: with `tpl-filter-film`, every visible thumb id starts with `film:`.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.** Keep `stripLayout` exported (M1 tests use it).
- [ ] **Step 4: Run** the full suite plus e2e. Expected: PASS.
- [ ] **Step 5: Browser check** with `samples/01–10.jpg`. Screenshot four different templates and check they look like seamless dumps: photos crossing cuts and no stray gaps at slide edges. Tune family constants if something looks off, and keep the tests green.
- [ ] **Step 6: Reviewer agent, fix, commit:** `feat: templates panel, photos-first auto-layout, template browser`.

---

### Task 7: Text

**Files:**
- Create: `src/text/fonts.ts`, `src/text/layout.ts`, `src/text/layout.browser.test.ts`, `src/text/presets.ts`, `src/ui/editor/nodes/TextNode.tsx`, `src/ui/editor/TextEditOverlay.tsx`, `src/ui/editor/TextPanel.tsx`, `e2e/text.spec.ts`
- Modify: `src/render/draw.ts`, `src/render/draw.browser.test.ts`, `src/export/exportZip.ts`, `src/ui/editor/PropertiesPanel.tsx`, `src/ui/editor/CanvasView.tsx`, `src/ui/editor/LeftRail.tsx`, `src/store/editorStore.ts`, `src/main.tsx`, `package.json`, `CREDITS.md`

**Interfaces:**
- Produces:
  - `FONTS: { family: string; category: 'sans' | 'serif' | 'display' | 'handwritten' | 'mono'; bold: boolean }[]`:
    - Inter, Poppins, Montserrat, Oswald, Bebas Neue (no bold), Anton (no bold)
    - Playfair Display, DM Serif Display (no bold), Lora, Abril Fatface (no bold)
    - Caveat, Dancing Script, Permanent Marker (no bold), Pacifico (no bold)
    - Space Mono
  - Each is imported from `@fontsource/<slug>/latin-400.css` and, when `bold`, `latin-700.css`.
  - `ensureFonts(doc: ProjectDoc): Promise<void>`: `document.fonts.load('<weight> 64px "<family>"')` for each distinct text style in the doc.
  - `layoutText(ctx, item: TextItem): { lines: { text: string; width: number }[]; lineHeightPx: number; height: number }`:
    - word wrap within `item.width`, letter spacing via `ctx.letterSpacing`
    - explicit `\n` respected, `uppercase` applied before measuring
    - a single word longer than the width is broken by character
  - `measureTextHeight(item: TextItem): number`: an offscreen canvas plus `layoutText` (plus pill padding × 2).
  - `drawText(ctx, item)`: draws the pill (rounded rect, radius = `fontSize × 0.35`), then the shadow, stroke (`lineJoin = 'round'`, drawn before the fill) and fill per line with alignment.
  - `TEXT_PRESETS`, each `{ id, label, text, style: TextStyle, width }`:
    - `headline` (Anton 160, white, uppercase, black shadow)
    - `caption` (Inter 44, `#111111`)
    - `date` ("GOA '26", Bebas Neue 120, white, letterSpacing 8)
    - `location` ("Somewhere nice", Inter 40 bold, `#111111` on a white pill)
    - `handwritten` (Caveat 80, `#111111`)
    - `swipe` ("swipe →", Inter 40, white, `#000000` 40% pill)
  - Store `addText(item: TextItem)`, which selects it, and `updateText(id, patch: { text?: string; style?: Partial<TextStyle>; width?: number })`. Both recompute `height` with an injected `measure: (item) => number`. `createEditorStore(doc, { measureText })` defaults to `() => item.height` in unit tests.

Editor behaviour:
- `TextNode` is a `Shape` with `sceneFunc → drawText`.
- The Transformer for text enables corner anchors plus `middle-left`/`middle-right`. On transform end:
  - corner anchor: `fontSize ×= newWidth / oldWidth` (pill padding and stroke width scale too) and width scales
  - side anchor: width only
  - either way, height is recomputed
- Double-click opens `TextEditOverlay`: a textarea placed over the item's screen box and rotated with CSS, with matching font and size × viewport scale.
  - Cmd+Enter, Escape or blur commits through `updateText`.
  - An empty text on commit deletes the item.
- TextPanel: buttons for "Add heading" and "Add text", the six presets rendered in their own font, and the font list, which sets the selected text's font.
  - New text is placed in the centre of the slide nearest the viewport centre, width 800.
- Properties for text:
  - font select (each option in its font), size 8–600, Bold toggle (disabled when the font has no bold), colour
  - align (3 icon buttons), letter spacing −10–60, line height 0.8–2.4
  - Uppercase toggle, opacity
  - Outline toggle (colour, width 1–40), Shadow toggle (colour, blur 0–60, offset), Pill toggle (colour, padding 0–120)
  - Every slider and colour uses the Task 3 fields, so each drag is one undo step.
- Export and thumbnails call `await ensureFonts(doc)` before rendering.

- [ ] **Step 1: Failing browser tests:**
  - `layoutText wraps on width`
  - `honours newlines`
  - `breaks an overlong word`
  - `uppercase changes measured width`
  - In `draw.browser.test.ts`:
    - `text across a cut lines up`: text item from x = 900 to 1300 on a 2-slide doc. `renderSlide(1)` column 179 and `renderSlide(2)` column 0 match `renderStrip` at full scale ± 2 per channel.
    - `export waits for fonts`: Review Focus 2. In a fresh page with no Pacifico text drawn yet, `exportZip` slide 1 equals a render done after `await document.fonts.load('400 64px "Pacifico"')`, pixel-identical.
- [ ] **Step 2: Run** `npm run test:browser -- text draw`. Expected: FAIL.
- [ ] **Step 3: Install** the 15 `@fontsource` packages. Add them to `CREDITS.md` after checking each `license` field with `npm view @fontsource/<slug> license` (OFL-1.1 or Apache-2.0 only). Implement `fonts.ts`, `layout.ts`, `drawText` and the export `ensureFonts`.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Failing e2e tests** in `e2e/text.spec.ts`:
  - `add heading, edit text, change font, undo`: `rail-text` → `text-add-heading`, double-click the item, type "Hello Goa", Cmd+Enter. `state().items.at(-1).text === 'Hello Goa'`. Choose Pacifico in `prop-font`; the store's fontFamily is updated. Cmd+Z restores the earlier font.
  - `typing in the overlay does not trigger shortcuts`: Backspace inside the overlay does not delete the item.
  - `corner resize scales font size`.
  - `text survives template switch`.
- [ ] **Step 6: Implement the UI. Run** the full suite plus e2e. Expected: PASS.
- [ ] **Step 7: Reviewer agent, fix, commit:** `feat: text with bundled fonts, styling and presets`.

---

### Task 8: Emoji and stickers

**Files:**
- Create: `scripts/prepare-emoji.mjs`, `src/stickers/emojiData.json` (generated, committed), `src/stickers/emoji.ts`, `src/stickers/emoji.test.ts`, `src/stickers/builtin/*.svg` (24 files), `src/stickers/builtin.ts`, `src/ui/editor/nodes/StickerNode.tsx`, `src/ui/editor/ElementsPanel.tsx`, `e2e/stickers.spec.ts`
- Modify: `package.json` (devDependency `emoji-datasource`, dependency `@twemoji/svg`; scripts `dev`, `build`, `app`, `test` and `test:unit` run `node scripts/prepare-emoji.mjs` first), `.gitignore` (`/public/emoji/`), `src/render/draw.ts`, `src/render/assets.ts`, `src/export/exportZip.ts`, `src/ui/editor/PropertiesPanel.tsx`, `src/ui/editor/CanvasView.tsx`, `src/ui/editor/LeftRail.tsx`, `CREDITS.md`

**Interfaces:**
- Produces:
  - `twemojiFile(unified: string): string`: lower-case. If the sequence contains `200D`, keep `fe0f`; otherwise strip every `fe0f`. Matches Twemoji's own file naming.
  - `prepare-emoji.mjs`:
    - Reads `emoji-datasource/emoji.json` and drops category `Component`.
    - Keeps entries whose `twemojiFile` exists in `@twemoji/svg`.
    - Writes `emojiData.json` sorted by `sort_order` as `{c, n, k, u}`, where `k` = `short_names`.
    - Copies the matching SVGs to `public/emoji/<u>.svg`, skipping a file that already exists with the same size.
    - Idempotent.
  - `EMOJI_CATEGORIES` (datasource category names in datasource order) and `searchEmoji(q: string): EmojiEntry[]` (case-insensitive over `n` and `k`).
  - `BUILTIN_STICKERS: { id: string; label: string; url: string }[]` from `import.meta.glob('./builtin/*.svg', { eager: true, query: '?url', import: 'default' })`.
  - `stickerUrl(ref: StickerRef): string`: `/emoji/<code>.svg` or the builtin url.
  - `loadStickerImage(ref, px): Promise<HTMLImageElement>`: fetches the SVG text, sets `width` and `height` attributes on the root `<svg>` to `px`, loads it from a Blob URL and awaits `decode()`. An explicit size keeps it crisp and avoids a 0×0 natural size.
  - `drawSticker(ctx, item, img)`: applies `flipX`, draws the image to fill the box (contain, centred).
  - The editor loads stickers at 512px. Export loads at `ceil(max(w, h) / 64) × 64`, capped at 2048.
- Builtin sticker ids (simple flat SVGs drawn for this project, 2–3 colours each): `heart`, `heart-outline`, `sparkle`, `sparkles`, `star`, `sun`, `moon`, `cloud`, `plane`, `camera`, `palm`, `wave`, `mountain`, `cocktail`, `confetti`, `balloon`, `party-hat`, `music`, `arrow-right`, `arrow-curve`, `swipe-hint`, `tape-beige`, `tape-pink`, `scribble-circle`.

Behaviour:
- ElementsPanel (rail lucide `Smile`, `rail-elements`) has two tabs, Stickers and Emoji.
  - Emoji tab: search box, category tabs, a lazy `<img loading="lazy">` grid, test ids `emoji-<u>`.
  - Clicking one adds a 240×240 sticker (`origin: 'user'`) at the centre of the slide nearest the viewport centre, and selects it.
- Sticker properties: X, Y, size, rotate, opacity, Flip toggle, arrange, delete. The Transformer keeps the aspect ratio for stickers.

- [ ] **Step 1: Failing unit tests** in `emoji.test.ts`:
  - `twemojiFile strips fe0f without zwj`: `'2764-FE0F'` → `'2764'`.
  - `keeps fe0f in zwj sequences`: `'1F3F3-FE0F-200D-1F308'` → `'1f3f3-fe0f-200d-1f308'`.
  - `every emojiData entry has an svg`: `fs.existsSync('public/emoji/<u>.svg')` for all. The test runs after the prepare script; the `test` script runs prepare first.
  - `searchEmoji('pizza') finds 🍕`
  - `includes ❤️, 👩‍❤️‍👨 and 🏳️‍🌈`
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** the script and `emoji.ts`, add the npm script hooks, and record Twemoji (CC-BY 4.0, graphics) and emoji-datasource (MIT) in `CREDITS.md`. Run. Expected: PASS.
- [ ] **Step 4: Failing browser test** in `draw.browser.test.ts`: `sticker across a cut lines up` (same method as the text test), plus `flipX mirrors the sticker` (an asymmetric builtin `arrow-right` gets its dark pixels on the other side).
- [ ] **Step 5: Draw the 24 builtin SVGs**, implement `builtin.ts`, `drawSticker`, the assets and export loading. Run. Expected: PASS.
- [ ] **Step 6: Failing e2e tests** in `e2e/stickers.spec.ts`:
  - `add emoji from search`: type "party" and click the first result; a sticker item exists and the canvas has non-background pixels at its centre.
  - `add builtin sticker, flip, undo`.
  - `export includes sticker`: the slide 1 pixel at the sticker centre is not background.
  - `emoji works offline`: in the app build on 5199 (extend `playwright.app.config.ts`'s offline spec), go offline, open the Emoji tab, add ❤️, and the canvas shows it.
- [ ] **Step 7: Implement the UI. Run** the full suite plus e2e plus offline. Expected: PASS.
- [ ] **Step 8: Reviewer agent, fix, commit:** `feat: emoji picker and starter stickers`.

---

### Task 9: Milestone verification and hand-off

- [ ] **Step 1: E2E** `e2e/m2-flows.spec.ts`:
  - `travel dump end to end`: import 10 photos, pick a panorama template, crop one photo, add the `date` preset, add a ✈️ emoji, set a gradient background, export. The ZIP has `suggestSlides(10)` = 4 JPEGs, each 1080×1350, and adjacent slides match across the cut (last column of slide k vs first column of slide k+1, mean channel difference < 12).
  - `party dump end to end`: 15 photos, a scattered template, a `headline` preset, export 6 files.
- [ ] **Step 2: Run everything:** `npm run typecheck && npm run lint && npm test && npm run test:e2e && npx playwright test -c playwright.app.config.ts`. Expected: all PASS. Record the counts.
- [ ] **Step 3: Final review.** Dispatch a fresh reviewer on the most capable model over `git diff <M1 head 8db187d>..HEAD`, with the spec, this plan and its Review Focus. Re-grade the findings. Fix Critical and Important ones with a failing test first. List Minors as deferred.
- [ ] **Step 4: Browser walkthrough on 5199** with `samples/`: a travel dump (10), a party dump (15), a template-first project, dark mode, and a reload mid-edit. Unzip one export and look at the slides side by side.
- [ ] **Step 5: Pause for the owner.** Send run instructions, what to try, the rulings and the deferred minors.

---

## Rulings already made in this plan (owner may overrule)

- Free photos move into slots when a template is applied. Each photo appears at most once, so the spec's "free photos are kept" holds only for photos not being placed.
- Italic text is deferred to M5. The bundled latin subset ships only regular and bold faces, and synthetic italics would differ between the editor and export.
- No automatic re-layout when the slide count changes. The Templates panel re-lists for the new count, and one click re-applies. "Re-layout for N slides" stays in M6.
- Shapes, sticker uploads and custom fonts are deferred to M5. Shape masks, shadow and photo flip are deferred to M3.
- Recent colours are not kept. The eyedropper appears only where the browser supports it (Chrome).

## Later milestones (each gets its own plan after the previous sign-off)

- **M3 Layout tools:**
  - snapping and guides, multi-select and marquee, align/distribute
  - group, lock/hide, Layers panel, copy/paste, context menu
  - shape masks, shadow, photo flip
- **M4 Adjustments and preview:** adjustments, filter presets with intensity, export parity test, phone-frame swipe preview.
- **M5 More stickers and text depth:** shapes, "My stickers" uploads, more packs, custom font upload, italic faces.
- **M6 Template depth and polish:**
  - hundreds of templates, SCRL-style recreations (public sources only)
  - save-as-template, "Re-layout for N slides"
  - project backup export/import

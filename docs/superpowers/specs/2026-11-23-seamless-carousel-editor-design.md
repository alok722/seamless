# Seamless: a personal SCRL-style carousel and collage editor — Design

Date: 2026-11-23
Status: draft, awaiting approval
Background research: [RESEARCH.md](../../../RESEARCH.md)

"Seamless" is a working name (builder's call to keep or change).

## 1. Intent

The owner wants a free, personal replacement for SCRL: Photo Collage Maker, which is a paid mobile app. The main job is Instagram "photo dump" carousels, where 8–15 photos are laid out across several slides so that swiping through the post feels like one continuous panorama. Photos cross slide boundaries on purpose; that is the effect.

Two real cases drive v1:
- Travel dump: 8–10 photos, seamless panorama look.
- Party dump: 10–15 photos, seamless panorama look.

Beyond those, the owner wants a large choice of templates (hundreds) and deep customization.

It is a single-user tool that runs in a desktop browser tab on the owner's Mac. It will not be marketed or distributed.

## 2. Goals

1. Go from a folder of photos to a finished, seamless carousel ZIP quickly, with good-looking results by default.
2. Hundreds of templates, covering seamless panoramas, grids, mosaics and decorative layouts, that adapt to the photo count and slide count.
3. Deep customization of every element once a template is applied.
4. Desktop-first editing experience comparable to Canva or Figma in feel.
5. Never lose work.
6. Exported slides match the canvas exactly, with no seams, wrong order or rotation errors.

## 3. Non-goals (v1)

- Video, in layers or as export.
- Brand kit.
- Direct posting to Instagram or TikTok. The owner exports a ZIP and uploads manually.
- Accounts, sync, sharing, collaboration, any backend server.
- Mobile or touch layouts. It should not break on a laptop trackpad, but phones are out of scope.
- GIF stickers or Giphy, which would show as still frames without video.
- Monetization of any kind.

Follow-up list (planned after v1, not in v1):
- "Text behind subject" (AI subject cutout placed above a text layer, with brush refinement). The owner asked for this explicitly as the first follow-up.
- Pexels/Unsplash stock photo search.
- Background removal as a standalone tool.
- Curved text.
- Video layers and scrolling-panorama video export.

## 4. Anti-goals (failure even if it "works")

- Losing a project because of a crash, reload or closed tab.
- Export that differs from the canvas: visible seam lines at slide edges, slides in reverse or wrong order, photos rotated wrongly, blurry output when the source photo was sharp enough.
- Any network dependency for core editing. After first load, it must work offline. Fonts, stickers and emoji are local.
- Sending photos anywhere off the machine.
- Paywalls, watermarks, tracking.

## 5. Constraints

- Runs in a desktop browser tab on macOS. Chrome is the primary target; Safari should work.
- Instagram carousel limit is 20 items per post, so a project has 1–20 slides. There is no fixed limit on photo count; one slide can hold several photos.
- Instagram formats (width × height per slide, in pixels):
  - Portrait 1080 × 1350 (default)
  - Square 1080 × 1080
  - Story 1080 × 1920
  - Landscape 1080 × 566
  - These match SCRL's own constants, except SCRL uses 565 for landscape. The builder may pick either.
- Canvas model: one continuous canvas, width = slides × 1080, height = format height. Slides are cuts at every 1080 px.
- Photos come from an iPhone, so HEIC input is expected alongside JPEG, PNG and WebP. EXIF orientation must be honored. SCRL users complain about sideways imports.
- Local-only storage. Projects and their photos live in the browser (IndexedDB or OPFS) on this machine.
- Third-party assets (fonts, emoji, stickers) must be free-licensed, such as OFL, Apache, CC-BY or CC-BY-SA. This is personal use, so attribution can live in an About screen.
- Templates may recreate SCRL's layout styles. The owner explicitly approved this for personal use. The source must be public material only: App Store and Play screenshots, @scrlgallery posts and tutorials. Never access SCRL's private backend or APIs.

## 6. Decisions made with the owner

| Topic | Decision |
|---|---|
| Platform | Web app in a browser tab, desktop-first |
| Editor layout | "Layout A": desktop design-tool layout (detailed in §7.2) |
| Main flow | Photos-first: drop photos, get fitting templates, click to apply |
| Secondary flow | Template-first: pick a template, then fill its slots |
| Slide limit | 20 (Instagram max) |
| Export | ZIP of per-slide images, uploaded manually |
| Text | Add and edit text, many fonts, rich styling |
| Emoji and stickers | Full emoji picker plus sticker packs and shapes |
| Skipped for v1 | Video, brand kit, text-behind-subject (first follow-up) |
| Delivery | Build incrementally: build a slice, verify it in the browser, then pause for the owner's feedback |
| Hosting | Local, fixed localhost port, installable from Chrome |
| Git | Local only, commit on main after a reviewer-agent pass per task |
| Test images | Builder may download free sample images (for example from Unsplash or Picsum) for testing |

## 7. Product description

### 7.1 Home screen

- Grid of saved projects with thumbnail, name and last edited. Actions: open, rename, duplicate, delete.
- "New project" offers two entries:
  - **Start with photos** (primary). Opens a drop zone or file picker.
  - **Start from template**. Opens the template browser.
- Dropping photos anywhere on the home screen starts the photos-first flow.

Visual design. The owner first pointed at https://addwhiteborder.com/carousel. After seeing a first pass they clarified it was only a reference: "make it better... beautiful enterprise level product with attractive minimalistic homepage... should not feel like developed by LLM, keep color contrast and all good". They also asked for visible upload progress. The plan's Task 1b holds the current design. The first-pass notes below are superseded where they conflict:
- Calm, monochrome, lots of white space. System font stack. Near-white page, near-black text, 1px light grey borders, 16px card corners, pill-shaped buttons, thin line icons.
- Slim top bar: app mark and name on the left; theme toggle (light/dark/system) on the right.
- Centred hero drop card: a stacked-photos illustration, "Create your carousel", "Drag & drop photos here", a pill "Browse photos" button, the accepted formats in small grey text, and quieter links for "Start from a template" and "Blank project".
- Below it, "Your projects" as a grid of bordered cards with the slide-strip thumbnail.
- With no projects yet, three tiles replace the grid (drop photos, pick a template, export ZIP), styled like the reference's feature cards: a soft tinted icon tile, a bold title, one muted sentence.
- Dark mode follows the system by default.
- The editor uses the same tokens (colours, radii, buttons, icons) so the app looks like one product.

### 7.2 Editor layout (Layout A)

- **Top bar:** project name (editable), undo, redo, zoom controls, Preview, Export ZIP.
- **Left rail** with icons. Each opens a wide panel beside the canvas:
  - Templates
  - Photos: imported photos, used/unused indicator, add more
  - Text: add text, text style presets, font library
  - Stickers: emoji, sticker packs, shapes, upload your own PNG/SVG
  - Background: color, gradient, image
  - Layers: ordered list, rename, hide, lock, reorder by drag, group/ungroup
- **Center:** the canvas.
  - Dashed vertical lines mark slide cuts, with slide numbers below.
  - Zoom to fit, zoom in or out, pan with space-drag or trackpad.
  - Slide controls under the canvas: add or remove slides, change format.
- **Right panel:** properties of the current selection (§7.5–7.7). It shows nothing, or project settings, when nothing is selected.
- Desktop interactions:
  - Click, shift-click and marquee to select.
  - Arrow keys nudge by 1 px, shift-arrow by 10 px.
  - Standard shortcuts: undo, redo, copy, paste, duplicate, delete, group, ungroup, select all.
  - Drag files from Finder onto the canvas.
  - Right-click context menu.

### 7.3 Photos-first flow (main path)

1. Drop or pick N photos.
2. The app proposes a slide count from N, which the user can change at any time.
3. The Templates panel opens, filtered to layouts that fit N photos on that slide count and format.
4. Clicking a template fills its slots with the photos in import order. Clicking another template reflows the same photos into the new layout.
5. The user swaps photos between slots by dragging, pans and zooms each photo inside its slot, and customizes from there.

If a template has fewer or more slots than the photo count:
- Extra photos stay in the Photos panel as unused.
- Empty slots show an "add photo" placeholder.

### 7.4 Template-first flow

Browse all templates, filtered by format, slide count, slot count and style. Apply one to get empty placeholder slots, then click or drag photos into slots.

### 7.5 Photos and slots

- A slot is a frame. The photo inside can be panned, zoomed and replaced. Double-click enters crop mode.
- Default fit is "cover".
- Slot properties:
  - corner radius
  - border (width, color)
  - shape mask (rectangle, rounded, circle, ellipse, arch, heart, star, blob; extensible)
  - opacity
  - rotation
  - flip
  - shadow
- Photo adjustments: exposure, contrast, saturation, warmth, tint, highlights/shadows (if feasible), vignette, sharpen. One-click filter presets (warm, film, B&W, fade, vivid and similar), each with an intensity slider.
- Adjustments preview in real time, and the export matches the preview.
- Swap photos by dragging one slot onto another.
- A photo dropped on empty canvas becomes a free photo, which is a slot sized to the photo.

### 7.6 Text

- Text boxes can be placed anywhere, including across slide boundaries.
- Font library: a curated set of free fonts across serif, sans, handwritten, display and retro, bundled locally. The user can also load their own .ttf/.otf files, which persist.
- Styling:
  - size, weight, italic
  - color
  - letter spacing, line height
  - alignment
  - opacity, rotation
  - shadow
  - outline/stroke
  - background highlight "pill"
  - uppercase toggle
- Text style presets that are edited after insertion: big headline, caption, date stamp ("GOA '26"), location tag, handwritten note, "swipe →" hint.

### 7.7 Stickers, emoji, shapes

- Emoji picker with categories and search. Emoji are rendered from a bundled image emoji set, not system fonts, so export looks identical everywhere.
- Sticker packs (free-licensed or drawn for this project): travel, party, doodles, arrows, hearts, sparkles, tape strips, film-frame borders, paper textures.
- Shapes: rectangle, circle, line, arrow.
- Upload your own PNG/SVG stickers, which persist in a "My stickers" pack.
- Every sticker or shape can be resized, rotated, flipped, faded and recolored (recolor where the asset allows).

### 7.8 Background

The project background spans the whole canvas. It can be:
- a solid color, with a palette of recent colors and an eyedropper
- a linear or radial gradient with editable stops
- an image (a photo stretched across the whole panorama, or a texture)

### 7.9 Layout tools

- Snapping to slide cut lines, canvas edges, other items' edges and centers, and equal spacing, with visible guides. Holding a modifier key turns snapping off.
- Align and distribute across the selection or the canvas.
- Group/ungroup, layer order (front, back, forward, backward), lock, hide.
- Undo/redo: at least 100 steps; persisting undo history across reloads is optional.

### 7.10 Preview

Opens a phone-sized frame that shows the carousel as Instagram would. Swipe with mouse drag, trackpad or arrow keys. Includes slide dots.

### 7.11 Export

- Export ZIP: one image per slide, named `01.jpg`, `02.jpg` and so on in posting order.
- Settings: JPEG (quality slider, default high) or PNG.
- Optional extra: the full panorama as one image.
- Rendering: render the full canvas once at export resolution, then slice at exact integer pixel boundaries. This avoids the seam lines SCRL users report.
- Export resolution is 1080 px per slide width. Instagram stores feed photos at up to 1080 px wide (Instagram Help Center), so a larger export gains nothing and the "2×" idea is dropped. The default is Instagram-ready: sRGB JPEG at quality 0.95, each slide under 8 MB (the Meta API limit), stepping quality down only if a slide is over the limit (owner request, 2026-11-23).

### 7.12 Switching templates and swapping photos (builder's call, raised in design review; owner to check)

Edits fall into two groups.

Travel with the photo, to any slot, on template switch or swap:
- adjustments
- filter and intensity
- flip

Belong to the slot, so they come from the new template:
- position, size, rotation
- corner radius, border, mask, shadow

Pan/zoom/crop inside the slot:
- Saved per photo as a focal point plus zoom, not as absolute offsets.
- In a slot with a different shape, it re-fits "cover" around the same focal point.

Items added by the user (text, stickers, shapes, free photos):
- Kept on template switch.
- Each item carries an `origin: 'template' | 'user'` flag.

Template-origin decorations are replaced by the new template's decorations.

A template switch is one undo step.

### 7.13 Changing slide count or format (builder's call, raised in design review; owner to check)

- The project remembers which template it came from: generator family, parameters and seed, or a hand-made template id.
- If the project came from a generated template and the user picks a new slide count or format:
  - The app offers "Re-layout for N slides". This regenerates with the same family and seed, then applies the §7.12 rules.
  - Accepting is one undo step. The other choice is "Keep my layout".
- "Keep my layout", or a project with no template link:
  - **Adding slides** extends the canvas to the right; items stay where they are.
  - **Removing slides:** items fully beyond the new edge are kept, not deleted. They show greyed in an off-canvas area to the right, can be dragged back, and are never exported.
  - **Format change:** scales the whole layout uniformly to the new height, centered horizontally per slide. Text sizes scale with it.

### 7.14 Persistence

- Autosave continuously with a short debounce. No explicit save button.
- Original photos are stored with the project, so reopening never needs the source files.
- Reload, crash or close: reopening restores the exact state.
- Project export/import as a single file (JSON plus images, zipped) for backup. Nice-to-have.

## 8. Templates

Target: hundreds of templates, built from three sources.

How "hundreds" is counted (builder's call, raised in design review; owner to check):
- Count only templates that look visibly different as thumbnails in the browser.
- Seeded variants of one family count, but only if they differ noticeably; near-duplicates get deduped.
- Target: at least 30 hand-designed templates (SCRL-style recreations plus originals) by milestone 7. Generated families cover the rest.
- The owner judges quality at milestone check-ins.

1. **Generated layouts.** Layout families written in code, parameterized by photo count, slide count, format, gap, margin and corner radius, with seeded variation. Families at minimum:
   - **Panorama span:** large photos deliberately straddling slide cuts.
   - **Hero + supporting:** one big photo per slide with smaller photos crossing cuts.
   - **Grid / mosaic:** regular and irregular grids that run across the canvas.
   - **Film strip / contact sheet.**
   - **Polaroid / scattered:** rotated frames with tape stickers.
   - **Staggered columns:** alternating heights.
   - **Single full-bleed panorama:** one photo across all slides, optionally with inset photos.
   This source is what makes "any N photos on any M slides" always have options.
2. **Hand-designed templates.** Authored as data. They include SCRL-style recreations from public screenshots plus original designs with decorative text, stickers, backgrounds and shape masks.
3. **Saved by the user.** "Save as template" on any project, with photos stripped to slots.

Template browser:
- Thumbnail grid rendered with placeholder or sample photos, or with the user's actual photos in the photos-first flow.
- Filters: format, slide count, slot count (exact or "fits N"), style tag.
- Sort: recommended or newest.

Template data format: build on the format decoded from SCRL's own template tool (RESEARCH.md §3).
- A document has format, slide count, background, tags and a flat list of absolutely positioned items with optional groups.
- Item kinds: photo slot, text, sticker/image, shape.
- Masks are either built-in shape names or PNG alpha masks.
- The schema is versioned.
- Generated templates and hand-made templates produce the same document format, so the editor handles one kind of thing.

## 9. Delivery: build, verify, extend

Each milestone ends in a working app the owner can open and use, verified in the browser before the next starts.

Order, revised with the owner on 2026-11-23 after trying milestone 1 ("it seems very minimal"). The owner approved putting the features that make a postable dump first:

1. **Core loop** (done): home screen, new project, canvas with slide cuts, import photos (HEIC, EXIF orientation), place/move/resize/rotate, layer order, undo/redo, autosave, Export ZIP.
2. **Postable dump:**
   - landing page redesign (§7.1 visual design)
   - template system with the §8 generated families (first 30+ visibly distinct layouts per photo count), template browser, photos-first auto-fill and reflow, template-first flow
   - crop inside a frame (pan/zoom), photo swap, corner radius, border, opacity
   - background: solid, gradient, blurred photo
   - text with a bundled font library, styling and presets
   - emoji picker and a starter sticker set
   - pulled in at the owner's request: phone-frame preview (§7.10), sample photos in the template browser, a product landing home page
3. **Aesthetic templates** (owner request, 2026-11-23, after reviewing Canva collages and SCRL's public screenshots): templates that look designed, not just arranged.
   - Frame shapes: masks for circle, arch, heart, soft blob, torn-paper edges and curved bands that span slides (spec §7.12 "mask" now applies).
   - Frame styles from SCRL's public "Frames" picker: polaroid (thick bottom), keyline (thin dark line inside a white border), film border; drop shadow on frames.
   - Decorations as items: torn paper strips and paper cards (a new `shape` item kind), tape, and theme text.
   - Backgrounds: abstract generated backgrounds — layered soft waves (like the home illustration), blobs, radial washes, paper grain — seeded so each looks different; plus multi-stop gradients.
   - Black and white as a per-photo filter (first filter; full adjustments stay in M5).
   - Themes: a theme bundles background, frame style, shape, filter and decorations; themes × generated layouts give hundreds of distinct templates. Theme set at minimum: minimal, black & white, soft waves, scrapbook, polaroid wall, film, torn paper, curves, party, editorial, vintage, pastel.
   - New layout families: curved bands, torn bands, inset prints on a full-bleed photo, polaroid wall.
   - Recreations are of SCRL's public styles only, rebuilt in code; no SCRL assets are copied.
4. **Layout tools:** snapping and guides, multi-select and marquee, align/distribute, group, lock/hide, Layers panel, copy/paste, context menu, flip.
5. **Photo adjustments:** adjustments and filter presets with intensity, export parity.
6. **More stickers and text depth:** shapes, sticker uploads ("My stickers"), more sticker packs, custom font upload, italic faces.
7. **Template depth and polish:** save-as-template, "Re-layout for N slides" (§7.13), project backup export/import.

Then the follow-up list (§3), starting with text behind subject.

## 10. Success criteria

- Drop 10 travel photos, pick a panorama template, adjust a couple of photos, add a title, and export the ZIP in a few minutes. Uploaded to Instagram in order, the swipe looks seamless with no visible seam lines.
- Same for 15 party photos on a larger slide count.
- Closing the tab mid-edit and reopening loses nothing.
- For roughly 0.5 to 4 photos per slide on 1–20 slides, the template browser offers several good options. Outside that range, for example 40 photos on 1 slide, it still offers at least a grid or mosaic that fits.

## 11. Left to the builder

- Tech stack, libraries, project structure, state management, rendering approach. The owner handed these over. For reference, SCRL's own template tool uses React + Konva.
- Testing approach and tooling, within the user's standards: verify fixes, run tests, no code comments by default.
- Exact font list, sticker sources, filter math and preset definitions.
- Visual design of the app UI.
- Exact snapping thresholds, debounce timings, performance techniques for large photos.
- How to source sample photos for tests and template thumbnails.

## 12. Notes

- Hosting (owner's decision):
  - Runs locally on a fixed localhost port that never changes, because browser storage is tied to the address.
  - Installable from Chrome as an app.
  - Requests persistent storage (`navigator.storage.persist()`).
  - A service worker caches the app so it works offline after first load.
  - Starting it should be one command; optionally it auto-starts at login.
- Milestone sign-off (owner's decision):
  - The builder verifies each milestone in the browser.
  - Then the builder pauses for the owner to try it. The next milestone starts only after the owner's feedback.
- Git (owner's decision):
  - Local git only, no remote.
  - Commit directly on main (owner's decision on 2026-11-23, overriding the earlier feature-branch rule for this repo). A reviewer agent checks each task's diff before its commit.

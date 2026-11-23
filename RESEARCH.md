# SCRL: Photo Collage Maker — Research

Researched 2026-11-23. Sources are listed at the end. Every number below comes from a cited source; where sources disagree, the conflict is stated rather than resolved.

## 1. Product snapshot

| Field | Value | Source |
|---|---|---|
| Publisher | Appostrophe AB (App Store seller now "SCRL AB"), Stockholm | App Store, scrl.com refund policy |
| First release (iOS) | 2017-10-18 | iTunes lookup API |
| Current iOS version | 9.65.2, released 2026-11-19 | iTunes lookup API |
| Release cadence | ~weekly; every note says "Bug fixes and performance improvements" | App Store version history |
| iOS rating | 4.83 from 129,204 ratings | iTunes lookup API |
| Android rating | 4.6–4.7 shown; ~9.7M+ downloads (third-party catalog) | Play page, grand-screen |
| Platforms | iPhone (iOS 16+), Apple Silicon Mac (iPhone app, macOS 13+), visionOS, Android, web (account/billing only) | App Store, scrl.com |
| Size | 164.9 MB (iOS) | App Store |
| Languages | 16 | App Store |
| Positioning | "Layout Editor for Instagram"; social-post design, carousels, panoramas | App Store |

Revenue/install estimates exist on screensdesign.com ($4.4M/mo, 1.8M installs/mo) but are third-party guesses, not facts.

## 2. Feature inventory

Confidence: **V** = vendor (store listing / scrl.com), **C** = confirmed in SCRL's own shipped code (web bundle), **3P** = third-party tutorial/review only.

### 2.1 Project creation and formats
- Start from blank canvas or from a template. **V/3P**
- Formats: Story 1080×1920, Portrait 1080×1350, Square 1080×1080, Landscape 1080×565. **C** (constants in SCRL Frame Creator bundle)
- "Easily switch between formats" mid-project. **V**
- Multi-slide project = one wide canvas; width = slides × 1080, height = format height. **C**
- Slides per project: Free 10, Premium 20 (scrl.com pricing). Older tutorials say 10 max. **V** (conflict is version drift)
- "More than 10 photos in one post." **V**
- Custom canvas size ("Canvas to selection", auto-fit to content). **C** (internal tool; unclear whether exposed in consumer app)
- User complaint: blank canvas historically square-only; requests for 3:2, 4:3, 4:5, 5:4. **3P**

### 2.2 Templates
- "Hundreds" (Play) / "thousands" (tutorials) of in-house, hand-picked templates for collage, carousel, story; regularly updated. **V/3P**
- Template = frame document (see §3) authored in an internal web tool, tagged, with status `available` / `published`, custom thumbnail. **C**
- Template styles cited: minimal, vintage, aesthetic, bold, wedding, fashion, film, clean typography. **3P**
- Complaint: no template search by photo count, slide count, or format. **3P**
- Free tier: "limited templates"; Premium: "unlimited". **V**

### 2.3 Canvas and layout editing
- Freeform canvas with zoom in/out and whole-project overview. **V**
- Structured grid layouts and freeform layouts; layered compositions. **V**
- Arrange, caption, rotate, resize, layer images across single or multiple frames. **V** (Product Hunt)
- Image slots with optional corner radius, background color, rotation, and masks. **C**
- Masks: corner-radius mask, crop mask, hand-painted mask (brush, eraser, rect, ellipse, brush size), copy/paste mask between items. **C** (internal tool)
- Groups ("Frame" items with children), group/ungroup (Cmd+G / Cmd+Shift+G). **C**
- Layers panel: reorder by drag, move up/down, solo, hide, rename. **C**
- Align left/center/right/top/middle/bottom to canvas or selection. **C**
- Arrow-key nudge 1px, Shift 10px. **C**
- Undo/redo with 50-step history. **C** (internal tool). Consumer reviews say undo/redo was missing in the app at some point. **3P**
- Snapping: center guide exists; users ask for edge/corner snapping. **3P**
- Position/alignment/size panels for precise placement. **3P** (screensdesign)
- Minimap of large canvas. **C**

### 2.4 Content types
- Photos from library; camera access permission requested. **V/3P**
- Free stock photos: Pexels tab, "over 1 million images". **3P** (justuseapp, Lemon8)
- Video layers in grids/collages (Premium). **V**
- Text with multiple fonts, letter spacing, line height, drop shadow. **3P**
- Stickers and overlays ("growing library", "hundreds"). **V**
- GIF stickers via Giphy integration. **3P** (iTechGuides integration list)
- Backgrounds: solid color; gradient backgrounds (Premium). **V** (Play listing); Pexels image as background. **3P**
- Shapes, drawing tools, background removal (one tap). **3P** (single low-reliability source)
- Brand Kit: saved colors, logos, fonts (Premium). **3P** (screensdesign paywall breakdown)

### 2.5 Photo editing
- Exposure, color adjustments, filters inside the editor. **V**
- No source names individual filters or sliders. Gap.

### 2.6 Preview and export
- Swipe-through preview of carousel before posting. **V/3P**
- Export as swipe-through carousel: one image per slide, sliced at 1080px boundaries. **V/3P**
- Export as "seamless video" / panoramic auto-scrolling video. **V** (justuseapp feature list), **3P**
- Export limits in template tool: assets over 2000px are scaled to 1920px; warning when output exceeds 2000px. **C**
- Known bugs: slices saved in reverse order; thin discolored line at slide seams; crashes on save/video render. **3P**
- Watermark: free video exports appear watermarked; photo exports reportedly clean. **3P** (conflicting)
- Rating prompt after successful export. **3P**

### 2.7 Publishing
- Direct posting to Instagram and TikTok, "no exporting, no re-uploading". **V**
- Reviewers note sharing is mostly Instagram. **3P**

### 2.8 Projects and accounts
- Saved projects/drafts. **V/3P**
- Complaints: work lost on app switch or reinstall; asks for drafts that survive. **3P**
- Web account at scrl.com/app (Next.js): login, subscription management, Paddle checkout, post-purchase QR to app. **C**

### 2.9 Monetization
- Freemium. Free: basic tools, limited templates, 10 slides. Premium: advanced tools, unlimited templates, 20 slides, video layers, gradients, Brand Kit, 7-day free trial. **V**
- iOS IAP price points listed: Premium Weekly $4.99; Premium Yearly $19.99 / $34.99; Premium $4.99 / $6.99 / $39.99 / $59.99; Pro $79.99. **V** (App Store IAP list; heavy A/B price testing implied)
- Paywall shown right after a 14-step onboarding, soft paywall, monthly/yearly toggle. **3P**
- Web purchases via Paddle; refunds within 7 days for dissatisfaction. **V**
- Ads in free tier: sources conflict.

### 2.10 Community and growth
- @scrlgallery Instagram, #scrlgallery featuring. **V**
- Press mentions: Hootsuite, HubSpot, Later. **V**

## 3. Reverse-engineered template format (from SCRL's own web bundle)

`scrl.com/app/` serves a public React 18.3.1 + Vite + Konva 9.3.22 SPA titled "SCRL Frame Creator". It is the designers' authoring tool for templates ("frames"). It talks to an authenticated backend; only the client code was read. Saved document (schema `version: 2`):

```ts
type FrameDoc = {
  title: string
  ratio: 'story' | 'portrait' | 'square' | 'landscape'
  slides: number                        // canvas width = slides * 1080
  background: [number, number, number]  // RGB, default [255,255,255]
  tags: string[]
  thumbnailUrl?: string
  canvasSize: { width: number; height: number } | null  // overrides ratio/slides
  items: Item[]
  version: 2
}

type Item = {
  x: number; y: number; width: number; height: number  // rounded to 0.001
  rotation: number
  imageUrl?: string          // present => Overlay (sticker/decoration); absent => Image slot
  backgroundColor?: string
  tag?: unknown              // slot ordering / role marker
  addButtonCenter?: unknown  // where the "+" add-photo button sits inside the slot
  mask?: { url: string }     // PNG alpha mask (radius / crop / painted)
  cornerRadius?: number
  children?: Item[]          // present => Frame (group)
  name?: string
}
```

Takeaways:
- A template is a flat list of absolutely positioned rectangles on one wide canvas. Photo slots and overlays are both rectangles; overlays carry an image URL.
- Rounded corners and custom shapes are baked into PNG alpha masks, so the renderer only needs "draw image clipped by mask".
- Carousel export is slicing that wide canvas at every 1080px.
- Autosave is debounced at 700ms; undo history holds 50 states.

## 4. Gaps and how to close them

| Gap | Best official route |
|---|---|
| Exact consumer-app tool list, UI strings, filter names, paywall copy | Install SCRL from the Mac App Store on an Apple Silicon Mac. The executable is FairPlay-encrypted, but `Localizable.strings`, asset catalogs, bundled JSON and framework names are readable and give every UI string. |
| Android internals (fonts, filter shaders, SDKs, video pipeline) | Install from Google Play on your own Android device, `adb shell pm path com.appostrophe.scrl`, `adb pull` the split APKs, then jadx or REA. |
| Hands-on flow, onboarding, paywall | Use the app on a phone for one session and screen-record. |

APK mirror sites were not used: they are not official sources. The APKPure result in search was a different, unofficial package.

## 5. Build recommendation

**Web-first PWA, then optional Tauri wrapper for macOS.**

Why web wins here:
- SCRL's own template tool is React + Konva. The core problem is a 2D scene graph of images, masks and text on a wide canvas, which Konva or a plain Canvas2D/WebGL renderer handles well.
- Export is image slicing (Canvas `toBlob`) plus optional video. WebCodecs `VideoEncoder` with an MP4 muxer covers the "seamless scrolling video" export in Chromium and Safari; ffmpeg.wasm is a fallback.
- Posting to Instagram from a phone works through the Web Share API with files (opens the native share sheet). The Instagram Graph API only supports Business/Creator accounts and needs Meta app review, so a share-sheet flow is the realistic path for any non-native app.
- Users repeatedly ask SCRL for a desktop/web version. That is an open gap.
- Native macOS (SwiftUI) reaches only Mac users, and Instagram posting is phone-centric. A PWA runs on phones and desktop from one codebase.

Suggested stack:
- React + TypeScript + Vite, Konva (react-konva) for the editor, Zustand for state with an undo stack.
- Local-first storage: IndexedDB for project JSON, OPFS for image blobs. This directly addresses SCRL's "lost my work" complaints.
- Template format: adopt the schema in §3 (rect items, mask PNGs, groups) so templates stay simple data.
- Export: per-slide PNG/JPEG slices, ZIP download, Web Share with files; WebCodecs for video.
- Stock photos: Pexels API (free, attribution required).
- Later: Tauri for a small native macOS app, Capacitor if you need App Store presence.

Differentiators drawn from SCRL complaints: reliable autosave, undo/redo, edge and corner snapping, free-form rotation, any aspect ratio, template search by photo count and format, correct export order, no seam artifacts.

## Sources

- [App Store listing](https://apps.apple.com/us/app/scrl-photo-collage-maker/id1289057196)
- [iTunes lookup API](https://itunes.apple.com/lookup?id=1289057196&country=us)
- [Google Play listing](https://play.google.com/store/apps/details?id=com.appostrophe.scrl&hl=en_IN)
- [scrl.com](https://scrl.com/), [pricing](https://scrl.com/pricing), [refund policy](https://scrl.com/refund-policy)
- [SCRL Frame Creator web app](https://scrl.com/app/) (bundle `index-CabbPhtL.js`)
- [screensdesign app page](https://screensdesign.com/discover/apps/scrl-photo-collage-maker/), [UI breakdown](https://screensdesign.com/showcase/scrl-photo-collage-maker)
- [iTechGuides](https://www.itechguides.com/products/scrl/)
- [Product Hunt](https://www.producthunt.com/products/scrl-v3)
- [Justuseapp reviews](https://justuseapp.com/en/app/1289057196/scrl-photo-collage-maker/reviews)
- [grand-screen](https://grand-screen.com/apps/photo-collage-maker-scrl/)
- [Zettel Photography tutorial](https://zettelphotography.com/2024/09/01/how-to-use-the-scrl-app-to-create-a-seamless-instagram-post/)
- [Raju Solutions](https://rajusolutions.in/make-instagram-carousels-using-scrl-app/)
- [Izoate](https://www.izoate.com/blog/how-to-make-seamless-instagram-carousel-without-canva-2026/)
- [Lemon8 post](https://www.lemon8-app.com/@winterlove1129/7226940990580343297?region=sg)
- [REA](https://github.com/morluto/rea)

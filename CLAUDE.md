# Seamless

Open-source (MIT, `LICENSE`), local-only editor for seamless Instagram panorama carousels: one continuous canvas `slides × 1080` px wide, cut into slides and exported as a ZIP of per-slide images. React 19 + TypeScript (strict) + Vite, installable PWA (vite-plugin-pwa/workbox), react-konva canvas, zustand (vanilla store) + immer, Dexie over IndexedDB, fflate for ZIPs, `@fontsource` fonts, wouter routes (`/`, `/templates`, `/p/:id`). No backend, no accounts, no runtime third-party fetches. It is an independent clone of SCRL's feature set (owner approved recreating SCRL's public layout styles); spec: `docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md`, background research: `RESEARCH.md`.

Live at https://seamlessgram.vercel.app (Vercel project `seamlessgram`, config in `vercel.json`). The GitHub repo `alok722/seamless` is connected, so every push to `main` deploys to production.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server on **5198** (`strictPort`). Usually already running: `curl -s -o /dev/null -w "%{http_code}" http://localhost:5198/` before starting one |
| `npm run app` | `vite build && vite preview` on **5199**, the owner's real app (no `tsc` step) |
| `npm run build` | `tsc -b && vite build` |
| `npm run typecheck` / `npx tsc -b` | Type check |
| `npm run lint` / `npx oxlint` | Lint (`.oxlintrc.json`: react, typescript, oxc plugins) |
| `npm test` | `vitest run`, both projects |
| `npm run test:unit` | vitest `unit` project (jsdom, `fake-indexeddb/auto`) |
| `npm run test:browser` | vitest `browser` project (headless Chromium via Playwright) |
| `npm run test:e2e` | Playwright `e2e/`, against dev server 5198 (reuses a running one) |
| `npx playwright test -c playwright.app.config.ts` | Only `e2e/offline.spec.ts`, against a fresh `npm run app` on 5199 |
| `node scripts/render-ideas.mjs <out> [occasion-or-ids] [height] [port]` | Render Design templates to JPGs via the dev server |

`.claude/launch.json` has `dev` and `app` entries for the in-app preview.

## Architecture map

```
src/
  main.tsx, App.tsx       boot (theme, persistent storage, user fonts), routes
  model/                  pure data + geometry: types.ts (ProjectDoc, Item…), formats.ts (SLIDE_WIDTH, FORMATS, MAX_SLIDES 20),
                          project.ts (createProject, PHOTO_STYLE, resizeProject), geometry.ts (readingOrder, isParked, itemsOnSlide),
                          migrate.ts (schema 1→2→3), arrange.ts, snap.ts
  render/draw.ts          THE drawer: drawBackground, drawItem, drawPhoto/Text/Sticker/Shape
  render/                 renderSlide.ts (renderSlide, renderStrip), assets.ts, masks.ts, filters.ts, adjust*.ts, textures.ts, patterns.ts
  store/editorStore.ts    createEditorStore: doc, selection, gestures, undo/redo (history.ts, 100 steps); every edit goes through it
  templates/              catalog.ts (ids, listing, templateById), apply.ts (applyTemplate), themes.ts, user.ts (save-as-template)
    families/             generated layout families (panorama, hero, grid, film, curves, polaroidWall, …)
    designed/             hand-designed "Designed" templates + dsl.ts (the authoring DSL shared with ideas)
    ideas/                "Design" templates per occasion: occasions.ts, index.ts, idea.ts, heroes.ts, themes/<occasion>.ts,
                          samples.json, preview.ts (renderIdea), previewQueue.ts
  storage/                db.ts (Dexie), projectsRepo/photosRepo/assetsRepo, autosave.ts, journal.ts, backup.ts, persist.ts
  import/                 decode.ts (HEIC via heic-to), importPhotos.ts (full 8192 / preview 2048 / thumb 400 px)
  export/exportZip.ts     per-slide render → JPEG/PNG → ZIP
  stickers/               builtin.ts (PACKS, loadStickerImage), builtin/*.svg (originals), packData.json, emojiData.json,
                          shippedIds.txt, search.ts, recent.ts, userStickers.ts
  backgrounds/            library.json + catalog.ts (Poly Haven library), presets.ts (generated textures), load.ts
  text/                   fonts.ts (FONTS, ensureFonts), layout.ts, presets.ts, style.ts (MIN/MAX_FONT_SIZE), userFonts.ts
  ui/                     home/ (colourful landing: Hero + HeroArt, NewCarousel, TemplateMarquee, ProductSections + Deck*, CtaBand;
                          styles in hero.css, marquee.css, deck.css), templates/ (browser, IdeaGallery, TemplateTabs,
                          useStoredChoice, templates.css), editor/ (EditorScreen, CanvasView, panels, nodes/ = Konva nodes, brand.css),
                          PillNav.tsx + pill-nav.css (shared top nav), ConfirmDialog.tsx, ThemeToggle.tsx, NoticeBar.tsx
  credits.ts, styles.css, theme.ts
e2e/                      Playwright specs + helpers.ts
scripts/                  prepare-emoji/-stickers (auto-run), fetch-* (dev-only asset fetchers), make-icons, make-fixtures, render-ideas
tests/fixtures/           e2e input files (jpg/png/heic/svg/pdf/woff2, some deliberately broken)
public/                   icons, backgrounds/library, samples/ (+ generated emoji/, stickers/ which are gitignored)
```

**One drawer.** `src/render/draw.ts` is used by the Konva nodes (`ui/editor/nodes/*` call it from `sceneFunc`), by `render/renderSlide.ts`, and through that by export, the preview dialog, project thumbnails, template thumbnails and idea previews. Fix rendering there, once; never add a second renderer path.

## Data model essentials

- **`ProjectDoc`** (`model/types.ts`): `id, schemaVersion: 3, name, format, slides, background, items, templateRef, createdAt, modifiedAt`. Formats: portrait 1080×1350 (default), square 1080×1080, story 1080×1920, landscape 1080×566. 1–20 slides.
- **Items**: `photo | text | sticker | shape`, all extending `BaseItem` (`x, y, width, height, rotation, opacity, origin: 'template' | 'user'`, optional `groupId, locked, hidden, name`). Draw order = array order. Items past the right edge are "parked": shown greyed, never exported (`isParked`).
- **Photos** carry `photoId` (null = empty slot), `crop` as focal point + zoom, `mask`, `frame`, `shadow`, `filter`/`filterAmount`, `adjust`, `flipX`. On template switch, crop/filter/adjust/flip travel with the photo; geometry and frame come from the slot (spec §7.12).
- **Backgrounds**: `solid | linear | photo | pattern | image`. Generated textures are `pattern` with a `TextureStyle`; `image` sources are `{ set: 'library' | 'user', id }`.
- **Stickers**: `StickerRef` is `{set:'emoji',code} | {set:'builtin',id} | {set:'user',id}`. Builtin ids: originals, Fluent `fl-<codepoint>`, Phosphor `ph-<name>`.
- **Template ids** (stored in `templateRef.templateId`): `<family>:<variant>[@<theme>]`, `designed:<id>`, `idea:<id>`, `user:<uuid>`.
- **Schema changes** need a step in `model/migrate.ts`; `storage/backup.ts` rejects `schemaVersion > 3` and has its own `backupVersion: 1`.
- **Dexie** (`storage/db.ts`, DB name `seamless`, **version 4**):

| Table | Key, indexes | Since |
|---|---|---|
| `projects` | `id, modifiedAt` | v1 |
| `photos` | `id, projectId` (full blob + preview + thumb) | v1 |
| `thumbs` | `projectId` | v1 |
| `stickers` (user) | `id, createdAt` | v2 |
| `fonts` (user) | `id, family` | v2 |
| `userTemplates` | `id, createdAt` | v3 |
| `backgrounds` (user) | `id, createdAt` | v4 |

  New tables or indexes go in a new `this.version(n)`; never edit a shipped version.
- **Persistence**: `attachAutosave` debounces saves (500 ms) and writes a localStorage journal (`seamless:journal:<id>`) on pagehide/hidden; `newerOf` picks the newer of DB and journal on open. Storage is per origin, which is why the ports never change.

## House rules (owner's, non-negotiable)

- **Ports are fixed**: 5198 dev, 5199 built app (`npm run app`). Never change them.
- **No code comments.** Minimal diffs. Root-cause fixes, no band-aids.
- **TDD**: write the failing test first and watch it fail for the right reason, then implement.
- **Tests live in `__tests__/`** next to their source; e2e tests in `e2e/`.
- **Commit directly on `main`, only after a reviewer-subagent pass.** This repo overrides any global "never commit on main" rule. Conventional prefixes (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`). Every message ends with `Co-Authored-By: Claude <model> <noreply@anthropic.com>`, where `<model>` is the current session's model name (e.g. `Claude Opus 5.5`).
- **Never push** to `origin` (`https://github.com/alok722/seamless.git`) unless the owner explicitly asks in the current conversation. Committing locally is fine; publishing is the owner's call. A push to `main` also deploys the live site.
- **Never access SCRL's private backend or copy SCRL assets.** `/apk/` is gitignored; never install or analyse untrusted or modded APKs.
- **Never fabricate figures or results.** Report test output faithfully, flakes and failures included.
- **Assets**: free-licensed only, credited in both `CREDITS.md` and `src/credits.ts` (`src/__tests__/credits.test.ts` checks they match). Any download needs the owner's approval with source and size stated. The app makes no runtime third-party fetches.
- **Ids are stable forever**: asset ids, template ids and idea ids. `src/stickers/shippedIds.txt` is append-only. Projects reference `idea:<id>` and `designed:<id>`.
- **One shared drawer** (`render/draw.ts`). Never fork rendering.
- **Don't run Prettier.** No config exists and its defaults break the house style: no semicolons, single quotes, 2-space indent, long lines. Match surrounding code by hand.
- **Never use `window.confirm`, `alert` or `prompt`** (silently suppressed in some browsers). Use `src/ui/ConfirmDialog.tsx`.
- **UI bar**: polished and intentional, not "LLM-generic". No generic feature-tile rows or icon-in-tinted-square cards. Every text colour meets WCAG AA (4.5:1) in light and dark. Show progress for anything over ~1 s.
- **Two visual registers**: the home and Templates pages are colourful (pop palette, marker-highlighted headlines, tilted cards, offset shadows, stickers). The editor stays calm and neutral because the user's photos are the colour; brand shows only in the top bar, primary actions, empty states, dialogs (`editor/brand.css`, which also styles dialogs on other pages), the export-done moment, and the Templates panel, which shares the Templates page's components and `templates.css`. The UI accent (`--accent`) is violet; the logo artwork keeps its own colours.
- **Exports** target Instagram's best quality: 1080 wide, sRGB JPEG (default quality 0.95, stepped down to no lower than 0.8 only while a slide exceeds 8 MB).
- **rtk**: a shell hook compacts command output; use `rtk proxy <cmd>` when you need raw output.

## Skills: when to use which

| Skill | Use when |
|---|---|
| `seamless-verify` (`.claude/skills/seamless-verify`) | Any code change, bug fix, diff review, new UI control, or before any commit. Test commands, e2e helpers, flake handling, light/dark and contrast checks, reviewer pass |
| `design-template` (`.claude/skills/design-template`) | New or restyled Design templates (ideas), new occasions, "make N more X designs". Read its `references/dsl.md` and `design-rules.md` before writing template code |
| `seamless-assets` (`.claude/skills/seamless-assets`) | Adding or changing stickers, emoji, fonts, backgrounds, sample photos, icons, or anything downloaded or bundled. Licensing, credits, precache, ids |

Superpowers process skills drive the workflow: `superpowers:brainstorming`, `superpowers:writing-plans`, `superpowers:subagent-driven-development` or `superpowers:executing-plans`, `superpowers:test-driven-development`, `superpowers:systematic-debugging`, `superpowers:verification-before-completion`, `superpowers:requesting-code-review` / `superpowers:receiving-code-review`.

## Workflow

1. **Idea → spec**: brainstorm with the owner; record decisions in the spec (`docs/superpowers/specs/`).
2. **Spec → plan**: `writing-plans` into `docs/superpowers/plans/YYYY-MM-DD-mN-<slug>.md` (milestones M1–M9 so far).
3. **Execute** with subagent-driven-development or executing-plans. Ledgers live in `.superpowers/sdd/<plan-slug>/` (`progress.md` with per-task status and rulings, task briefs, test logs, review diffs). `.superpowers/` is gitignored.
4. **TDD per task**: red, watch it fail, green, then the gates from `seamless-verify` (`npx tsc -b && npx oxlint && npx vitest run && npx playwright test`).
5. **Look at it**: real browser, desktop and 375 px, light and dark; export a ZIP if rendering changed.
6. **Review**: reviewer subagent on the diff; fix Critical/Important with a failing test first; list deferred minors.
7. **Commit** on `main` with the Co-Authored-By trailer. Then pause for the owner's feedback at milestone ends (spec §12).

## Testing notes

- Unit: `src/**/__tests__/*.test.ts(x)` in jsdom with `fake-indexeddb/auto`. Browser: `*.browser.test.ts(x)` in real Chromium; use these for anything touching canvas, fonts, image decode, Blob/ZIP or `draw.ts` output.
- Helpers: `src/model/testHelpers.ts` (`item`, `textItem`, `TEXT_STYLE`, `p`) and `src/store/testHelpers.ts` (`storeWithItems`, `storeWith1Item`, `storeWithItemAt`).
- E2E helpers in `e2e/helpers.ts`: `resetDb`, `newProjectWith`, `state` (reads `window.__editor`, exposed in dev builds only), `selectItem`, `dragItem`, `itemCenterOnScreen`, `stagePixel`, `exportPng` + `pngPixels`, `classicTemplates` (the Templates panel opens on the Design tab).
- Template data guards: `src/templates/ideas/__tests__/integrity.test.ts` (filter one occasion with `-t "<occasion>/"`; it also fails any design whose photos cover under 45% of the canvas), `src/stickers/__tests__/packs.test.ts` (shipped ids still resolve), `src/__tests__/credits.test.ts`.
- `vitest` loads the `prepareAssets()` plugin, so test runs regenerate `public/emoji/`, `public/stickers/`, `src/stickers/emojiData.json` and `packData.json`.
- The offline spec needs port 5199 free (`reuseExistingServer: false`); stop a running `npm run app` first.
- Almost every e2e test passes through the home page, so anything heavy there (template previews) must stay deferred: see "Decorative renders" below. The 4-slide PNG export test in `backgrounds.spec.ts` is marked `test.slow()` because it only times out under full-suite CPU load.

## Gotchas learned the hard way

- **Flakes** are usually the dev server hot-reloading mid-run (another agent editing): `__editor` undefined, click timeouts, blank page. Re-run with `--repeat-each=3`; name real flakes in the report; a repeat failure is a bug.
- **Theme tokens**: every colour is a CSS token defined in all three blocks at the top of `src/styles.css` (`:root`, `:root[data-theme='dark']`, and the `prefers-color-scheme: dark` block for `:root:not([data-theme='light']):not([data-theme='dark'])`). A colour hard-coded for one theme is a dark-mode bug. Coloured button variants need their own `:hover`. The pop palette is `--pop-pink/violet/yellow/teal/orange/sky/ink/cream/surface/bg/line`. White text fails on every pop hue except a darkened violet; use `--pop-ink` text on pop colours.
- **Per-component CSS**: newer UI keeps its styles in a CSS file next to the component (`home/hero.css`, `marquee.css`, `deck.css`, `templates/templates.css`, `editor/brand.css`, `pill-nav.css`), imported from the component, so parallel work does not collide in `styles.css`. Tokens still live only in `styles.css`.
- **Full-bleed sections** on the home page use container units (`width: 100cqw; margin-inline: calc(50% - 50cqw)`; `.home` is the inline-size container). `100vw` overflows by the scrollbar width.
- **Decorative renders** (template previews on the home page) go through `whenIdle` in `src/ui/home/DeckHooks.ts`: on screen, then a 2.5 s dwell, then idle. Starting them sooner makes them run on after a quick navigation and starves editor e2e tests.
- **`hover-contrast.mjs` can't parse `color-mix()`** backgrounds (Chrome reports `color(srgb …)`); prefer a solid token base with a translucent tint over it when a hovered background must be audited.
- **Design templates are photo-first**: photos cover 45–65% of the canvas; when a concept is a sequence that won't fit, add slides instead of cutting it. The `design-template` skill has the full budget and `coverage.mjs`.
- **Route changes scroll to top** in `App.tsx` with `useLayoutEffect`, so a page's own mount scroll (PillNav's Start creating) still wins. Never write `useEffect(() => window.scrollTo(...))`: Chromium's `scrollTo` returns a Promise, and React crashes on a non-function effect return.
- **Tooltips**: `data-tip` + `aria-description`, not `title`, and never inside an `overflow: hidden` ancestor.
- **localStorage can throw** (private mode): wrap it like `useStoredChoice` and `theme.ts` do.
- **Lazy previews** use `IntersectionObserver`; key preview components by anything that changes their aspect.
- **Template slots fill in reading order** (`readingOrder`: rows, then x), not declaration order. Ideas must use `idea()` from `src/templates/ideas/idea.ts`; a repeated sample path in one design leaves an empty slot.
- **Text**: font size silently clamps at `MAX_FONT_SIZE` 600; only explicit `\n` counts toward box height, so automatic wraps overflow; pills span the whole box width; runs of spaces collapse.
- **Renderer limits**: rotation is per item around its own centre; no shape shadows, gradient shape fills, dashed strokes, polygons/arcs or text skew; `keyline` frame on a masked slot paints a square behind the mask; `line`/`arrow` shapes draw nothing without `stroke`.
- **Theme files compile together**: integrity tests and the render script import every `ideas/themes/*.ts`, so one syntax error breaks them all.
- **Precache**: big files (`backgrounds/library/*.jpg`, `samples/themes/**`) are excluded from the workbox precache and served CacheFirst at runtime (`vite.config.ts`); keep new large assets out of the precache the same way.
- **Export parity**: export awaits `ensureFonts` and renders each slide through the same drawer; if canvas and export differ, the bug is in shared state or asset loading, not a reason to special-case export.

## Where the docs live

- Spec: `docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md`
- Plans: `docs/superpowers/plans/` (M1–M9)
- SDD ledgers and brainstorm sessions: `.superpowers/sdd/`, `.superpowers/brainstorm/` (gitignored)
- Template DSL and design rules: `.claude/skills/design-template/references/dsl.md`, `design-rules.md`
- Credits: `CREDITS.md` + `src/credits.ts`; research: `RESEARCH.md`; run instructions: `README.md`
- `graft/`: generated code index (gitignored, re-admitted to search via `.ignore`); prefer graft tools for code lookup when available

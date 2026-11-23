---
name: design-template
description: Create new Seamless "Design" templates (themed, ready-made Instagram panorama carousels with colour, copy, stickers and photo frames) from a one-line request. Use this whenever the user asks for new templates, more designs, a new occasion or theme (e.g. "add Diwali templates", "make 5 more party designs", "we need a graduation set that feels like a yearbook", "add a Pride category"), wants a design recreated in a certain vibe, or wants an existing design template fixed or restyled — even if they don't say "skill", "idea" or "DSL".
---

# Seamless design templates

Seamless is a local web app for seamless Instagram carousels: a canvas of N slides (1080×1350 each, side by side) exported as N images. **Design templates** ("ideas" in code) are hand-designed carousels per occasion that apply with their own slide count, text, stickers and frames; the user's photos replace the sample photos. They live in `src/templates/ideas/` and appear under Templates → **Design**.

The owner's bar: *vivid, colourful, designed-by-a-content-creator* carousels with real copy, so they can "use the same design inspiration with my own images" without designing anything. The three heroes in `src/templates/ideas/heroes.ts` are what they loved — that's the quality bar and the code pattern. Every new design should feel at least that intentional.

## What a request usually looks like

The user will say very little: "add 6 Diwali templates", "more neon party ones", "a Pride set". Fill the gaps yourself with sensible defaults rather than asking:

| Unspecified | Default |
|---|---|
| How many | 6 for a new occasion, 3 when adding to an existing one |
| Slides / photos | Mix 3–7 slides (mostly 3–5), photos ≈ 1–1.5× slides, 3–9, fewer and bigger |
| Styles | Different lane per design (see `references/design-rules.md` → Lanes) |
| Copy | Original, short, witty; placeholders like names/dates/places in brackets or realistic examples |
| Photos | Borrow fitting samples from any theme folder; for occasions with no matching imagery (many cultural festivals), use respectful stand-ins and tell the owner |

Ask only when the request is genuinely ambiguous in a way that changes what gets built (e.g. "add a business category" — corporate event? small shop launch?).

## Workflow

1. **Orient (read, don't skim).**
   - `src/templates/ideas/heroes.ts` — quality bar and code shape.
   - `references/dsl.md` — the full DSL, every style option, and renderer limits. Read all of it before writing code; most past mistakes came from renderer limits.
   - `references/design-rules.md` — composition rules, lanes, palettes, copy.
   - The existing file for the occasion, if any (`src/templates/ideas/themes/<occasion>.ts`), so new designs don't repeat its lanes, palettes or headline fonts.

2. **Wire a new occasion (only if it doesn't exist).** Check `src/templates/ideas/occasions.ts`.
   - Add `{ id: 'diwali', name: 'Diwali' }` to `OCCASIONS` near related occasions (order = chip order).
   - If it belongs to a collection (e.g. love-ish occasions → `COLLECTIONS.love`), add it there.
   - **First** create `src/templates/ideas/themes/<id>.ts` exporting `export const IDEAS: Idea[] = []`, **then** import and spread it in `src/templates/ideas/index.ts` next to its siblings. In that order: the dev server hot-reloads on every save, and an import of a file that doesn't exist yet (or any syntax error in a theme file) blanks the whole running app for the owner.
   - Occasion ids are kebab-case; design ids must start with the occasion id.

3. **Plan the set before coding.** Write a short table (id, name, lane, slides/photos, palette, headline font, one-line concept, bridge plan). Check it against the rules: different lane, palette and headline font per design; at most a couple of solid backgrounds; a featured bridge on most cuts (see design-rules §2 on full-width motifs). This takes a minute and prevents a samey set.

   **Photos are the hero, the design is the frame.** The owner's photos must dominate: photos cover **45–65% of the canvas, aiming for 50–60%** (photo dumps 55–65%). At least one photo per design fills **≥50% of a slide**, and the slide 1 hero ideally fills 55–65%. No photo is smaller than ~15% of a slide. Above ~65% the design turns into a plain collage, so stop there. Keep at most ~6 text items and 3–6 stickers; the headline sits in a clean band or on a pill over a photo edge. A headline split across slides (one letter per slide) counts as one item. Text-heavy lanes (menu, receipt, chat, credits) blow the budget fast: merge rows into one multi-line text item and cut the weakest lines. If a concept (a list, timeline, numbered sequence, menu) can't fit the budget without losing what makes it that design, add slides and photos in proportion rather than cutting the concept; the owner prefers a longer carousel to a gutted idea. Do this only when the sequence *is* the concept, and stay at about 8 slides (9 for a full twelve-month run): every extra slide needs another photo from the user. A run of short single-line labels in one font and size (01–12, JAN–DEC, HO HO HO) counts as one text item. The integrity test fails any design under 45% photo coverage. Decoration, type and stickers go in the gaps and over edges — never shrink photos to make room for more ornament. Measure with `node .claude/skills/design-template/scripts/coverage.mjs <occasion-or-id[,id…]>`: it prints coverage, biggest and smallest photo, text and sticker counts, and flags `LOW` (under 45%) or `chk` (another budget missed; single-letter text items are not counted). Coverage counts each slot's full rectangle, so circle and arch masks read a little high.

4. **Pick assets.**
   - Stickers: `node .claude/skills/design-template/scripts/assets.mjs stickers <word> [word…]` (searches 2,141 stickers; marks recolourable ones).
   - Sample photos: `node .claude/skills/design-template/scripts/sheet.mjs samples <out.jpg> [theme…]` draws labelled thumbnails of a whole theme (or all) on one sheet — Read that instead of opening photos one by one. `assets.mjs samples [theme]` lists ids and marks tall photos. Choose photos whose mood and shape suit each slot; borrow freely across themes; never repeat a path inside one design.
   - Preview candidate stickers before using them: `node .claude/skills/design-template/scripts/sheet.mjs stickers <out.jpg> <id…>` draws each on white and on dark, so square-tile emoji and dark-on-dark art are obvious.
   - Background images: `node .claude/skills/design-template/scripts/assets.mjs backgrounds`.

5. **Write 2–3 designs at a time** in the theme file using the shared helper:
   ```ts
   import { designed, gradient, POLAROID, SOFT_SHADOW, type Grid } from '../../designed/dsl'
   import { idea } from '../idea'
   import type { Idea } from '../index'

   const lanternLights = idea(
     'diwali',
     ['holidays/726.jpg', 'new-year/660.jpg', 'party/407.jpg'],
     designed({ id: 'diwali-lantern-lights', name: 'Lantern lights', tags: ['diwali', 'bold'], slots: 3, slides: 3 }, (g) => ({
       background: gradient(0, [0, '#3B0A45'], [1, '#C2185B']),
       underlay: [],
       slots: [/* g.slot(...) */],
       decorations: [/* g.text(...), g.sticker(...) */],
     })),
   )

   export const IDEAS: Idea[] = [lanternLights]
   ```
   `idea(occasion, photosInSlotOrder, template)` exists because `applyTemplate` fills slots in *reading order* (100 px rows, then x), not declaration order — the helper reorders samples so photo *i* lands in slot *i*. Older theme files carry local copies of this helper; leave them, use the shared one for new work.

6. **Check.** Make success visible — a silent command can't be told apart from a broken one:
   ```bash
   rtk proxy npx vitest run --project unit src/templates/ideas/__tests__/integrity.test.ts -t "<occasion>/" 2>&1 | tail -5
   npx tsc --noEmit -p tsconfig.app.json; echo "tsc exit $?"
   ```
   (`rtk proxy` bypasses this machine's output-compacting shell hook; without `rtk` installed just drop the prefix. The JSON report at `.vitest/json/output.json` also holds results but is shared between concurrent runs.)
   Integrity enforces: known occasion, kebab id, 2–10 slides, slot count matches, one existing sample per slot with no repeats, only shipped stickers/fonts/library images, has text, nothing fully off-canvas, every cut bridged by >20 px.

7. **Render and actually look.** The dev server must be running on port 5198 (`npm run dev`; it's usually already up).
   ```bash
   node scripts/render-ideas.mjs <out-dir> <occasion-or-id[,id…]> 700      # one large strip per design: the real review
   node .claude/skills/design-template/scripts/contact-sheet.mjs <out-dir> <occasion-or-id[,id…]>   # overview of the set
   ```
   Review each design on its **large strip** (600–900 px tall) — the contact sheet rows are too small to judge text collisions or contrast; use the sheet to compare the set for variety. Look like a designer: clipped/overflowing text, text colliding with text, headline hidden by a photo, low contrast, a sticker over a face, an empty dead slide, a cut with no bridge, a photo that doesn't suit its frame, anything that looks templated (everything at 0°, equal-size grid). Fix and re-render. Every design must be looked at after its last edit — tests can't judge taste.

8. **Finish.**
   - Run the idea tests (`npx vitest run --project unit src/templates/ideas`) and `npx tsc -b`.
   - Show the owner the contact sheet with a one-line concept per design (SendUserFile when you're the main session; a subagent returns the sheet path instead).
   - Commit only as `CLAUDE.md` and the owner's instructions say (that file is the authority on branch, review and trailer rules; it overrides any generic global rule). Subagents never commit.

## Big batches (more than ~8 designs)

Fan out designer subagents, one or two occasions each, so they work in parallel without collisions:
- Each agent owns its theme file(s) only and its own scratch folder for renders and helper scripts; it must not touch `dsl.ts`, `index.ts`, tests, or another agent's file, and must not commit.
- Wire every new occasion and stub file yourself *before* dispatching (step 2), so `index.ts` doesn't get concurrent edits.
- Brief each agent with: the occasion(s), the count, which lanes/palettes the existing set already uses, which photo themes to borrow from, and a pointer to this skill. Ask for a frank report of skill gaps and renderer bugs.
- A syntax error in one theme file breaks integrity tests and renders for everyone until it's fixed — tell agents to keep files compiling between edits and retry after a minute if a sibling's file is broken.
- When all are back: run the full idea tests, render one contact sheet per occasion, and actually look at every sheet before reporting.

## Fixing or restyling an existing design

Find it with `grep -rn "'<id>'" src/templates/ideas`. Keep its id stable (projects reference `idea:<id>`); change name/look freely. Re-render before and after and show both.

## When the DSL can't do something

Work within it (see "Faking it" in `references/dsl.md` — dashed lines from small rects, chrome text from stroke + offset shadow, etc.). If a capability is genuinely missing and worth adding (e.g. shape shadows), say so to the user as a follow-up rather than editing the renderer mid-task — renderer changes affect every design and need their own tests.

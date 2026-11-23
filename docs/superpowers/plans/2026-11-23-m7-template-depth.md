# M7 Template Depth and Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Save-as-template, hand-designed templates, "Re-layout for N slides" (spec §7.13), off-canvas items, and project backup export/import.

**Architecture:**
- **User templates** are stored in Dexie as `TemplateLayout` data, the same type the generators produce. `applyTemplate` therefore handles them unchanged.
- **Hand-designed templates** are data files under `src/templates/designed/`.
- **The template link** stays in `ProjectDoc.templateRef.templateId`. Generated ids already encode family, variant and theme. User template ids are `user:<uuid>`; designed template ids are `designed:<id>`.
- **Backup** is a zip file (`.seamless`) built with fflate. It holds `project.json`, `photos/<id>.<ext>` (originals), and any user stickers and fonts the project uses.

**Tech Stack:** unchanged. **Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§7.13, §7.14, §8, §9 item 7).

## Global Constraints

The same as M5, plus:
- Designed templates are original compositions. No SCRL template data is copied.

## Review Focus

1. **Re-layout from 4 to 6 slides on a themed generated template:**
   - user text is kept;
   - photo adjustments travel with the photos;
   - the result is one undo step;
   - "Keep my layout" leaves every item where it was.
2. **Removing slides:** items beyond the new edge are kept, greyed, off-canvas, never exported, and can be dragged back.
3. **Importing a backup twice:** this creates two independent projects, with new ids for the project, its photos and its items. Neither shares Dexie rows with the original.
4. **A saved template applied to a project with a different photo count:**
   - photos fill the slots in reading order;
   - any extra slots stay empty frames;
   - any extra photos stay in the tray.
5. **A backup of a project with a 50 MB set of photos:** export and import stream without freezing the UI for more than one long task over 200 ms.

---

### Task 1: Off-canvas items and re-layout

**Files:**
- `src/store/editorStore.ts`
- `src/model/project.ts`
- `CanvasView.tsx`
- `src/export/exportZip.ts`
- `src/ui/editor/RelayoutPrompt.tsx` (new)
- `TopBar` / slide-count control

**Behaviour:**
- **Removing slides:**
  - keep every item;
  - items whose box lies fully beyond the canvas width render at 35% opacity in an off-canvas strip 1 slide wide, on a hatched background;
  - export, preview and thumbnails clip to the canvas.
- **A changed slide count or format, when `templateRef` is a generated or designed id:** show an inline prompt: "Re-layout for N slides" / "Keep my layout".
  - Re-layout regenerates the same family, variant and theme with the new parameters, then applies it with the §7.12 rules. This is one undo step.
  - Keep my layout is today's `resizeProject` behaviour.
- **Format change:** scales uniformly and centres per slide. This is already done; verify it.

**Tests:**
- store unit tests for re-layout: ids kept, user items kept, one undo step;
- e2e: 4 → 6 re-layout; 4 → 3 keeps the off-canvas items, and the exported ZIP has 3 slides with no off-canvas pixels.

### Task 2: Save as template and My templates

**Files:**
- `src/storage/db.ts` (version 3: `userTemplates: 'id, createdAt'`; coordinate the version number with M6's version 2);
- `src/templates/user.ts` (new): `layoutFromDoc(doc): TemplateLayout` and `saveUserTemplate(doc, name)`;
- `catalog.ts`: user templates listed as family `mine`, filtered by an exact slide count and format match;
- `TemplatesPanel.tsx`: a "Mine" chip, delete on hover;
- an editor menu item, "Save as template…".

**Behaviour:**
- Photo items become slots with their slot styles. Template and user decorations (text, stickers, shapes) become decorations. The background is kept.
- Photos inside the template are stripped: no blobs are stored.
- Applying a saved template uses `applyTemplate`.

**Tests:**
- unit: `layoutFromDoc` round-trip;
- e2e: save, open a new project with 7 photos, apply the template: 7 slots are filled and the rest are empty.

### Task 3: Designed templates

**Files:** `src/templates/designed/*.ts` (at least 30 entries, each a `TemplateLayout` factory for `(slides, format)`), `catalog.ts` (family `designed`, tag chips).

**Behaviour:**
- Each designed template declares `slots` (target photo count) and `slides`.
- Designed templates are listed when `|count − slots| ≤ 2`, in the slide count they declare.
- They use the M3 masks, frames, shapes, patterns and theme text.

**Tests:**
- unit: at least 30 designed templates; every slot is inside the canvas; no slot crosses a cut by less than 40 px; the signatures are unique.

### Task 4: Backup export and import

**Files:**
- `src/storage/backup.ts` (new): `exportBackup(projectId): Promise<Blob>` and `importBackup(file): Promise<string>`, which returns the new project id;
- the home screen card menu: "Back up";
- the home header: "Import backup".

**Behaviour:**
- Import validates `schemaVersion` and runs `migrate`.
- Import re-ids the project, its photos and its items, remapping `photoId` and `background.photoId`.
- An invalid file shows an inline error and writes nothing.

**Tests:**
- unit: re-id mapping;
- e2e: back up, import twice, then edit one copy: the other copy does not change; a corrupt zip shows the error.

### Task 5: Equal-spacing snap (spec §7.9, missed in M4)

**Files:** `src/model/snap.ts`, `SnapGuides.tsx`, tests.

**Behaviour:**
- While dragging, when the moving item's gap to a neighbour on one side would equal an existing gap between two other visible, unlocked items in the same row or column (within the threshold), snap to that gap.
- Show distance markers on both gaps.

**Tests:** snap units (equal gap left and right, no snap beyond the threshold); e2e: three photos in a row, drag the third, and its gap snaps to the first gap.

### Task 6: Verification

- Full unit/browser and e2e runs.
- A fresh whole-milestone review.
- A browser walkthrough.

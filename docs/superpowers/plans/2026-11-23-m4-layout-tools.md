# M4 Layout Tools Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Precise, comfortable editing: snapping with guides, multi-select with marquee, align and distribute, group, lock and hide, a Layers panel, copy/paste/duplicate, a context menu, and flip for photos.

**Architecture:**
- Selection stays `selectedIds` in the editor store.
- New store actions are pure document transforms, each one undo step.
- Snapping is a pure function in `src/model/snap.ts` that the canvas calls during drag. Guides draw in a non-listening Konva layer.
- Groups are a `groupId?: string` on `BaseItem`, not nested items. Clicking any member selects the whole group, and transforms apply to all members. This keeps the flat item list that templates, export and z-order already use.

**Tech Stack:** unchanged. **Spec:** docs/superpowers/specs/2026-11-23-seamless-carousel-editor-design.md (§7.3, §9 item 4).

## Global Constraints

Same as M3:
- ports 5198/5199 fixed;
- commits to main after tests;
- no comments;
- failing test first;
- one drawer for all rendering;
- the co-author line on every commit.

## Review Focus

1. Snapping to slide cuts and to other items while dragging a rotated item: guides show and the snap uses rotated bounds.
2. A group dragged across a cut, then undone: one undo step restores every member.
3. A locked item can't be moved by drag, nudge, align or marquee, but can still be selected from the Layers panel.
4. Hidden items are not drawn in export or preview, and never take part in template photo order.
5. Paste after switching projects: photo references to photos not in the project are dropped or re-imported, never left dangling.

---

### Task 1: Model and store

**Files:** `src/model/types.ts`, `migrate.ts` (v3 stays; new optional fields need no migration), `src/store/editorStore.ts`, tests.

**Produces:**
- New `BaseItem` fields: `groupId?: string`, `locked?: boolean`, `hidden?: boolean`.
- `PhotoItem` gains `flipX?: boolean`.
- New store actions:
  - `selectAdd(id)` and `selectToggle(id)`;
  - `selectInRect(rect)`, which uses rotated bounds and skips locked and hidden items;
  - `align(edge: 'left' | 'hcenter' | 'right' | 'top' | 'vcenter' | 'bottom', to: 'selection' | 'slide')`;
  - `distribute(axis)`;
  - `group()` and `ungroup()`;
  - `setLocked(ids, v)` and `setHidden(ids, v)`;
  - `copySelection(): ClipboardData` and `paste(data, at?)`;
  - `bringTo(ids, ...)`, which keeps the existing z-order actions working for multiple items.
- `nudge`, `align` and `distribute` ignore locked items. Selecting one member of a group selects all of its members.
- Rendering skips `hidden` items.

**Tests:** unit tests for each action. Each one is a single undo step. Align to slide uses the slide containing the selection's centre.

### Task 2: Snapping and guides

**Files:** `src/model/snap.ts` (new), `src/ui/editor/CanvasView.tsx`, `src/ui/editor/SnapGuides.tsx` (new).

**Produces:**
- `snap(moving: Bounds, targets: SnapTarget[], threshold: number): { dx: number; dy: number; guides: Guide[] }`.
- Targets are:
  - slide cuts and slide centres (x);
  - the canvas centre line (y), top and bottom;
  - the edges and centres of other unlocked, visible items.
- The threshold is 6 screen px divided by the zoom. Holding Alt disables snapping.

**Tests:** snap units (edge to cut, centre to centre, no snap beyond the threshold, the nearest target wins). e2e: dragging a photo near a cut snaps its edge exactly to the cut.

### Task 3: Selection UX

**Files:** `CanvasView.tsx`, `useShortcuts.ts`, `src/ui/editor/ContextMenu.tsx` (new).

**Behaviour:**
- Shift-click adds or removes an item from the selection.
- Dragging on empty canvas draws a marquee.
- The Transformer handles multi-selection, with one undo step per transform, closed from the Transformer's `transformend`.
- Shortcuts:
  - Cmd+C / Cmd+V / Cmd+D;
  - Cmd+G / Shift+Cmd+G to group and ungroup;
  - Cmd+L to lock;
  - Cmd+A to select all on the canvas.
- Right-click opens a context menu with Cut, Copy, Paste, Duplicate, Delete, Bring forward, Send backward, To front, To back, Group, Ungroup, Lock, Hide, Flip (photo, sticker) and Align ▸.

**e2e:** marquee selects three items; group then drag moves all three in one undo step; copy and paste lands offset by 40 px; the context menu deletes an item.

### Task 4: Layers panel and align toolbar

**Files:**
- `src/ui/editor/LayersPanel.tsx` (new, rail entry `layers` with lucide `Layers`);
- `src/ui/editor/AlignBar.tsx` (new, shown in the properties panel when 2+ items are selected, or with one item for "to slide");
- `LeftRail.tsx` and `EditorScreen.tsx`.

**Behaviour:**
- The Layers panel lists items top first with a type icon and a name: photo order number, the first 20 characters of a text, the sticker or shape name.
- Rows have eye (hide) and lock toggles, can be dragged to reorder (one undo step each), are selected on click, and can be renamed by double-click (`name?: string` on `BaseItem`).
- Grouped items appear indented under a group row.

**e2e:** hide an item in Layers and export skips it; lock an item and dragging on the canvas doesn't move it; reorder by drag changes z-order.

### Task 5: Verification

Full run, a fresh whole-milestone review, and a walkthrough. No pause.

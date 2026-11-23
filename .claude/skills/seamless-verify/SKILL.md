---
name: seamless-verify
description: How to build, test and verify any change to the Seamless carousel editor before calling it done or committing — test commands and layout, e2e helpers and flake handling, in-browser checks in light and dark themes, contrast/hover audits, UI pitfalls this codebase has hit (native dialogs, clipped tooltips, theme tokens), and the commit workflow. Use this whenever you change Seamless code, fix a Seamless bug, review a Seamless diff, add a UI control, or are about to commit in this repo — even for "small" UI tweaks.
---

# Verifying changes in Seamless

React 19 + TypeScript (strict) + Vite + Konva canvas, zustand+immer store, Dexie (IndexedDB), PWA via workbox. One shared drawer (`src/render/draw.ts`) renders canvas, export, previews and thumbnails — a rendering change shows up everywhere, so verify all of them.

## House rules (the owner's, non-negotiable)

- **TDD**: write the failing test, watch it fail for the right reason, then implement. A test that passes before the fix proves nothing.
- **No code comments**, minimal diffs, root-cause fixes (no band-aids).
- **Never fabricate results** — report test output as it is, including flakes and failures.
- **Ports are fixed**: dev `5198`, built app `5199` (`npm run app`). Never change them. A dev server is usually already running; check `curl -s -o /dev/null -w "%{http_code}" http://localhost:5198/` before starting one.
- **Don't run Prettier** — the repo has no Prettier config and its defaults (semicolons, double quotes) wreck the house style (no semicolons, single quotes, long lines). Match the surrounding code by hand.
- **Commits**: on `main` directly after a reviewer pass (this repo's override of the global "never commit on main" rule), message ends with the session's `Co-Authored-By` line. Commit only what you verified.

## Test layout and commands

| What | Where | Run |
|---|---|---|
| Unit (jsdom) | `src/**/__tests__/*.test.ts(x)` | `npx vitest run --project unit [path] [-t name]` |
| Browser (real Chromium) | `src/**/__tests__/*.browser.test.ts(x)` | `npx vitest run --project browser` |
| End-to-end (Playwright, uses dev server 5198) | `e2e/*.spec.ts` | `npx playwright test [file] [-g name] --reporter=line` |
| Types | | `npx tsc -b` |
| Lint | | `npx oxlint` |

- Tests sit in a `__tests__` folder beside their source; import with `../thing`.
- Long output: redirect to a scratch file and read the tail (`... > log 2>&1; tail log`). The `rtk` hook compacts some commands; use `rtk proxy <cmd>` for raw output.
- `.vitest/json/output.json` is shared — parallel agents overwrite it; read console output instead.
- Full gate before commit: `npx tsc -b && npx oxlint && npx vitest run && npx playwright test` (e2e ≈ 2.5 min, run it in the background).

## E2E helpers and patterns (`e2e/helpers.ts`)

- `resetDb(page)` in `beforeEach` — clears IndexedDB. localStorage starts empty per test (fresh context).
- `newProjectWith(page, files)` — photos-first project; lands in the editor with the Templates panel open.
- `state(page)` — the editor store snapshot (`window.__editor`, dev only).
- `classicTemplates(page)` — Templates panel defaults to the **Design** tab; call this before using classic template test ids (`tpl-grid:0`, `tpl-filter-*`, `tpl-theme-*`).
- Template page tests: click `tb-tab-classic` first for classic cards.
- Fail on any native dialog: `page.on('dialog', d => { throw new Error(d.type()) })`.
- Colour/contrast assertions: compute WCAG contrast from `getComputedStyle` in `evaluate` (see `e2e/home.spec.ts` "readable on hover") and check both `page.emulateMedia({ colorScheme: 'light' | 'dark' })`.

## Flakes

The common flake is the dev server hot-reloading while tests run (someone — often another agent — is editing files): symptoms are `__editor` undefined, a click timing out, or a blank page. Before calling a failure flaky:
1. Re-run just that spec with `--repeat-each=3`.
2. If it passes every time and nothing was editing files during the first run, report it as a flake *by name* in your summary.
3. If it fails again, it's a bug — investigate (superpowers:systematic-debugging), don't retry-until-green.

## Checking it in a real browser

Tests don't see design problems. After UI changes, open the page in the in-app browser (or Chrome) and look:
- Desktop (≥1280 wide) **and** phone width (375): no horizontal page scroll; the Templates Design grid and panels fit.
- **Light and dark** themes (toggle in the top bar, or `resize_window`/`emulateMedia` colour scheme).
- Hover and keyboard focus states of anything you added. `node .claude/skills/seamless-verify/scripts/hover-contrast.mjs [port] [/path …]` hovers every visible button in both themes and flags text/background contrast below 4.5:1 (exit code 1 if any).
- The editor at different zooms; export a ZIP if rendering changed (canvas and export must match).
- Reset any viewport emulation when done.

## UI pitfalls this codebase already hit

- **Never use `window.confirm/alert/prompt`.** Some browsers (including the app's in-app browser, or Chrome after "prevent additional dialogs") return instantly with no dialog, so the action silently does nothing. Use `src/ui/ConfirmDialog.tsx`.
- **Every colour comes from a CSS token**, defined in all three theme blocks at the top of `src/styles.css`: `:root`, `:root[data-theme='dark']`, and `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']):not([data-theme='dark']) }`. A colour hard-coded for one theme is a dark-mode bug.
- **Variants must override hover too.** The base `.btn:hover:not(:disabled)` sets a grey background; a coloured variant (e.g. `.btn--destructive`) needs its own `:hover` with background, border and text colour, or it turns grey-on-white.
- **Tooltips**: use the `data-tip` attribute (styled tooltip, `data-tip-align="end" | "end-above"` near right edges) plus `aria-description`, not `title`. Don't put them inside an `overflow: hidden` ancestor — clip the inner media instead of the card.
- **Segmented controls vs tabs**: content switches use `role="tablist"/"tab"` with roving tabindex and arrow keys (see `src/ui/templates/TemplateTabs.tsx`).
- **Lazy previews**: `IntersectionObserver` rooted at `.panel` in the editor; key preview components by anything that changes their aspect (e.g. format) so stale images don't stretch.
- **Persisted UI choices**: `useStoredChoice` (wraps localStorage in try/catch; it can throw in private mode).
- **Phone width grids**: `minmax(min(<px>, 100%), 1fr)`.

## Reviewer pass

Before committing a feature, get a fresh review: dispatch a reviewer subagent (most capable model) on the diff with the focus areas — correctness, state/effect bugs, a11y, regressions in existing flows, offline behaviour. Re-grade its findings by real user impact; fix Critical/Important with a failing test first; list deferred minors and any findings you rejected (with why) in your final message.

---
name: frontend-design
description: Enforces FinTracker's unified frontend design system (IBM Carbon + Ant Design with MD3/Apple HIG responsive ergonomics), three-layer CSS design tokens, and mandatory rendered-screenshot visual QA loop. Use whenever creating or modifying any frontend page, layout, component, or style in app/ or components/.
---

# FinTracker Frontend Design & Visual Verification Skill

Use this skill **before** creating or modifying any frontend route (`app/`), component (`components/`), or stylesheet (`app/globals.css`). Never treat a UI change as complete until design tokens pass automated auditing **and** actual rendered screenshots have been visually inspected on desktop and mobile in both light and dark themes.

---

## Step 1: Read the Design Specification First (Mandatory Gate)

Before editing any frontend file, read:

1. `DESIGN.md` — authoritative specification for FinTracker's **IBM Carbon + Ant Design** system, grid architecture, spacing scale, radius scale, typography scale, visual hierarchy, whitespace principles, and canonical responsive breakpoints.
2. The token declaration block (`/* @design-tokens-start */` .. `/* @design-tokens-end */`) in `app/globals.css`.

---

## Step 2: Implement Strictly Within the Token System

Follow these non-negotiable engineering rules:

1. **Preserve the two-surface architecture**:
   - `.guest-shell` (signed-out private landing): Top-Bottom centered layout (`1152px` inner width / `1248px` max container), botanical green OKLCH surfaces (`--surface-0..3`), zero exposed financial controls or records.
   - `.finance-shell` (signed-in workspace): Left-Right hybrid layout (`232px` fixed / `88px` collapsed dark sidebar + fluid workspace capped at `1600px`), high-legibility slate/cobalt surfaces.
2. **No arbitrary values**:
   - **Spacing (`padding`, `margin`, `gap`)**: Use only `var(--space-*)` (`0, 2, 4, 6*, 8, 12, 16, 20, 24, 32, 40, 48, 64` px; `6px` optical-only) or semantic spacing tokens (`--spacing-*`, `--panel-padding`, `--card-padding`, `--modal-padding`, `--table-cell-padding-*`, `--button-padding-*`, `--input-padding-*`).
   - **Border radius**: Use only `--radius-xs` (`2px`), `--radius-sm` (`4px`), `--radius-md` (`8px`), `--radius-lg` (`12px`), `--radius-xl` (`16px`), `--radius-full` (`9999px`) or component radius tokens. Respect concentric nesting (`inner = outer - padding`).
   - **Font sizes**: Use only `var(--text-*)`. Keep all readable UI text `>= 12px` (`--text-xs`); reserve `--text-micro` (`10px`) strictly for decorative landing notebook artwork.
   - **Colors**: Never hardcode hex, `rgb()`, `hsl()`, or `oklch()` outside `/* @design-tokens-start */ ... /* @design-tokens-end */` in `app/globals.css`.
   - **Icons**: Use only `16`, `18`, `20`, or `24` px on `<Icon>` and `.ui-icon` SVGs.
   - **Tailwind utilities**: Never use arbitrary bracket classes (`p-[13px]`, `rounded-[7px]`, `text-[15px]`, `bg-[#...]`).
3. **Use only canonical breakpoints**:
   - `max-width: 600px` (Mobile / Compact)
   - `max-width: 850px` / `min-width: 851px` (Tablet / Medium)
   - `max-width: 1150px` (Compact Desktop / Expanded)
   - `min-width: 1500px` (Wide Desktop / Max)
4. **Enforce alignment, hierarchy, and financial invariants**:
   - Align page headers, panel headings, and landing topbar/hero along unified leading key lines.
   - Center icons vertically next to left-aligned text; keep `.ui-icon` baseline offset at `0.125em`.
   - Right-align all monetary and rate columns with `.numeric` (`tabular-nums`, 2-decimal precision from `shared/finance.ts`). Keep non-primary table cells `white-space: nowrap` inside keyboard-focusable `.table-scroll` containers.
   - Keep interactive touch targets `>= 44px` (`--touch-target-min`).
   - Keep blank/unrecorded (`—` / `未记录`) visually distinct from explicit `0.00`, preserve independent income/expense completeness chips, and maintain light/dark optical font weights, WCAG AA contrast (`>= 4.5:1` text, `>= 3:1` large text and focus ring), reduced motion, and `forced-colors` High Contrast focus.

---

## Step 3: Run Token Audit and Static Verification

Run these commands from the repository root:

```powershell
pnpm check:tokens
pnpm lint
pnpm typecheck
pnpm format:check
pnpm exec vitest run scripts\check-design-tokens.test.ts components\finance-app.test.tsx
```

Fix any token, lint, type, formatting, or unit-test failures before moving to browser rendering.

---

## Step 4: Render Real Pages and Capture Screenshots

Always write browser artifacts **outside** the repository (for example under the OS temp folder or session artifacts directory — never inside the git repo):

```powershell
$env:BROWSER_ARTIFACT_DIR = Join-Path $env:TEMP "fintracker-visual-qa"
pnpm exec vitest run components\finance-app.test.tsx
pnpm build
pnpm check:public
pnpm test:browser
```

If Playwright's bundled Chromium is not installed, set `$env:BROWSER_EXECUTABLE` to a local Chromium-based browser (such as Chrome or Edge) before running `pnpm test:browser`.

This produces real rendered screenshots across viewports and themes in `$env:BROWSER_ARTIFACT_DIR`:

- Landing page: `presentation-light-1440.png`, `presentation-dark-1440.png`, `presentation-light-390.png`, `presentation-dark-390.png`, `preview-1440.png`, `preview-390.png`
- Signed-in workspace (light & dark, `1440px` desktop & `390px` mobile):
  - `workspace-dashboard-{light,dark}-{1440,390}.png`
  - `workspace-ledger-board-{light,dark}-{1440,390}.png`
  - `workspace-assets-{light,dark}-{1440,390}.png`
  - `workspace-accounts-{light,dark}-{1440,390}.png`

For any newly added page or modal state not yet covered by `scripts/browser-check.ts`, extend the synthetic fixture capture in `components/finance-app.test.tsx` and screenshot loop in `scripts/browser-check.ts` so the new UI is always rendered and checked.

---

## Step 5: Visually Inspect Screenshots and Auto-Fix Defects

Open the captured PNG files directly with your image-viewing tool and audit every affected view against `references/visual-review-checklist.md`:

1. **Alignment & Key Lines**: Verify topbar-to-hero left alignment, section/panel left edges, right-aligned tabular numbers, and icon-to-text vertical centering.
2. **Whitespace & Rhythm**: Verify clear 3-tier proximity (`8px / 16px / 24px`), generous `48px` section separation (`32px` mobile on annual overview, exact `48px` on asset bands), and zero cramped or uneven margins.
3. **Visual Hierarchy**: Verify Dashboard hero dominance (`>50%` first screen, all 12 month labels visible), clear KPI-to-label scale contrast, and distinct status badges (`complete` / `partial` / `missing` / `prior valuation`).
4. **Mobile & Tablet Adaptation**: Inspect `390px` screenshots (and verify `320px` passes automated checks) for zero horizontal overflow, legible text wrapping, clear 2×2 metric grids, `44px` touch targets, visible scroll hints, and clean modal/form stacking.
5. **Theme & Locale Parity**: Compare light and dark screenshots to confirm zero leaked hardcoded colors, balanced contrast, and clean CJK/English typography.

**Mandatory Auto-Fix Loop**:

- If **any** visual defect is found in any screenshot, fix it immediately in `app/globals.css` or `components/`.
- Re-run `pnpm check:tokens`, `pnpm build`, `pnpm test:browser`, and re-inspect the updated screenshots.
- Clean up temporary artifact files when verification completes, and confirm `git status` contains no screenshot or synthetic fixture files inside the repository.

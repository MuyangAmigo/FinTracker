# Visual Review Checklist (FinTracker)

Inspect rendered desktop (`1440px`) and mobile (`390px`) screenshots in both **light** and **dark** modes against every item below. Any failure requires an immediate code fix, rebuild, re-capture, and re-inspection.

## 1. Alignment & Key Lines

- [ ] **Landing header & hero key line**: Left edge of `.brand-access` aligns vertically with `.landing-kicker`, `.landing-copy h1`, and `.landing-features` at `1440px`, `1024px`, and `390px`.
- [ ] **Workspace key lines**: Page heading, section headings, panel headers, and primary content start on consistent vertical alignment lines.
- [ ] **Numeric alignment**: All currency amounts, totals, and savings rates are right-aligned in tables (`.numeric`) and use `tabular-nums` with consistent 2-decimal formatting.
- [ ] **Icon + text alignment**: Icons sit vertically centered with adjacent labels without floating high or low (`top: 0.125em` on `.ui-icon`).

## 2. Whitespace & Spatial Rhythm

- [ ] **Proximity grouping**: Related elements (icon + label, field + label, badge pairs) sit `4px–12px` apart; unrelated sections have `32px–48px` breathing room.
- [ ] **Band separation**: Annual overview bands use `48px` desktop (`32px` mobile); Asset bands keep exact `48px` separation across all viewports.
- [ ] **Balanced containers**: Panels (`24px` desktop / `20px` mobile) and cards (`16px`) show symmetric top/bottom and left/right padding without clipping borders or shadows.
- [ ] **No visual clutter**: Hierarchy comes from scale, weight, and negative space rather than redundant nested borders.

## 3. Visual Hierarchy & Financial Clarity

- [ ] **Dashboard hero dominance**: 12-month cash-flow chart leads first-screen focus (`>50%` content area at `>= 1280px`) with all 12 month labels visible above the fold.
- [ ] **Typography contrast**: Clear visual step between Hero Asset Total (`32px`), Page H1 / Primary KPI (`28px`), Section H2 (`18px`), Panel H2 (`16px`), Body (`14px`), Table Cells (`13px`), and Captions/Badges (`12px`).
- [ ] **Status clarity**: `已完成` (green), `待补全` / `未完成` (amber), `未记录` (neutral muted), and `较早估值` (amber) are immediately distinguishable; blank (`—`) is never confused with `0.00`.
- [ ] **Consistent radii**: All sibling controls share `8px` (`--radius-md`), panels/modals share `12px` (`--radius-lg`), badges share `4px` (`--radius-sm`), and nested controls look concentric.

## 4. Mobile & Tablet Adaptation (`390px` / `320px`)

- [ ] **Zero horizontal page overflow**: Full-page viewport never scrolls horizontally; only intentional `.table-scroll`, `.board-scroll`, and `.chart-scroll` regions scroll internally.
- [ ] **Touch targets**: Every visible button, input, select, and toggle meets the `44px` minimum height without colliding with neighbors.
- [ ] **Navigation reflow**: Sidebar cleanly becomes a 4-column top navigation bar (`56px` items), the collapse button stays anchored top-right, and the merged language/theme control capsule aligns top-right with the page header.
- [ ] **Metric & card reflow**: 4-column metrics cleanly reflow into 2×2 grids with balanced borders; currency figures stay legible without awkward character splits.
- [ ] **Scroll hints & modals**: Mobile scroll hints appear for wide charts/tables/boards; dialogs remain centered with `16px` horizontal viewport margins and zero clipping.

## 5. Theme & Bilingual Integrity

- [ ] **Light & dark parity**: Both themes preserve WCAG AA contrast (`>= 4.5:1` body text, `>= 3:1` large text & focus ring) with zero un-themed light boxes in dark mode or dark boxes in light mode.
- [ ] **Landing privacy**: Signed-out screenshots show zero financial controls, sidebar chrome, or placeholder ledger figures.
- [ ] **Bilingual typography**: `zh-CN` renders clean CJK sans/serif hierarchy; `en` renders `Figtree` + `Newsreader` without overflow or clipped buttons.

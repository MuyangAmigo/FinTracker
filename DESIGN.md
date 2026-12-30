# FinTracker Design System (`DESIGN.md`)

FinTracker is a private, bilingual (Chinese `zh-CN` / English `en`) household finance workspace built with Next.js static export, React 19, Tailwind CSS v4, and semantic CSS custom properties (`app/globals.css`).

This document is the permanent single source of truth for frontend layout, spacing, alignment, visual hierarchy, whitespace, responsive breakpoints, design tokens, and visual verification. Every new or modified frontend page or component **must** read and follow this specification.

---

## 1. Design System Selection

Six official design systems were evaluated against FinTracker's product positioning (calm monthly household accounting, dense tabular reports, independent asset valuations, dual desktop/mobile usage, Chinese-first bilingual UI):

| Design System                                             | Core Strength Evaluated                                                                                                                                                                                                          | Role in FinTracker                                                                                                          |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **IBM Carbon Design System** (Spacing & 2x Grid)          | 8px mini-unit (`2x Grid`), strict `2px–64px+` spacing scale, fluid/fixed/hybrid panel behavior, visible key lines, intentional density vs. whitespace contrast, responsive scale-stepping                                        | **Primary foundation** for spacing tokens, grid geometry, panel density, and responsive rhythm                              |
| **Ant Design** (Layout, Proximity & Alignment)            | `1440px` canonical canvas, Left-Right workspace adaptation, Top-Bottom landing adaptation, 8px base unit (`y = 8 + 8n`), 3-tier proximity (`8px / 16px / 24px`), even-number rule, right-aligned fixed-decimal financial numbers | **Primary foundation** for workspace/landing layout patterns, CJK-friendly proximity tiers, and financial table alignment   |
| **Google Material Design 3** (Layout & Canonical Layouts) | Breakpoint-driven single-pane to dual-pane reflow (`Compact < 600px`, `Medium`, `Expanded`, `Large`, `Extra-large`), canonical list-detail and supporting-pane layouts                                                           | **Targeted supplement** for adaptive pane reflow and breakpoint tier discipline                                             |
| **Apple Human Interface Guidelines** (Layout)             | Reading-order visual hierarchy (top/leading first), native progressive disclosure, `44px` minimum touch targets on Web/iOS, safe reflow under larger text sizes                                                                  | **Targeted supplement** for touch-target ergonomics, progressive disclosure (`<details>`), and reading-order hierarchy      |
| **Microsoft Fluent 2** (Layout)                           | 4px sub-grid optical increments (`2px`, `6px`), centered-icon with left-aligned text alignment rule, responsive techniques (reposition, resize, reflow, show/hide, re-architect)                                                 | **Reference alignment rule** for optical icon/badge spacing (`6px` only where optically required) and object-text alignment |
| **Atlassian Design System** (Spacing)                     | Three named spacing usage bands (`Small 0–8px`, `Medium 12–24px`, `Large 32–80px`) and Gestalt proximity/similarity/rhythm guidance                                                                                              | **Reference taxonomy** reinforcing the 3-tier semantic spacing model                                                        |

### Selected Architecture: **IBM Carbon + Ant Design** (with MD3 / Apple HIG Adaptive Ergonomics)

FinTracker is a data-centric financial workspace with a calm editorial entry page. Pairing **IBM Carbon** (information-dense grid & strict spacing scale) with **Ant Design** (Chinese-friendly financial alignment, Left-Right/Top-Bottom layout adaptation, and 3-tier proximity) fits the product directly without enterprise bloat.

### Anti-Conflict Boundaries (Strictly Forbidden)

To prevent visual conflict across design systems, FinTracker **forbids**:

- Mixing incompatible surface idioms (no Material ripple/floating FABs/pill-heavy chrome, no Apple Liquid Glass translucency over workspace tables, no Fluent acrylic overlays).
- Mixing conflicting spacing or radius scales (no odd-pixel spacing like `7px`, `9px`, `11px`, `13px`, `15px`, `17px`, `22px`, `25px` and no ad-hoc radii like `5px`, `6px`, `7px`, `9px`, `10px`, `14px`, `18px`).
- Introducing unapproved media-query breakpoints outside the four canonical breakpoints in Section 6.

---

## 2. Two Surfaces, One Token System

FinTracker renders two visually distinct surfaces that share **one identical geometry system** (spacing, radius, typography scale, touch targets, focus rings, and breakpoints):

1. **Signed-out Private Landing (`.guest-shell`)**
   - **Layout**: Ant Design Top-Bottom centered layout (`1152px` inner content width, `1248px` max container with `48px` desktop side margins).
   - **Palette**: Calm botanical green accent on Travel Journal's warm ivory light surfaces (`#faf9f5` canvas, `oklch(96%..100% 0.006/0 75)`) and warm charcoal dark surfaces (`oklch(22%..28% 0.004 75)`).
   - **Constraint**: Zero financial controls or fabricated records before authentication.
2. **Signed-in Financial Workspace (`.finance-shell`)**
   - **Layout**: Ant Design / IBM Carbon Left-Right hybrid layout (`232px` fixed collapsible sidebar, `88px` collapsed rail, fluid workspace capped at `1600px`).
   - **Palette**: High-legibility cobalt accent (`#285bdd` light / `#91b3ff` dark) on Travel Journal's warm ivory light (`#faf9f5` / `#ffffff` / `oklch(96% 0.006 75)`) and warm charcoal dark (`oklch(22%..28% 0.004 75)`) surfaces, with dark charcoal persistent navigation (`oklch(22% 0.004 75)` light / `oklch(18% 0.004 75)` dark).

---

## 3. Grid & Layout Architecture

### 3.1 Canonical Dimensions

| Token                       | Value    | Purpose                                                                                    |
| --------------------------- | -------- | ------------------------------------------------------------------------------------------ |
| Canonical design canvas     | `1440px` | Primary desktop layout & screenshot reference width                                        |
| `--container-workspace-max` | `1600px` | Maximum fluid width of signed-in `main.finance-main`                                       |
| `--container-landing-inner` | `1152px` | Inner content width for landing header and hero (`144 × 8px`)                              |
| `--container-landing-max`   | `1248px` | Outer `.landing-main` cap (`1152px + 48px × 2`) so topbar and hero share one left key line |
| `--sidebar-width`           | `232px`  | Fixed desktop sidebar width (`29 × 8px`)                                                   |
| `--sidebar-width-collapsed` | `88px`   | Collapsed icon-only sidebar rail (`11 × 8px`)                                              |
| `--modal-width-default`     | `680px`  | Standard form dialog (account, income source, balance entry)                               |
| `--modal-width-wide`        | `1040px` | Wide monthly ledger review/edit dialog (`min(1040px, 100vw - 32px)`)                       |

### 3.2 Hybrid Box Rules (IBM Carbon)

| Region                                  | Width                                                                 | Height                                                                          | Behavior                                                                                                                   |
| --------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Sidebar (`.sidebar`)                    | Fixed (`232px` / `88px`) on `> 850px`; fluid full-width on `<= 850px` | Full viewport (`inset: 0 auto 0 0`) on desktop; content height on tablet/mobile | Collapses to icon rail on desktop; converts to 4-column top nav bar at `<= 850px`                                          |
| Landing Header (`.guest-shell .topbar`) | Fluid full width                                                      | Fixed (`96px` / `80px` / `72px`)                                                | Horizontal padding matches `.landing-main` at every breakpoint                                                             |
| Main Workspace (`.finance-main`)        | Fluid up to `1600px`                                                  | Fluid content                                                                   | Centered with `margin: 0 auto`, padded via `--spacing-page-y` / `--spacing-page-x`                                         |
| Data Tables (`.table-scroll`)           | Fluid `100%`                                                          | Fluid content                                                                   | Never compress or vertically wrap non-primary numeric cells; provide keyboard-focusable horizontal scroll (`tabIndex={0}`) |
| Supporting Rail (`.account-actions`)    | `1fr` in `2fr : 1fr` grid                                             | Sticky (`top: 24px`, `max-height: calc(100svh - 48px)`)                         | Transitions to `position: static` 2-column action panel above main content at `<= 1150px`                                  |

### 3.3 Canonical Page Layouts

- **Landing (`/`, signed out)**: Top header pairing the left brand/sign-in access with the top-right display/language control capsule, followed by a 2-column hero (`1.1fr : 1fr`, `48px` gap) above a 3-column feature row (`48px` gap).
- **Annual Overview (Dashboard)**:
  - Band 1 (`Cash Flow`): 2-pane `.overview-hero` (`2.2fr : 1fr`, `24px` gap) pairing `.hero-chart` (must occupy **>50%** of first-screen content area at `>= 1280px` with all 12 month labels above the fold) and `.annual-figures` summary card.
  - Band 2 (`Assets`, `48px` below Band 1): `.asset-overview` (`minmax(240px, 0.9fr) minmax(0, 2fr)`, `32px` gap) pairing total valuation with the donut composition panel.
- **Monthly Accounting (Ledger)**:
  - Band 1: Full-width 4-column `.metrics` bar bordered top and bottom (`4 -> 2` columns on compact screens).
  - Band 2 (`48px` below Band 1): View switcher (`Status Board` / `Comparison Table`). Default board uses a 3-column status grid (`repeat(3, minmax(248px, 1fr))`, `24px` gap) with keyboard-scrollable `.board-scroll`.
- **Assets**:
  - Three strictly separated vertical bands (`.asset-bands`, `gap: var(--space-12)` = **`48px`**): (1) Valuation Summary + Period Picker/CTA, (2) Account Valuation Table, (3) Valuation History + Native Reference Disclosure.
- **Accounts**:
  - Supporting-pane layout (`.account-layout`, `2fr : 1fr`, `32px` gap): scrollable `.accounts-main` (`48px` gap between Accounts panel and Income Sources panel) beside sticky `.account-actions`.

---

## 4. Three-Layer Design Tokens

All tokens are defined in `app/globals.css` in three explicit layers (`Primitive -> Semantic -> Component`) and bridged to Tailwind CSS v4 via `@theme`. Component selectors **must** consume semantic or component tokens rather than raw literals.

### 4.1 Spacing Scale (8px Base Unit / 4px Sub-Grid)

| Primitive Token | Value  | Grid Multiple | Semantic Role / Approved Use                                                                                                                |
| --------------- | ------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `--space-0`     | `0px`  | `0×`          | Reset margins/padding                                                                                                                       |
| `--space-0-5`   | `2px`  | `0.25×`       | Carbon `$spacing-01`: hairline bar min-height, micro badge vertical padding                                                                 |
| `--space-1`     | `4px`  | `0.5×`        | Carbon `$spacing-02`: chart bar gap, nav vertical gap, view-switch inset, tight label offset                                                |
| `--space-1-5`   | `6px`  | `0.75×`       | Optical micro-step **only** for badge/chip inline gaps and stacked caption spacing                                                          |
| `--space-2`     | `8px`  | `1×`          | **Ant Small** (`--spacing-tight`): icon-to-text gap, button row gap, control groups, badge inline padding                                   |
| `--space-3`     | `12px` | `1.5×`        | **Compact** (`--spacing-compact`): input horizontal padding, form label-to-field gap, nav item padding, card stack gap                      |
| `--space-4`     | `16px` | `2×`          | **Ant Medium** (`--spacing-medium`): card padding, form row gap, button inline padding, mobile page inline padding, table vertical padding  |
| `--space-5`     | `20px` | `2.5×`        | Compact mobile panel/modal padding, annual metric vertical padding                                                                          |
| `--space-6`     | `24px` | `3×`          | **Ant Large** (`--spacing-loose`): desktop panel padding, modal padding, table horizontal padding, hero/board grid gap, tablet page padding |
| `--space-8`     | `32px` | `4×`          | **Page rhythm** (`--spacing-page-x/y`): desktop workspace padding, heading bottom margin, dual-pane gap, mobile section band gap            |
| `--space-10`    | `40px` | `5×`          | Wide desktop (`>= 1500px`) page padding, landing bottom padding                                                                             |
| `--space-12`    | `48px` | `6×`          | **Section rhythm** (`--spacing-section`): desktop annual section separation, asset band gap, landing hero/feature gaps                      |
| `--space-16`    | `64px` | `8×`          | Major structural separation (reserved for large landing/editorial blocks)                                                                   |

**Semantic Spacing Tokens**:

- `--spacing-tight: var(--space-2)` (`8px`)
- `--spacing-compact: var(--space-3)` (`12px`)
- `--spacing-medium: var(--space-4)` (`16px`)
- `--spacing-loose: var(--space-6)` (`24px`)
- `--spacing-page-x: var(--space-8)` (`32px` -> `24px` tablet -> `16px` mobile)
- `--spacing-page-y: var(--space-8)` (`32px` -> `24px` tablet/mobile)
- `--spacing-section: var(--space-12)` (`48px` -> `32px` mobile)

### 4.2 Border Radius Scale (6 Unified Tokens)

| Token           | Value    | Approved Components                                                                                                                                                            |
| --------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--radius-xs`   | `2px`    | Chart bar top corners (`2px 2px 0 0`), chart legend squares                                                                                                                    |
| `--radius-sm`   | `4px`    | Status chips (`.record-state`), tags (`.owner-tag`, `.mini-tag`, `.old-balance`), inner `.view-switch button`, focusable `.chart-scroll`                                       |
| `--radius-md`   | `8px`    | Buttons (`.primary-button`, `.secondary-button`, `.text-button`), inputs & selects, `.nav-item`, `.sidebar-toggle`, `.view-switch`, `.month-card`, `.alert`, `.skeleton-block` |
| `--radius-lg`   | `12px`   | Major surfaces: `.panel`, `.annual-figures`, `.account-actions`, `.asset-summary`, `.modal`, `.loading-banner`, `.save-bar`, `.landing-label`, `.landing-setup`                |
| `--radius-xl`   | `16px`   | `.boot-loading-card`, `.empty-icon`, `.landing-notebook` outer corners                                                                                                         |
| `--radius-full` | `9999px` | `.profile-avatar`, `.login-button`, `.control-capsule`, `.control-capsule-button`, `.status-dot`, `.nav-dot`, `.donut`, `.loading-spinner`, `.boot-loading-track`              |

**Concentric Nesting Rule**: When a rounded element sits inside a padded rounded container, set `inner-radius = max(4px, outer-radius - container-padding)`. Example: `.view-switch` (`8px` radius, `4px` padding) contains buttons with `--radius-sm` (`4px`).

### 4.3 Typography Scale

#### Font Families

- `--font-sans-zh`: `"PingFang SC", "Microsoft YaHei", "Aptos", "Segoe UI", sans-serif` (default `zh-CN` body)
- `--font-serif-zh`: `"Songti SC", "STSong", "Noto Serif CJK SC", serif` (landing display copy & notebook artwork)
- `--font-sans-en`: `var(--font-en-sans), "Aptos", "Segoe UI", sans-serif` (`Figtree` when `html[lang="en"]`)
- `--font-serif-en`: `var(--font-en-serif), Georgia, serif` (`Newsreader` when `html[lang="en"]`)

#### Font Size Scale

| Token                | Value                         | px        | Role                                                                                                                                                 |
| -------------------- | ----------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--text-micro`       | `0.625rem`                    | `10px`    | **Decorative artwork ONLY** (`.notebook-heading`, `.notebook-bottom`, `.notebook-chart > span`). Never use for interactive or informational UI text. |
| `--text-xs`          | `0.75rem`                     | `12px`    | **Minimum readable UI size**: table headers (`th`), captions, metric notes, badges/tags, panel footers, helper text, chart axis labels               |
| `--text-sm`          | `0.8125rem`                   | `13px`    | Dense table cells (`td`), buttons, inputs, secondary descriptions, sidebar display controls                                                          |
| `--text-base`        | `0.875rem`                    | `14px`    | Default `body`, navigation items, card headings, account names, month titles                                                                         |
| `--text-md`          | `1rem`                        | `16px`    | Panel `h2`, landing feature `h2`, month card monetary values, landing description                                                                    |
| `--text-lg`          | `1.125rem`                    | `18px`    | Section `h2` (`.section-heading h2`), mobile brand                                                                                                   |
| `--text-xl`          | `1.25rem`                     | `20px`    | Brand wordmark (`.brand`), compact mobile KPI metric values                                                                                          |
| `--text-2xl`         | `1.5rem`                      | `24px`    | Mobile page `h1`, ledger summary metrics, compact desktop metrics                                                                                    |
| `--text-3xl`         | `1.75rem`                     | `28px`    | Desktop page `h1`, primary annual KPI metrics, donut center count                                                                                    |
| `--text-4xl`         | `2rem`                        | `32px`    | Hero total assets figure (`.asset-summary strong`), notebook display title                                                                           |
| `--text-hero`        | `clamp(2.5rem, 4.5vw, 4rem)`  | `40–64px` | Editorial landing page `h1` (desktop/tablet)                                                                                                         |
| `--text-hero-mobile` | `clamp(2.25rem, 8.5vw, 3rem)` | `36–48px` | Editorial landing page `h1` (`<= 600px`)                                                                                                             |

#### Line Heights & Weights

- Line heights: `--leading-tight: 1.2`, `--leading-snug: 1.4`, `--leading-normal: 1.5`, `--leading-relaxed: 1.75`, `--leading-loose: 2`.
- Optical font weights (dark mode applies `-40` weight compensation on `:root` to prevent halation on dark surfaces):
  - Light `:root`: `regular 400`, `medium 500`, `semibold 600`, `heading 650`, `bold 700`, `brand 750`.
  - Dark `:root`: `regular 360`, `medium 460`, `semibold 560`, `heading 610`, `bold 660`, `brand 710`.
  - `.finance-shell`: `regular 400`, `medium 500`, `semibold 600`, `heading 600`, `bold 650`, `brand 650`.
- **Mandatory numeric & text rules**: `font-variant-numeric: tabular-nums` globally on `body`, `.numeric`, and all metric/chart values; `text-wrap: pretty` on `p, li, td, .entry-note`; `.ui-icon` optical baseline offset `top: 0.125em`.

### 4.4 Component Sizing & Accessibility Tokens

| Token                                                 | Value                             | Rule                                                                                                                                            |
| ----------------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `--touch-target-min`                                  | `44px`                            | Minimum height (and minimum width for icon buttons) of every interactive control (`button`, `input`, `select`, `.checkbox`, `summary` triggers) |
| `--control-height`                                    | `44px`                            | Standard height for buttons, text inputs, selects, and year controls                                                                            |
| `--nav-item-height`                                   | `48px`                            | Desktop sidebar navigation item height                                                                                                          |
| `--nav-item-height-mobile`                            | `56px`                            | Tablet/mobile top navigation grid item height                                                                                                   |
| `--avatar-size`                                       | `40px`                            | Profile avatar inside `44px × 44px` `.login-button`                                                                                             |
| `--icon-sm` / `--icon-md` / `--icon-lg` / `--icon-xl` | `16px` / `18px` / `20px` / `24px` | Standardized SVG icon sizes (only `16`, `18`, `20`, `24` allowed in UI components)                                                              |
| `--donut-size` / `--donut-hole-size`                  | `144px` / `116px`                 | Asset composition donut dimensions                                                                                                              |
| `--chart-bar-width` / `--chart-bar-width-mobile`      | `12px` / `8px`                    | Annual trend bar widths                                                                                                                         |
| `--board-column-min`                                  | `248px`                           | Minimum width of each Monthly Status Board column                                                                                               |

### 4.5 Color, Surface, Focus & Motion Tokens

- **Guest Surfaces (`:root`)**: Travel Journal neutral palette — Light `#faf9f5` / `oklch(96% 0.006 75)` / `oklch(98% 0.006 75)` / `oklch(100% 0 75)` with `#222222` / `#6a6a6a` text; Dark `oklch(22%..28% 0.004 75)` with `#e8e8e6` / `#b7b7ba` text.
- **Workspace Surfaces (`.finance-shell`)**: Same Travel Journal white and dark neutral palette — Light `#faf9f5` canvas, `#ffffff` (`oklch(100% 0 75)`) cards/modals, `oklch(96% 0.006 75)` headers/hover; Dark `oklch(22%..28% 0.004 75)`; dark charcoal sidebar `--nav-surface` (`oklch(22% 0.004 75)` light / `oklch(18% 0.004 75)` dark) and `--nav-active` (`oklch(28% 0.004 75)` / `oklch(26% 0.004 75)`).
- **Merged Control Capsule (`.control-capsule`)**: Language (`EN`/`中`) and theme (Moon/Sun) switches share one pill capsule (`44×44px` circular hit targets) placed at the top right, aligned with the landing `.topbar` and workspace `.page-heading`. On pointer-hover devices it stays collapsed to the pinned theme toggle and expands leftward on hover or keyboard `:focus-visible` without shifting adjacent header text; touch devices keep both controls expanded and directly tappable.
- **Semantic Status Tokens**: `--success` / `--success-soft`, `--warning` / `--warning-soft`, `--error` / `--error-soft`, `--accent-soft`, `--on-accent`, and 6 distinct accessible chart tokens (`--chart-income`, `--chart-expense`, `--chart-category-1..6`).
- **Contrast Invariant**: Every visible text element must achieve **>= 4.5:1** contrast (`>= 3:1` for large text `>= 24px` or `>= 18.66px` bold); `--focus-inner` must be opaque and achieve **>= 3:1** against all four surface levels (`--surface-0..3`).
- **Focus Ring Invariant**: Inputs/selects keep an unchanged border and render a double shadow ring (`0 0 0 2px var(--focus-inner), 0 0 0 5px var(--focus-outer)`); buttons/links/summaries use `2px solid var(--green)` with `4px` offset (or `-4px` inset inside clipped containers like `.references > summary`). Under `@media (forced-colors: active)`, inputs/selects switch to `outline: 2px solid Highlight; box-shadow: none;`.
- **Motion Tokens**: `--duration-fast: 120ms`, `--duration-normal: 200ms`, `--duration-slow: 650ms`; all transitions and animations disable under `@media (prefers-reduced-motion: reduce)`.

### 4.6 Hard Prohibitions (Enforced by `pnpm check:tokens`)

In component rules inside `app/globals.css` (outside `:root` / theme token blocks) and inline styles in `components/`:

1. **No arbitrary spacing** (`padding`, `margin`, `gap`): always reference `var(--space-*)` or semantic spacing tokens (`--spacing-*`, `--panel-padding`, `--card-padding`, `--modal-padding`, `--table-cell-padding-*`, `--button-padding-*`, `--input-padding-*`). Never write raw off-scale pixel lengths.
2. **No arbitrary border-radius**: always reference `var(--radius-*)` or component radius tokens (`--panel-radius`, `--card-radius`, `--button-radius`, `--input-radius`, `--modal-radius`, `--badge-radius`).
3. **No arbitrary font-size**: always reference `var(--text-*)`.
4. **No raw hex/rgb/oklch colors outside token declarations**: every color in a component rule must reference a semantic CSS variable (`var(--ink)`, `var(--muted)`, `var(--surface-*)`, `var(--border)`, `var(--green)`, `var(--warning)`, etc.).
5. **No non-canonical `@media` width breakpoints**: only `600px`, `850px` (`851px` min-width counterpart), `1150px`, and `1500px` are permitted.
6. **No off-scale UI icon sizes**: use `16`, `18`, `20`, or `24` in JSX components.

---

## 5. Alignment, Visual Hierarchy & Whitespace Principles

### 5.1 Alignment & Key Lines

- **Unified leading key line (Ant Design + IBM Carbon)**: Page titles, section titles, panel headings, body copy, and landing header/hero left edges must share consistent vertical alignment lines.
- **Object + text alignment (Fluent 2)**: Center icons vertically against their adjacent text (`align-items: center`) while keeping text left-aligned; keep `.ui-icon` optical offset at `0.125em`.
- **Financial numbers (Ant Design)**: Every monetary and rate column in tables uses `.numeric` (`text-align: right; font-variant-numeric: tabular-nums;`) with fixed 2-decimal precision (`shared/finance.ts`).
- **No vertical cell crushing**: Financial table columns other than primary account names stay `white-space: nowrap` inside `.table-scroll` regions so numbers never wrap mid-digit.

### 5.2 Visual Hierarchy

- **Reading-order priority (Apple HIG)**: Place the highest-value visual at the top-leading position — on Dashboard, the 12-month cash-flow chart leads (`2.2fr`) with annual KPIs beside it (`1fr`); on Ledger, the annual summary precedes the monthly workspace; on Assets, total valuation leads before itemized accounts and history.
- **Hierarchy through scale and space, not nested borders**: Use typography steps (`28px/32px` KPI -> `18px` section -> `16px` panel -> `14px` body -> `12px` metadata) and vertical whitespace (`48px` section -> `24px` panel -> `16px` card -> `8px` inline) instead of stacking extra divider boxes.
- **Financial semantic distinction**: Unrecorded months/balances display `—` / `未记录` (`is-missing` neutral chip) and must never look like explicit `0.00` (`is-complete` success chip) or incomplete records (`is-partial` warning chip). Prior-date valuations carry the `.old-balance` warning pill.

### 5.3 Whitespace Principles

- **Controlled density contrast (IBM Carbon)**: Data tables, metric bars, and month cards may be compact internally (`8px–16px`), while page margins (`32px` desktop) and inter-section bands (`48px` desktop, `32px` mobile) remain generous so the eye can rest.
- **Proximity encodes relationship (Ant Design + Atlassian)**: Keep tightly related elements `4px–8px` apart (label + badge, icon + label, bar pair), sibling items within a module `12px–16px` apart (cards in a column, form fields), sub-panels `24px–32px` apart, and independent domains `48px` apart.

---

## 6. Responsive Breakpoints & Adaptation Rules

FinTracker uses **four canonical breakpoints** defining five viewport tiers:

| Tier                       | Viewport Range                       | Media Query                  | Page Padding (`y / x`)                | Section Gap | Navigation                                      | Multi-Column Reflow                                                                                                        |
| -------------------------- | ------------------------------------ | ---------------------------- | ------------------------------------- | ----------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Mobile (`xs`)**          | `320px–600px`                        | `@media (max-width: 600px)`  | `24px / 16px` (landing `32px / 24px`) | `32px`      | Top 4-col bar (`56px` items); capsule in header | Single-column landing/forms/accounts; 2×2 metric grids; scroll hints visible                                               |
| **Tablet (`sm`)**          | `601px–850px`                        | `@media (max-width: 850px)`  | `24px / 24px` (landing `40px / 32px`) | `48px`      | Top 4-col bar (`56px` items); capsule in header | Single-column landing hero; single-column workspace; table scroll hint visible                                             |
| **Compact Desktop (`md`)** | `851px–1150px`                       | `@media (max-width: 1150px)` | `32px / 24px` (landing `40px / 32px`) | `48px`      | Left collapsible sidebar (`232px` / `88px`)     | Stacked overview hero; 4-col horizontal annual metrics; static 2-col account actions above main; board scroll hint visible |
| **Desktop (`lg`)**         | `1151px–1499px` (`1440px` canonical) | Default (no query)           | `32px / 32px` (landing `48px / 48px`) | `48px`      | Left collapsible sidebar (`232px` / `88px`)     | 2-pane overview hero (`2.2fr : 1fr`); 4-col metrics; 3-col board; sticky right account rail (`2fr : 1fr`)                  |
| **Wide Desktop (`xl`)**    | `>= 1500px` (`1600px` max cap)       | `@media (min-width: 1500px)` | `40px / 40px`                         | `48px`      | Left collapsible sidebar (`232px` / `88px`)     | Same multi-pane structure centered inside `1600px` max container                                                           |

---

## 7. Mandatory Frontend Workflow & Visual Verification

Every time a frontend page, layout, component, or stylesheet is created or modified:

1. **Read Design Rules First**: Read `DESIGN.md` and the token layers in `app/globals.css`, and follow `.github/skills/frontend-design/SKILL.md`.
2. **Enforce Token Discipline**: Run `pnpm check:tokens` to verify zero forbidden raw spacing, radii, font sizes, hardcoded colors, icon sizes, or non-canonical breakpoints.
3. **Run Static & Unit Checks**: Run `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, and `pnpm exec vitest run components\finance-app.test.tsx`.
4. **Render Real Pages & Capture Screenshots**:
   - Export `BROWSER_ARTIFACT_DIR` to a temporary directory **outside the repository** (never commit screenshots or synthetic HTML fixtures inside the repo).
   - Generate all synthetic workspace fixtures (`components\finance-app.test.tsx` with `BROWSER_ARTIFACT_DIR` set), build static output (`pnpm build && pnpm check:public`), and run `pnpm test:browser`.
5. **Visually Inspect Rendered Screenshots**:
   - Open and inspect rendered desktop (`1440px`) and mobile (`390px`) screenshots in both **light** and **dark** modes across Landing, Dashboard, Ledger Board, Assets, and Accounts using the checklist in `.github/skills/frontend-design/references/visual-review-checklist.md`.
   - Verify alignment/key lines, whitespace rhythm, visual hierarchy, WCAG AA contrast, touch targets, and mobile/tablet reflow.
6. **Auto-Fix Loop**: If any visual or layout issue is detected, fix it immediately in code, rebuild, re-run `pnpm check:tokens` and `pnpm test:browser`, and re-inspect the updated screenshots until all checks pass cleanly.

# Changelog

All notable changes to `@deepak17112000/ui` are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/), and the project
adheres to [Semantic Versioning](https://semver.org/).

> **Angular compatibility (by design):** this library targets **Angular 19** — `peerDependencies` pin
> `@angular/{cdk,common,core,forms} ^19.0.0`, and every published `1.x`–`3.x` release supports Angular
> 19 so the whole Infozech stack stays on one Angular major, **in sync**. Widening support to Angular
> 20/21 is a deliberate future task (done once the stack moves majors together), **not** per-project.
> `npm audit` on a consuming app reports mostly **dev-only build-tooling** findings that do **not** come
> from this package (it ships only `tslib`) — see `consumer-template/SECURITY-AUDIT.md` for the safe
> Angular-19 playbook. **Do not run `npm audit fix --force`** (it forces Angular 21).

## [3.4.0] — 2026-08-05

### Added
- **`iz-drawer`** — rebuilt to match its Figma component ("Drawer / Side Panel", node 9009:16933,
  COMPONENT_SET **"Site Panels Types"**). A prior audit found the built drawer collapsed Figma's three
  panel **width types** into one generic drawer. New `size` input restores them — `sm` = 30 % / `md` =
  50 % / `lg` = 88 % of the viewport width. Also added the Figma header/footer anatomy: optional
  `subtitle`, an optional back button (`backLabel` → emits `back`), a projected `[izDrawerActions]`
  action group in the header, and an optional sub-navigation row (`hasSubnav` + `[izDrawerSubnav]`,
  e.g. an `iz-tabs-strip`). The panel body now uses the Figma grey surface; header and footer are
  white with dividers. `open` / `title` / `closed` / `hasFooter` / `[izDrawerFooter]` are unchanged.

### Changed
- **`iz-drawer`** — the panel width now follows `size` (default `sm` = 30vw) instead of a fixed
  `400px`. Pass an explicit `[width]` to override, or choose a `[size]`. `placement` still accepts
  `top` / `bottom` as a **non-Figma** convenience (Figma defines side panels only).

## [3.3.2] — 2026-08-04

### Fixed
- **`iz-icon`** — the two-tone domain nav icons (`dashboard`, `sites`, `properties`, `tickets`,
  `reports`) rendered **bold/dark** vs Figma. Their *filled* sub-paths carried only
  `fill:var(--iz-brand-*)` and so inherited the wrapper's `stroke="currentColor"`, drawing an extra
  outline around every fill. Added `stroke:none` to those fills so they render as pure fills — thin,
  clean two-tone matching the Figma "Side Navigation Bar" node (9009:16887). Purely a rendering fix;
  no API, token, or icon-name change, so `^3.x` consumers pick it up automatically.

## [3.3.1] — 2026-08-03

**Exact Figma nav icons.** Replaced the nine domain nav icons (`dashboard`, `requests`, `sites`,
`landlords`, `properties`, `tickets`, `reports`, `config`, `billing`) with the **actual vectors
exported from the Figma "Side Navigation Bar" component** (node 9009:16887, the 32×32 "Site Navigation
Icons" instances) — the 3.3.0 versions were hand-traced approximations. Geometry is Figma's own;
colours map to `--iz-brand-primary` (navy) + `--iz-brand-secondary` (green). No API change; icon names
unchanged, so `^3.x` consumers pick it up automatically.

## [3.3.0] — 2026-08-03

**Sidebar Figma-fidelity + domain nav icons.** Rebuilt `iz-sidebar` to match its Figma component
("Side Navigation Bar", node 9009:16887) — an **80px vertical rail with icon-over-label items** and a
brand accent bar on the active item's right edge — and shipped the two-tone domain icons that nav uses.
Verified by side-by-side screenshot vs the Figma node. Public inputs/outputs are unchanged and the new
icon names are additive, so this is a minor bump; `^3.x` consumers pick it up automatically.

> **Correction:** 3.2.0 moved the sidebar to a 240px icon-beside-label list on the belief that was the
> Figma design. Re-pulling the actual node (9009:16887) showed the real design is the **80px stacked
> rail** restored here.

### Added
- **`iz-icon`** — 9 two-tone domain nav icons (navy/slate primary via `currentColor`, green accent via
  `--iz-brand-secondary`): `dashboard`, `requests`, `sites`, `landlords`, `properties`, `tickets`,
  `reports`, `config`, `billing`. Additive to `IzIconName` (existing names unchanged).
- **`iz-sidebar`** — the `collapsed` model is now rendered as a **56px icon-only rail**
  (`collapsedWidth`, default `56px`), toggled via `[(collapsed)]`.

### Changed (visual — no API change)
- **`iz-sidebar`** — items now stack an **icon over a centered 10px label** in an **80px rail**, with the
  active item drawn as a light-grey fill + a navy bar on its **right edge** (Figma). The `width` input
  default changed `240px → 80px` (and `collapsedWidth` `64px → 56px`). Apps that relied on the 240px
  list should set `[width]="'240px'"` (or restyle) — see MIGRATION.

## [3.2.0] — 2026-07-25

**Table & Card Figma-fidelity pass.** Reconciled the Basic Table and Card components 1:1 with their
Figma nodes (9009:16917, 9009:16900), verified by side-by-side screenshot. Backward-compatible
(all new inputs are optional; existing usage keeps working) — hence a minor bump, so `^3.x`
consumers pick it up automatically.

### Added
- **`iz-table`** — richer data-table capabilities matching the Figma "Basic Table":
  - `selectable` input → leading checkbox column with header "select all"; `selectionChange` output.
  - per-column `cellType` (`status` / `severity` / `status-icon` / `tag` / `avatar` / `checkbox` /
    `actions` / `text` / `number` / `date` / `badge`) reusing `iz-table-cell` — colored status pills,
    filled status circles, avatars, tags, and a built-in eye/kebab **Actions** cluster (`rowAction`
    output) instead of plain text.
  - per-column `badgeVariant` (fixed variant or a `(row) => variant` function) for status cells.
  - per-column `frozen: 'right'` → pins a column (e.g. Actions) to the right edge while the rest
    scroll horizontally.
- **`iz-table-cell`** — new `status-icon` cell type (a **filled** red/green/amber circle with a white
  ✓ / ! mark, per Figma's per-cell step indicators).
- **`iz-paginated-table`** — rebuilt to **compose** `iz-table` + `iz-pagination`, so it inherits every
  new `iz-table` capability and gains the exact Figma pagination footer (page-size selector,
  "of N Results", numbered pages with ellipsis). New `selectable`, `page`/`pageSize` two-way models,
  `sortChange`/`rowClick`/`selectionChange` outputs.

### Fixed
- **`iz-card`** — the `[izCardHeader]` slot was silently dropped when a card had **no `title`** (a
  duplicate `ng-content` in the title/no-title branches orphaned the projected content). The header
  slot now renders in all cases; empty headers collapse (no phantom padding). Regression test added.

### Changed (visual — no API change)
- **`iz-sidebar`** — corrected to the Figma design: an **icon-beside-label** nav list (default width
  `240px`) with a full rounded active-item highlight, replacing the previous 80px icon-over-label rail.
  Same inputs; the `width` input default changed `80px → 240px`. Consuming apps that relied on the
  narrow rail should set `[width]="'80px'"` (or restyle) — see MIGRATION.

## [2.0.0] — 2026-06-28

**Figma-fidelity overhaul (milestone).** Re-implemented the most-used components to match
the Infozech Figma design system 1:1 (verified via the Figma MCP). Visual + some API changes —
**breaking**, hence the major bump. Build clean, 728 unit tests passing.

### Added
- **`iz-icon`** — bundled inline-SVG icon set (Font-Awesome-Light style, `currentColor`, no
  external font/license), 31 icons, extensible. Exported from the public API.
- **Tokens:** the 6 missing Figma palettes — `--iz-color-{bluegray,blue,indigo,pink,rose,orange}-*`
  — and the corrected **true** purple (`--iz-color-purple-*` = `#7A5AF8…`; the old values moved to
  `bluegray`). `IZ_COLOR_{BLUEGRAY,BLUE,INDIGO,PINK,ROSE,ORANGE}` added to `tokens.ts`.
- `iz-badge` `appearance` (light/solid) + full 12-variant palette; `iz-tag` leading icon + full
  palette; `iz-sidebar` `items` nav API (`[(activeId)]`, `(itemSelect)`, badges, slots);
  `iz-top-nav` `showBack`/`showApps`/`showNotifications`/`notificationCount` (+ `back`/`appsClick`/
  `notificationsClick`).

### Changed (breaking)
- **Token fixes:** `--iz-color-error-700` `#B32318`→`#B42318`, `warning-900` `#792E0D`→`#7A2E0E`,
  `success-700` `#027948`→`#027A48`; `--iz-color-purple-*` repointed to true purple.
- **`iz-stat-card`** redesigned: `heading`/`subheading`/`icon`(IzIconName)/`tint`/`rows`/`type`
  /`bordered` (was `label`/`value`/`change`/emoji `icon`/`trend`).
- **`iz-top-nav`** redesigned to the Figma page bar (back/title/apps/bell/avatar); removed
  `brand`/`items` inputs and the `RouterModule` dependency.
- **`iz-button`** `iconLeading`/`iconTrailing` are now `IzIconName` (bundled icons) instead of
  Material/emoji strings.
- **`iz-pagination`** footer layout matches Figma (page-size + "of N Results" left; borderless
  page buttons, outlined active, boxed ‹ ›).
- **Icons: every component now renders via `iz-icon`** — emoji and text glyphs removed library-wide
  (button, badge, tag, alert, toast, status-banner, modal, drawer, drawer-header, notification-center,
  select, searchable-select, multi-select, search-input, accordion, table, grouped-table, sidebar,
  pagination, top-nav, steppers, page-header, code-block, upload-progress, empty-state, error-state).
  The `iz-icon` set is 32 icons (added `copy`).
- **`iz-sidebar`** rebuilt to the Figma stacked rail (80px, icon-over-label, right-edge brand accent
  on the active item); the collapse toggle is removed for now (inputs retained).
- Component styles re-keyed to exact Figma values (grey-300 input borders, primary-300 focus +
  primary-100 ring, radius-sm, 16px checkbox/radio, etc.); focus rings unified to the
  `--iz-focus-ring-*` tokens library-wide.
- **Consistency verified:** 0 hardcoded hex/rgb in component CSS, 0 non-token focus outlines,
  0 glyph icons — the entire library is token-driven and icon-consistent.

### Notes
- This milestone covers the high-traffic components (everything in a typical dashboard/table/form
  screen). Remaining lower-traffic components (calendar, menus, command-palette, carousel,
  skeletons, table variants, layout primitives, …) are being brought to the same fidelity in
  follow-up `2.x` releases and are still usable in the interim.

---

## [3.1.0] — 2026-07-21

**Self-contained styling & bundled font (no consumer workaround).** The package now *ships* its
stylesheet and the Inter font, so a consuming app needs a single `angular.json` line instead of
pasting a token block. No component API changes; additive → minor bump.

### Added
- **Shipped stylesheet: `@deepak17112000/ui/styles/styles.css`** — one entry for consumers'
  `angular.json` that bundles everything:
  - **`styles/tokens.css`** — now **actually shipped** (previously the `./styles` export pointed at a
    file `ng-package.json` never copied; fixed via `assets`).
  - **`styles/base.css`** — base typography + reset that *applies* the tokens to `<body>`
    (`font-family: var(--iz-font-family-sans)`, colors, box-sizing). Fixes apps rendering in the
    browser-default **serif** because nothing applied `--iz-font-family-sans`.
  - **`styles/fonts.css` + bundled Inter** — the Inter variable font (latin + latin-ext `.woff2`,
    weights 100–900, SIL OFL) ships **inside the package** (`styles/fonts/inter/`); no CDN, no font
    install, works offline.
- `exports` now expose `./styles` (→ `styles.css`, the umbrella) and `./styles/tokens.css` (variables
  only). **Consumer setup collapses to one line:**
  `"node_modules/@deepak17112000/ui/styles/styles.css"` in `angular.json`.

### Notes
- Consumers on `3.0.0` who pasted the token block manually can delete it and add the single
  `angular.json` line (see MIGRATION 3.0.0→3.1.0). Nothing breaks if they keep the paste.

---

## [3.0.0] — 2026-07-13

**Figma-fidelity completion (still Angular 19).** Every Figma page with a real design is now
rebuilt or verified against the node JSON (per the CLAUDE.md "Figma Read Method"); empty Figma
pages are left as-is and flagged. Breaking API/visual changes below — hence the major bump.
Build clean, 746 unit tests passing.

### Changed (breaking)
- **`iz-date-picker`** rebuilt to the Figma calendar panel (node `9009:16876`): the field is now a
  clickable trigger that opens a 256px popup — `« ‹ Month Year › »` header, weekday row, 6×7 day grid
  (selected = filled brand circle, other-month dimmed), primary **Done** footer; closes on outside-click
  / Escape. New `format` input (default `DD/MM/YYYY`); the model value is an ISO date string
  (`YYYY-MM-DD`). `time` mode keeps a native time field (glyph removed → `iz-icon name="clock"`); the
  Figma time-drum is a follow-up. Removed the Material-font glyphs (`calendar_today`/`schedule`/`error`).
  Selected day is a **rounded square** (`--iz-radius-sm`, matching Figma r=4) filled with
  `--iz-brand-primary` (`#204385`, verified via the Figma REST API on node `9048:22825`) — not a circle.

### Added
- **`iz-popconfirm`** optional `title` input (bold heading above the message) to match the Figma
  confirmation-dialog style (node `9009:16936`). `iz-tooltip` verified faithful (dark tooltip, 4
  placements) — no change.
- **`iz-card`** `tone` input (`default`/`brand`/`success`/`warning`/`error`/`neutral`) — tints the
  background + border for status / filter cards (Figma node `9009:16900`; e.g. the light-blue
  "Ongoing Request" progress card = `tone="brand"`). The 8 richer card types on that Figma page
  (Task/Kanban, IBAN account, Profile, colored filter-stat, sectioned) are **compositions** of this
  shell + existing primitives (`iz-avatar-group`/`iz-badge`/`iz-checkbox`/`iz-button`/
  `iz-progress-bar`/`iz-stat-card`), documented in the component JSDoc — not separate components.
- **`iz-progress-bar`** aligned to Figma node `9009:16940`: added the **`neutral`** (grey) variant,
  an **`inline`** layout (value sits to the right of the track, e.g. "2/3"), and a `valueText`
  override; the fill now uses the clamped value. `iz-spinner` verified faithful (circular loader) —
  no change; the Figma "Circular Loader" frame ambiguously shows a *linear* indeterminate style,
  flagged for confirmation.
- **`iz-slider`** `showTooltip` input — renders the current value in a navy pill above the thumb
  (matches Figma node `9009:16872`; track/thumb were already faithful). Default `false`.

### Changed (breaking)
- **`iz-confirm-dialog`** rebuilt to the Figma node `9009:16932`: **title + close-X** header, message,
  and a right-aligned **[Cancel] [Confirm]** footer that now **reuses `iz-button`** (Confirm = navy
  primary, per Figma). Removed the centered glyph icon (`!`/`?`) and the bespoke `.iz-btn` classes;
  the header close and cancel both emit `cancelled`. `variant` retained (reserved).

### Added
- **Tokens: brand secondary ramp** — `--iz-color-secondary-25…900` matching the Figma
  "Secondary Brand Color" styles (Secondary/Brand 25–900, `600 = #0B974C`; hex values verified from
  the Figma Colors page via REST). The values already existed as the `teal` ramp — the new tokens
  alias it under the Figma name, plus semantic `--iz-brand-secondary{,-hover,-active,-subtle,-border}`
  and `IZ_COLOR_SECONDARY` in `tokens.ts`. `teal-*` retained for back-compat.
- **`iz-table-cell`** new Figma cell types (node `9177:10191`), reusing existing primitives:
  `status` / `severity` → `iz-badge` (colour via new `badgeVariant` input), `tag` → `iz-tag`,
  `avatar` → round initials avatar + label ("Avatar with Label"). Existing types unchanged.
- **`iz-editable-table`** `mode` input — **`inline`** (new default, Figma node `9009:16922`:
  always-visible bordered text/select editors per cell; per-column `editor`/`options` on
  `IzTableColumn`) or `click` (previous click-to-edit behaviour). **Fixed a latent row-index bug**
  where the nested `@for` shadowed `$index`, so edits in any column other than the first reported
  the wrong `rowIndex` in `cellChange`.
- **`iz-scrollbar`** thumb restyled to the Figma spec (node `9177:10098`): 12px wide, fully rounded,
  `grey-200 #E4E7EC` (was 6px border-primary). `iz-sticky-header` verified (sticky wrapper; the
  Figma frame is a pinned `iz-top-nav` instance) — no change. `iz-frozen-table` verified
  (sticky-column composition of the redone table) — no change.
- **`iz-drawer-footer`** (new) — the sticky footer bar from the Figma "Drawer Header + Footer" set
  (node `9192:388`): white bar + top border holding a right-aligned button group (projected;
  `align="end"|"start"|"between"`). Exported from the public API; pairs with `iz-drawer-header`.
- **`iz-notification-center`** notifications gained optional `avatar` / `initials` (Figma shows a
  round avatar per card), and the **unread** row now uses the Figma light-blue tint (`primary-50`)
  instead of a faint brand mix.
- **`iz-step-progress`** `status` input (`default`/`ontrack`/`error`/`inactive`) — colours the filled
  segments (Figma node `9009:16941`: grey unfilled `#E4E7EC`, green on-track, red error); segment
  height bumped to 8px to match. Existing `currentStep`/`totalSteps`/`stepLabel` unchanged.

### Changed (breaking, cont.)
- **`iz-status-banner`** rebuilt to the Figma node `9009:16937`: **light-tinted** banner (was solid
  dark) with a status icon, a **bold colored `title`**, a message, and an optional primary **CTA**
  button (`actionLabel` + `action`, reuses `iz-button`) on the right. New `title`/`actionLabel`
  inputs + `action` output; dismiss retained.
- **`iz-toast`** variant styling switched to the Figma **tinted** look (node `9009:16930`): light
  status-colored background + colored title (was a white card with a left-accent border). Structure
  (icon + title + message + close) unchanged.
- **`iz-tabs-strip`** restyled to the Figma node `9065:3053`: horizontal tabs are now the
  **underline** style (active = navy underline over a full-width bottom border) instead of the
  segmented pill, and a new **`orientation="vertical"`** renders side tabs (left accent bar + subtle
  fill + right-aligned count badge). API unchanged apart from the added `orientation` input;
  consumers relying on the pill look will see the underline style.
- **`iz-filters`** rebuilt to the Figma component's **two types** (node `9180:14574`), via a new
  `type: 'drawer' | 'bar'` input (default `drawer`):
  - **`drawer`** — the 576px full-height **side panel**: titled header ("Saved Filters" + close),
    collapsible **Primary Filters** / **Additional Filters** sections, footer with **Save Filter** ·
    **Clear All** · **Apply Filter**. Fields now **reuse** `iz-text-input` / `iz-select` /
    `iz-date-picker` and the footer reuses `iz-button` (per the Figma nested-instance mapping) — no
    more hand-rolled native inputs. White header/footer over a grey (`--iz-bg-secondary`) body.
  - **`bar`** — the horizontal **Filter Bar**: a Filter trigger (`iz-button`), removable applied
    chips (`iz-tag`), a view-toggle group (`iz-button-group`) and a Sync toggle (`iz-toggle`).
    Inputs `chips`/`filterLabel`/`views`/`viewValue`(2-way)/`showSync`/`sync`(2-way); outputs
    `chipRemove`/`filterClick`.
  - New shared inputs `title`/`width`/`showSavedFilters`/`showClose` and `IzFilter.placeholder`/
    `section`; drawer outputs `save`/`clearAll`/`apply`/`savedFiltersClick`/`closed`. **Removed**
    `showReset`/`reset`. New exported types `IzFilterChip`, `IzFilterView`, `IzFiltersType`.

### Added
- **`iz-form-layout`** brought up to the Figma form-section template (node `9009:16884`, "Form Layout
  with or without Accordion"): new `collapsible` + `collapsed` (2-way) **accordion** header, `meta`
  (assignee text beside the title), and a **responsive grid** (grid variant collapses to 1 column
  under 768px). Existing `title`/`subtitle`/`variant`/`columns`/`compact`/`hasActions` unchanged.
- **`iz-form-field`** (new) — the per-field wrapper Figma nests inside the section: label + required
  `*` + hint/error + `fullWidth` (spans all grid columns, e.g. a bottom Text Area). Exported from the
  public API.
- **`iz-header-strip`** brought up to the Figma page-header (node `9065:2494`): new `icon` (leading
  brand tile), `meta` (key→value chips, optionally rendered as status `iz-badge`s), `tabs` +
  `activeTab` (reuses `iz-tabs`), and an `[izTitleMeta]` slot for inline status next to the title.
  **Additive** — existing `title`/`subtitle`/`sticky` inputs and `[izBreadcrumb]`/`[izActions]` slots
  are unchanged. New exported `IzHeaderMetaItem`. (The Figma "filters" variant of this page = the
  `iz-filters` **bar** type.)

### Changed
- **`iz-breadcrumb`** default separator is now the Figma **chevron** (`iz-icon chevron-right`)
  instead of the `/` character (node `9009:16892`). Pass `separator="/"` (or any string) to override
  with a text separator. Grey trail + bold current-page styling unchanged.

### Changed (breaking) — library-wide icon consistency (2.x follow-up wave)
- **All remaining glyph/emoji/entity icons removed → every icon now renders via `iz-icon`.** This
  closes the gap the v2.0.0 note implied but had not fully delivered. Components whose icon inputs
  are now typed `IzIconName` instead of free `string` (breaking for consumers passing Material-font
  names or emoji): `iz-dropdown-menu`, `iz-context-menu`, `iz-mega-menu`, `iz-command-palette`,
  `iz-tabs`, `iz-tabs-vertical`, `iz-tabs-strip`, `iz-button-group`, `iz-tree-view`, `iz-timeline`,
  `iz-data-display-group`. Internal glyph→`iz-icon` swaps (no API change): `iz-file-upload`
  (`cloud_upload`/`error`/`insert_drive_file`/`close`), `iz-password-input` (👁/🙈 → `eye`/`eye-off`),
  `iz-table-cell` (⇅ → `chevrons-up-down`), `iz-image` (⬜ → `image`), `iz-calendar`,
  `iz-carousel`, `iz-description-list` (inline SVGs → `iz-icon`), `iz-expandable-table` (▶),
  `iz-editable-table` (✎), `iz-paginated-table` (‹ ›).

### Added
- `iz-icon`: added `chevrons-left`, `chevrons-right`, `chevrons-up-down`, `clock`, `eye-off`,
  `file`, `image` — the bundled set is now **39 icons**.
- `iz-split-button` **alias selector** on `IzButtonGroupComponent`. Verified against
  Figma node `9038:22335` ("Switch / Split Button") via the Figma REST API: the node is a
  segmented switch (`COMPONENT_SET` "Button Group", State=Selected/Unselected ×
  Size=Medium/Small) — i.e. exactly `iz-button-group`. Rather than duplicate it, the
  component now responds to both `iz-button-group` and `iz-split-button` selectors.
  All 88 in-scope components are now covered.

---

## [1.0.0] — 2026-06-26

First production release: 87 standalone components across 9 sections, plus the full
design-token foundation (color, spacing, radius, typography, shadow, z-index, motion)
with light and dark modes.

### Added
- Complete component library (`iz-*` selectors) — Buttons, Forms, Navigation, Data
  Display, Tables, Feedback & Overlays, Loaders & Progress, Layout & Structure.
- `tokens.css` (CSS custom properties) + `tokens.ts` (typed constants incl. the
  `IZ_SEMANTIC` role-token map), kept in sync.
- Dark mode via `[data-theme="dark"]` / `.iz-dark`.
- `ng update @deepak17112000/ui` schematic scaffold.

### Changed (this release hardening pass)
- **Angular 19 signals migration:** every component moved from `@Input()`/`@Output()`
  decorators to `input()` / `output()` / `model()`. **Input/output names are
  unchanged**, so consumer templates are unaffected.
- **Tokens:** removed all hardcoded color values from component styles; remapped
  stale token names (`--iz-color-neutral-*` → `--iz-color-grey-*`,
  `--iz-error-500` → `--iz-color-error-500`, `--iz-color-text-*` → `--iz-text-*`,
  `--iz-font-weight-normal` → `--iz-font-weight-regular`, etc.); added
  `--iz-bg-overlay-loading`, `--iz-scroll-shadow`, `--iz-bg-disabled`,
  `--iz-text-placeholder`, `--iz-spacing-0-5/1-5/2-5`, `--iz-z-popover`,
  `--iz-duration-*`, `--iz-easing-default`, `--iz-border-width`,
  `--iz-disabled-opacity`.
- **Packaging:** removed the manual `exports["."]` override (ng-packagr now owns it,
  fixing the FESM path); corrected `ng-update.packageGroup` to `@deepak17112000/ui`.

### Fixed
- Accessibility: `iz-button` now exposes `aria-busy` during `loading` and relies on a
  token-based `:focus-visible` ring instead of suppressing the outline.
- `iz-pagination` `pageChange` / `pageSizeChange` now emit the **new** value (via
  `model()`), correcting a prior emit of the stale value.

### Breaking Changes
- None for consumers. (The signals migration is internal; selectors, input names, and
  output names are preserved.)

---

## Semantic versioning policy for this library

Use these rules to pick the release script (`npm run release:patch|minor|major`):

### MAJOR (breaking) — `release:major`
- Renaming or removing a component **selector** (e.g. `iz-button`).
- Removing or renaming a public **`input()` / `output()` / `model()`**.
- Renaming or removing a **design token** that components/consumers reference.
- Changing the `styles` public entry (`@deepak17112000/ui/styles`) contract.
- Raising the Angular peer-dependency major (tracked as `v1.x`→Angular 19,
  `v2.x`→Angular 20, `v3.x`→Angular 21).

### MINOR (backward-compatible addition) — `release:minor`
- A new component.
- A new `input()` with a default value, or a new `output()`.
- A new design token.

### PATCH (no API change) — `release:patch`
- Style bug fix using existing tokens.
- Accessibility fix.
- Performance / internal refactor with no public-surface change.

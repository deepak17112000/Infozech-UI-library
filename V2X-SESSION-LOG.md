# v2.x overnight build-out — session log

**Status:** build clean · **723 unit tests pass** · 0 hardcoded colors in component CSS ·
**0 glyph/emoji/HTML-entity icons anywhere** · not published (user action).

## What this session changed

### 1. `iz-date-picker` — rebuilt to the Figma calendar panel (node 9009:16876)
Field is now a clickable trigger opening a 256px popup: `« ‹ Month Year › »` header, S–S weekday
row, 6×7 day grid (selected = filled brand circle, other-month dimmed, today emphasized,
min/max-disabled), primary **Done** footer; closes on outside-click / Escape. New `format` input
(`DD/MM/YYYY` default); model value is ISO `YYYY-MM-DD`. `time` mode keeps a native time field
(Figma time-drum deferred). Spec rewritten (25 tests).

### 2. Library-wide icon unification (the systemic “generic look” fix)
The real inconsistency was mixed icon systems. **Every icon now renders through `iz-icon`.**

- **Icon registry:** 32 → **39 icons** (added `chevrons-left`, `chevrons-right`,
  `chevrons-up-down`, `clock`, `eye-off`, `file`, `image`).
- **Item interfaces re-typed `string` → `IzIconName`** (breaking for consumers passing Material/emoji):
  `iz-dropdown-menu`, `iz-context-menu`, `iz-mega-menu`, `iz-command-palette`, `iz-tabs`,
  `iz-tabs-vertical`, `iz-tabs-strip`, `iz-button-group`, `iz-tree-view`, `iz-timeline`,
  `iz-data-display-group`.
- **Internal glyph → `iz-icon` swaps (no API change):**
  - `iz-file-upload`: `cloud_upload`/`error`/`insert_drive_file`/`close` (Material font).
  - `iz-password-input`: 👁 / 🙈 emoji → `eye` / `eye-off`.
  - `iz-table-cell`: `⇅` → `chevrons-up-down`.
  - `iz-image`: `⬜` → `image`.
  - `iz-calendar`, `iz-carousel`, `iz-tree-view`, `iz-description-list`: inline `<svg>` → `iz-icon`.
  - `iz-expandable-table`: `&#9658;` (▶) → `chevron-right` (rotates on open).
  - `iz-editable-table`: `&#9998;` (✎) → `edit`.
  - `iz-paginated-table`: `&lsaquo;`/`&rsaquo;` → `chevron-left`/`chevron-right`.
- Specs updated where they asserted the old glyph text; all `.stories.ts` emoji icon args
  replaced with valid `IzIconName` values (Storybook stays type-safe).

### 3. Docs
`CHANGELOG.md [Unreleased]` and `CONSUMER-CLAUDE.md` updated (39-icon list, typed-interface note).

## Round 2 (Figma-verified, after the color correction)
- **Brand color corrected:** confirmed via REST on node `9048:22825` that the brand primary is the
  dark navy **`#204385`** and the date-picker selected day is a **rounded square (r=4)**, not a
  circle. Reverted an incorrect bright-blue palette change; fixed the day shape to `--iz-radius-sm`.
- **`iz-slider`** (node `9009:16872`): added the Figma value **tooltip pill** above the thumb
  (`showTooltip`); track/thumb were already faithful. +1 spec.
- **`iz-breadcrumb`** (node `9009:16892`): default separator → Figma **chevron** (was `/`);
  text override retained via `separator="…"`.
- **`iz-divider`** (node `9009:16950`): verified already faithful (centered label on a rule) — no change.
- **Empty Figma pages found** (no design to match, left as-is, token-clean): OTP Input
  (`9009:16882`), Video Player (`9009:16916`), Page Layout (`9009:16948`).
- **`iz-filters`** (node `9180:14574`): **rebuilt to the Figma component's TWO types** via
  `type: 'drawer' | 'bar'`. JSON read (per the new CLAUDE.md rule) showed the page = a **Filter Side
  Panel 576×1024** + a **Filter Bar 1344×48**, and the nested instances mapped to existing
  components — so the rebuild **reuses** them: drawer fields → `iz-text-input`/`iz-select`/
  `iz-date-picker`, footer → `iz-button`; bar → `iz-button` (Filter) + `iz-tag` chips +
  `iz-button-group` (views) + `iz-toggle` (sync). White header/footer over grey body; 576px width.
  New API (removed `showReset`/`reset`; added `type`/`width`/chips/views/sync + `IzFilterChip`/
  `IzFilterView`/`IzFiltersType`). Spec + stories rewritten (10 tests). Preview: artifact 4128cb9e.
- **`iz-header-strip`** (node `9065:2494`): rebuilt to the Figma **page header** (3 variants read
  via JSON). Additive API — added `icon` (brand tile), `meta` (key→value chips, optional status
  `iz-badge`), `tabs`+`activeTab` (reuses `iz-tabs`), `[izTitleMeta]` slot; kept `title`/`subtitle`/
  `sticky`/`[izActions]`. Variant 2 of the page = the `iz-filters` bar. 11 tests. Preview: artifact
  cb2ea2d6.
- **`iz-form-layout`** (node `9009:16884`): brought up to the Figma form-section template — added
  `collapsible`/`collapsed` **accordion** header, `meta` (assignee), responsive **grid** (→1 col
  <768px). **New `iz-form-field`** wrapper (label + required `*` + hint/error + `fullWidth`), the
  per-field instance Figma nests; exported from public-api. 10 tests. Preview: artifact 9c276202.
- **`iz-progress-bar`** (node `9009:16940`): added **`neutral`** variant, **`inline`** value layout
  (value right of the track, e.g. "2/3") + `valueText`; clamp fix. 7 tests.
- **`iz-spinner`** (node `9009:16939`): verified faithful circular loader — no change. ⚠ Figma
  "Circular Loader" frame ambiguously shows a *linear indeterminate* style; flagged for the user to
  confirm whether a linear loader variant is wanted.
- **`iz-tabs-strip`** (node `9065:3053`): **user chose underline.** Restyled horizontal from pill →
  **underline** (active navy underline over full-width bottom border); added **`orientation="vertical"`**
  side tabs (left accent bar + subtle fill + right count badge). 14 tests. Preview: artifact c3e79f62.
- Suite at **740 pass**. All originally-queued verified-frame components are now done.

## Frame-exists sweep (which remaining pages actually have a Figma design)
Ran a REST `depth=1` child-count check across the remaining un-verified pages:
- **EMPTY (no design — leave as-is, already token-clean/glyph-free):** Link Button, Code Block,
  Stepper (H+V), Tour, Upload Progress, Skeleton ×4, Loading Overlay, Container, Panel, Splitter,
  Dashboard Layout, Card Grid, Empty State, Error State, and 6 table variants (Expandable, Paginated,
  Virtualized, Column-Resizing, Row-Grouping, Summary). Plus earlier: OTP, Video Player, Page Layout.
- **HAS REAL FRAMES (rebuild targets):** Cards (8 variants), Tooltip (2), Toast (2), Page Header (2),
  Confirm Dialog, Notification Center, Popconfirm, System Status Banner, Step Progress, Drawer
  Header+Footer, Sticky Header, Editable Table, Frozen Table, Table Cells, Scroll Bar.

## Round 3
- **`iz-card`** (node `9009:16900`): base container already Figma-faithful; **added `tone`** input
  (default/brand/success/warning/error/neutral — tinted bg+border) for the progress/filter cards.
  Per user decision, the 8 card *types* (Task/Kanban, IBAN, Profile, filter-stat, sectioned) are
  documented as **compositions** of the shell + primitives, not separate components. 11 tests.
- **Feedback batch (nodes 9009:16937/16930/16936/16906):**
  - `iz-status-banner` — rebuilt solid-dark → **light-tinted** banner + bold colored `title` +
    primary **CTA** (`actionLabel`/`action`, reuses `iz-button`). 12 tests.
  - `iz-toast` — variant styling → Figma **tinted** bg + colored title (was white card + left accent).
  - `iz-popconfirm` — added optional `title`. `iz-tooltip` verified (dark tooltip) — no change.
  - Suite **743 pass**. Preview: artifact 75f489b1.
- **Dialog/progress batch (nodes 9009:16932/16941):**
  - `iz-confirm-dialog` — rebuilt to Figma: **title + close-X** header, message, right-aligned
    **[Cancel][Confirm]** footer reusing `iz-button` (navy confirm). Removed the glyph icon (`!`/`?`)
    + bespoke `.iz-btn` classes. Spec rewritten.
  - `iz-step-progress` — added `status` (default/ontrack/error/inactive) colouring the segmented
    fill (grey `#E4E7EC` unfilled, green on-track, red error); 8px segments.
  - **Page Header skipped** per user (says it's covered by top-nav; noted the top-nav / header-strip /
    page-header overlap — can revisit).
- **Drawer/notification batch (nodes 9192:388 / 9009:16935):**
  - `iz-drawer-header` verified faithful (back + title + actions + close). **New `iz-drawer-footer`**
    (sticky footer button group, `align`) exported — the Figma set's footer variant.
  - `iz-notification-center` — added `avatar`/`initials` per card (Figma shows a round avatar) and
    fixed **unread** tint to Figma `primary-50`. 16 batch tests.
- **Final batch — tables/scroll (nodes 9177:10191 / 9009:16922 / 9009:16923 / 9177:10098 / 9009:16954):**
  - `iz-table-cell` — new types `status`/`severity` (→ `iz-badge` via `badgeVariant`), `tag`
    (→ `iz-tag`), `avatar` (initials + label), per the Figma cell set.
  - `iz-editable-table` — new **`inline` mode (default)**: always-visible bordered text/select
    editors per cell (`IzTableColumn.editor`/`options`); `click` mode retained. **Fixed latent
    `$index`-shadowing bug** (wrong `rowIndex` emitted for non-first columns). Spec rewritten (10).
  - `iz-scrollbar` — thumb → 12px / fully-rounded / grey-200 (Figma).
  - `iz-sticky-header` verified (Figma = pinned top-nav instance); `iz-frozen-table` verified
    (sticky-column composition). **All real-frame Figma pages are now covered.**

## v3.0.0 release wrap-up
- **Tokens:** added the Figma **Secondary Brand** ramp `--iz-color-secondary-25…900`
  (`600 = #0B974C`; aliases the identical teal ramp) + `--iz-brand-secondary*` semantics +
  `IZ_COLOR_SECONDARY` in tokens.ts.
- **Version bumped 2.0.0 → 3.0.0**; CHANGELOG `[Unreleased]` → `[3.0.0] — 2026-07-13`.
- **MIGRATION.md:** new v2→v3 table (filters, date-picker ISO model, tabs-strip underline,
  status-banner/toast tint, confirm-dialog, editable-table inline default + rowIndex fix,
  breadcrumb chevron, IzIconName-typed icons); compat table corrected (1.x–3.x = Angular 19).
- **CONSUMER-CLAUDE.md:** 16 catalog rows updated (filters, header-strip, form-layout + new
  form-field, tabs-strip, table-cell, editable-table, status-banner, progress bars, card tone,
  drawer-footer, date-picker, slider, breadcrumb, popconfirm, empty-state icon typing).
- **Gallery artifact** (single link, stable URL): primary + secondary ramps + all verified
  components — artifact 7f9a3c56. Icon count corrected to 39.

## Needs a human glance (none block usage)
- Date-picker / calendar panel padding & shadow mapped to nearest `--iz-*` tokens, not
  re-measured pixel-for-pixel from Figma.
- `iz-skeleton-card` still uses inline px dimensions for placeholder bars (radius could be tokenized).
- Structural components not individually redrawn against their Figma nodes this pass
  (frozen / virtual / resizable / summary tables, layout primitives) — they are **token-clean and
  glyph-free**, but their exact Figma layout wasn’t re-verified.

## Verify
```
npx ng build @infozech/ui              # clean
npx ng test @infozech/ui --watch=false --browsers=ChromeHeadless   # 723 pass
```

## Publish (your action)
`npm run build:lib && npm run publish:lib`, tag, then `npm install @deepak17112000/ui@latest`
in the app. These icon-type changes are **breaking** → next release should be a minor/major per
`CHANGELOG.md` policy (recommend rolling into the 2.0.0 line before first publish, or 2.1.0 if
2.0.0 already shipped).

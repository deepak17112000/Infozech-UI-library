# ⚠️ HOW TO USE THIS FILE
>
> 1. **Copy this file into the ROOT of your consuming Angular 19 project** and **rename it to `CLAUDE.md`**.
> 2. Create the config files in the **Enforcement** section *exactly* as written.
> 3. Commit them. From then on, the project is **strictly bound to `@deepak17112000/ui`** —
>    builds fail if anything outside the design system is used.
>
> This file is both the **rulebook for Claude Code** (auto-loaded) and the **developer reference**.

---

# Project UI Contract — `@deepak17112000/ui` ONLY

This project builds its UI **exclusively** with the Infozech Design System library
(`@deepak17112000/ui`, Angular 19, `iz-*` components + CSS design tokens). These rules are
**mandatory** and machine-enforced (ESLint + Stylelint + a guard script). Do not work around them.

## 🔒 Hard rules (non-negotiable)

1. **Components:** Use ONLY `@deepak17112000/ui` (`iz-*`) components for UI. **Never** install or
   import another UI/component library — `@angular/material`, `@angular/cdk` *(as UI)*, `primeng`,
   `bootstrap`/`ngx-bootstrap`/`@ng-bootstrap`, `ng-zorro-antd`, `@progress/kendo-angular-*`,
   `@nebular/*`, `@taiga-ui/*`, `@clr/*`, `@fluentui/*`, `antd`, `@swimlane/*`, etc. are **banned**.
2. **No raw native UI elements** where an `iz-*` equivalent exists:
   `<button>`→`<iz-button>`, `<input>`→`<iz-text-input>`/`<iz-number-input>`/…,
   `<select>`→`<iz-select>`, `<textarea>`→`<iz-textarea>`, `<table>`→`<iz-table>`,
   `<dialog>`→`<iz-modal>`, native checkboxes/radios/toggles → `iz-checkbox`/`iz-radio-group`/`iz-toggle`.
   Plain layout/semantic tags (`<div> <span> <p> <section> <header> <main> <ul> <li> <ng-container>`)
   are allowed. (Genuine exceptions: add `<!-- iz-allow -->` on the line — use sparingly.)
3. **Styling:** Every color/border/shadow value must reference a token: `var(--iz-…)`.
   **No hardcoded `#hex`, `rgb()`, `rgba()`, `hsl()`** on color properties. Prefer spacing/radius
   tokens (`var(--iz-spacing-*)`, `var(--iz-radius-*)`) too.
4. **Theming:** Switch themes by setting `data-theme="dark"` (or class `iz-dark`) on `<html>`.
   Re-brand by **overriding tokens** in your global stylesheet — **never** override component
   internal classes (`.iz-btn…`, `.iz-select__…`, etc.).
5. **Escalation:** If no `iz-*` component fits a need, **do NOT hand-roll one**. Open an issue on
   `@deepak17112000/ui` / extend the library there. The app must not contain bespoke UI primitives.

> Claude: when generating UI, pick from the **Component Catalog** below. If nothing fits, stop and
> tell the user the component is missing from the design system rather than building a custom one.

---

## 1. Install (GitHub Packages)

> A plain `npm install git+https://github.com/deepak17112000/Infozech-UI-library.git` is **NOT
> supported** — that repo ships library *source*, not the built package. Install from the registry:

Create/update **`.npmrc`** in the project root:

```ini
@deepak17112000:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Export a GitHub token with `read:packages` scope as `GITHUB_TOKEN`, then:

```bash
npm install @deepak17112000/ui@^3.1.0       # 3.1.0+ ships the stylesheet + Inter font
```

> ⚠️ **GitHub Packages always requires a token — even for a *public* package.** An anonymous
> `npm install` returns `401 Unauthorized`. Every consumer authenticates with **their own** GitHub
> PAT that has **`read:packages`** (read-only, safe). **Never** use or share the publisher's
> `write:packages` token.

> **v3.1.0** is the current release — self-contained styling (**ships tokens + base typography + the
> Inter font**, so setup is one `angular.json` line — see §2) on top of the complete Figma-fidelity
> program (all Figma-framed components rebuilt/verified 1:1; brand primary navy `#204385`; one bundled
> `iz-icon` system, no emoji/font glyphs). See `CHANGELOG.md` / `MIGRATION.md` (incl. the v2→v3
> breaking table: `iz-filters` API, `iz-editable-table` default `inline` mode, `iz-breadcrumb` chevron,
> tinted `iz-status-banner`/`iz-toast`). Use bundled `iz-icon` names — never emoji or Material strings.

**Peer dependencies** (must already be in your app — Angular 19):

| Peer dependency | Range |
|-----------------|-------|
| `@angular/core` | `^19.0.0` |
| `@angular/common` | `^19.0.0` |
| `@angular/forms` | `^19.0.0` |
| `@angular/cdk` | `^19.0.0` |

Repo (issues / new-component requests): `https://github.com/deepak17112000/Infozech-UI-library`.

---

## 2. Register styles & theming  ← **required (one line)**

The package **ships its stylesheet + the Inter font** (v3.1.0+). Add **one line** to `angular.json`
→ `projects.<app>.architect.build.options.styles`:

```jsonc
"styles": [
  "node_modules/@deepak17112000/ui/styles/styles.css",
  "src/styles.scss"
]
```

That single file bundles **all `--iz-*` design tokens** (light + dark), **base typography** (applies
the tokens to `<body>` — without this, text renders in the browser-default serif), and the **Inter
font** (variable, bundled inside the package — no CDN, no font install). Nothing to paste.

- Want **variables only** (no font/base reset)? Use `…/@deepak17112000/ui/styles/tokens.css` instead
  and set your own `body { font-family: var(--iz-font-family-sans); }`.
- **Dark mode:** `<html data-theme="dark">` (or `class="iz-dark"`).
- **Re-brand:** override tokens in your global stylesheet — never component classes.

> Older `3.0.0`? The stylesheet wasn't shipped then — upgrade with `npm i @deepak17112000/ui@^3.1.0`
> and delete any manually-pasted token block. (See `MIGRATION.md` 3.0.0→3.1.0.)

---

### Icons — no setup needed (v2.0.0+, complete in v3)

Icons are **bundled inline SVGs** via the `iz-icon` component — **no icon font, CDN, or
license required.** Pass a bundled name (`IzIconName`, see §4 Foundations) and icons inherit
the current text `color` and the `size` you set:

```html
<iz-icon name="search" [size]="16" />
<iz-button iconLeading="plus" label="Add" />   <!-- icon inputs take IzIconName -->
```

Do **not** use Material Icons / Font Awesome ligature strings or emoji — only bundled
`IzIconName` values. Need an icon that isn't in the set? Request it added to the library
(Rule 5), don't pull in an icon font.

---

### Static assets — Angular 19 uses `public/`, not `src/assets/`

Angular 19 changed the default static assets directory from `src/assets/` to `public/`.
Files placed in `public/` are served at the root URL path.

```
public/logo.svg  →  served as  /logo.svg
public/favicon.ico  →  /favicon.ico
```

Do **not** reference `/assets/logo.svg` — the `src/assets/` directory is not configured by
default in Angular 19. Place images and logos in `public/` and reference them as `/logo.svg`.

---

**Dark mode** — toggle on `<html>`:

```html
<html data-theme="dark"> … </html>   <!-- or class="iz-dark" -->
```

```ts
// programmatic toggle
document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
```

**Re-brand** by overriding tokens in your global stylesheet (never component classes):

```css
:root {
  --iz-brand-primary: #1a73e8;
  --iz-font-family-sans: 'Your Font', sans-serif;
}
```

---

## 3. Usage

Components are standalone — import each one you use; they are tree-shakeable.

```ts
import { Component, signal } from '@angular/core';
import { IzButtonComponent, IzTextInputComponent, IzSelectComponent } from '@deepak17112000/ui';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [IzButtonComponent, IzTextInputComponent, IzSelectComponent],
  template: `
    <iz-text-input label="Email" placeholder="you@infozech.com" formControlName="email" />
    <iz-select [options]="options" [(value)]="choice" />
    <iz-button type="primary" label="Save" [loading]="saving()" (clicked)="save()" />
  `,
})
export class ExampleComponent {
  saving = signal(false);
  choice = '';
  options = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }];
  save() {}
}
```

- **Inputs** are Angular signal inputs — set them with bindings (`[type]="…"`); read in TS as `x()`.
- **Two-way** (`model()`) inputs support `[(value)]="…"` *or* `[value] (valueChange)`.
- **Form controls** (`iz-text-input`, `iz-select`, `iz-checkbox`, `iz-toggle`, `iz-radio-group`,
  `iz-date-picker`, `iz-otp-input`, etc.) implement `ControlValueAccessor` → use with
  `formControlName` / `[(ngModel)]`.

---

## 4. Component Catalog (the allowlist)

Use **only** these. `(2-way)` marks `model()` inputs usable with `[(prop)]`.

### Foundations
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzIconComponent` | `iz-icon` | `name: IzIconName` (required), `size`(px, def 20), `strokeWidth`(def 1.5), `ariaLabel` |

> `IzIconName` (39) ∈ plus · minus · close · check · search · bell · chevron-{down,up,left,right} ·
> chevrons-{left,right,up-down} · arrow-{left,right} · ellipsis-{v,h} · eye · eye-off · image ·
> edit · trash · filter · settings · calendar · clock · upload · download · external-link · grid ·
> user · user-plus · file · info · check-circle · alert-circle · alert-triangle · x-circle · copy.
> Use these everywhere an icon is needed.

> ### One icon system (v2.0.0+ / fully enforced from 3.0.0)
>
> **Every icon input across the library takes an `IzIconName`** (bundled inline SVG) and every icon
> the components render internally goes through `iz-icon` — there are **no emoji, Material-font, or
> HTML-entity glyphs anywhere in the library** (verified). Icon-bearing item interfaces are typed
> `IzIconName`, not `string`: `IzDropdownMenuItem`, `IzContextMenuItem`, `IzMegaMenuItem`, `IzCommand`
> (command-palette), `IzTab`/`IzVerticalTab`/`TabItem` (tabs, tabs-vertical, tabs-strip),
> `IzButtonGroupOption`, `TreeNode`, `TimelineItem`, `IzDataItem`. Pass e.g. `icon: 'settings'`,
> `iconLeading="plus"`. Unknown names render nothing — request additions to the set rather than
> substituting a font or emoji.

### Buttons & Actions
| Class | Selector | Key inputs | Outputs / types |
|-------|----------|-----------|-----------------|
| `IzButtonComponent` | `iz-button` | `type` (primary/secondary/tertiary/tonal), `size` (xx-small…large), `label`, `iconLeading: IzIconName`, `iconTrailing: IzIconName`, `iconPosition`, `disabled`, `loading`, `nativeType` | `(clicked)=MouseEvent` · `IzButtonType,IzButtonSize,IzIconPosition` |
| `IzButtonGroupComponent` | `iz-button-group, iz-split-button` | `options: IzButtonGroupOption[]`, `value`(2-way), `size`(small/medium), `ariaLabel` | `IzButtonGroupOption` |
| `IzLinkButtonComponent` | `iz-link-button` | `href`, `target`, `iconLeading`, `iconTrailing`, `disabled` | — |

### Forms & Inputs
| Class | Selector | Key inputs | Outputs / types |
|-------|----------|-----------|-----------------|
| `IzTextInputComponent` | `iz-text-input` | `label`,`placeholder`,`hint`,`errorMessage`,`type`,`size`(sm/md/lg),`state`,`prefixIcon`,`suffixIcon`,`required`,`disabled`(2-way),`readonly` | CVA · `IzInputSize,IzInputState` |
| `IzTextareaComponent` | `iz-textarea` | `label`,`placeholder`,`hint`,`errorMessage`,`rows`,`maxLength`,`required`,`disabled`(2-way),`readonly` | CVA |
| `IzNumberInputComponent` | `iz-number-input` | `label`,`hint`,`errorMessage`,`min`,`max`,`stepSize`,`required`,`disabled`(2-way) | CVA |
| `IzPasswordInputComponent` | `iz-password-input` | `label`,`placeholder`,`hint`,`errorMessage`,`required`,`disabled`(2-way),`showStrength` | CVA |
| `IzSearchInputComponent` | `iz-search-input` | `placeholder`,`ariaLabel`,`disabled`(2-way) | CVA |
| `IzSelectComponent` | `iz-select` | `label`,`placeholder`,`hint`,`errorMessage`,`options: IzSelectOption[]`,`state`,`required`,`disabled`(2-way) | CVA · `IzSelectOption` |
| `IzSearchableSelectComponent` | `iz-searchable-select` | `label`,`placeholder`,`errorMessage`,`options`,`disabled`(2-way) | CVA |
| `IzMultiSelectComponent` | `iz-multi-select` | `label`,`placeholder`,`errorMessage`,`options`,`disabled`(2-way) | CVA |
| `IzCheckboxComponent` | `iz-checkbox` | `label`,`checked`(2-way),`indeterminate`(2-way),`disabled`(2-way) | CVA |
| `IzRadioGroupComponent` | `iz-radio-group` | `options: RadioOption[]`,`value`(2-way),`name`,`disabled`(2-way) | CVA · `RadioOption` |
| `IzToggleComponent` | `iz-toggle` | `label`,`checked`(2-way),`disabled`(2-way) | CVA |
| `IzSliderComponent` | `iz-slider` | `label`,`min`,`max`,`step`,`disabled`(2-way),`showValue`,`showMinMax`,`showTooltip` (value pill above thumb) | CVA |
| `IzDatePickerComponent` | `iz-date-picker` | `label`,`placeholder`,`min`,`max`,`mode`(date/datetime/time),`format`(default DD/MM/YYYY),`hint`,`errorMessage`,`disabled`(2-way) — opens a calendar panel; model = ISO `YYYY-MM-DD` | CVA |
| `IzFileUploadComponent` | `iz-file-upload` | `accept`,`multiple`,`maxSizeMb`,`label`,`hint`,`disabled` | — |
| `IzOtpInputComponent` | `iz-otp-input` | `length`,`disabled`(2-way) | `(completed)=string`,`(valueChange)=string` · CVA |
| `IzFormLayoutComponent` | `iz-form-layout` | `title`,`subtitle`,`meta`,`variant`(vertical/horizontal/grid),`columns`,`compact`,`hasActions`,`collapsible`,`collapsed`(2-way) | slot `[izFormActions]` |
| `IzFormFieldComponent` | `iz-form-field` | `label`,`for`,`required`,`hint`,`error`,`fullWidth` (spans grid) — wrap each control | content-projected |

### Navigation
| Class | Selector | Key inputs | Outputs |
|-------|----------|-----------|---------|
| `IzTopNavComponent` | `iz-top-nav` | `title`,`showBack`,`backLabel`,`showApps`,`showNotifications`,`notificationCount`,`user: TopNavUser`,`elevated` | `(back)`,`(appsClick)`,`(notificationsClick)` · `TopNavUser` |
| `IzTabsStripComponent` | `iz-tabs-strip` | `tabs: TabItem[]`,`value`,`orientation`(horizontal underline / vertical side-tabs),`fullWidth`,`ariaLabel` | `(valueChange)=string` · `TabItem` |
| `IzHeaderStripComponent` | `iz-header-strip` | `title`,`subtitle`,`icon: IzIconName` (brand tile),`meta: IzHeaderMetaItem[]` (key→value chips, optional `badge`),`tabs: IzTab[]`,`activeTab`(2-way),`sticky` | slots `[izBreadcrumb]`/`[izTitleMeta]`/`[izActions]` · `IzHeaderMetaItem` |
| `IzSidebarComponent` | `iz-sidebar` | `items: IzSidebarItem[]`,`activeId`(2-way),`collapsed`(2-way),`width`,`collapsedWidth` | `(itemSelect)` · `IzSidebarItem` · slots `[sidebarLogo]`/`[sidebarFooter]` |
| `IzMegaMenuComponent` | `iz-mega-menu` | `sections`,`openOnHover`,`ariaLabel` | `(itemSelected)`,`(openChange)` |
| `IzDropdownMenuComponent` | `iz-dropdown-menu` | `open`(2-way),`ariaLabel` | — |
| `IzContextMenuComponent` | `iz-context-menu` | `items`,`ariaLabel` | — |
| `IzCommandPaletteComponent` | `iz-command-palette` | `commands`,`open`(2-way),`placeholder`,`emptyText`,`ariaLabel`,`searchLabel`,`resultsLabel` | `(closed)` |
| `IzBreadcrumbComponent` | `iz-breadcrumb` | `items`,`separator` (empty = chevron icon default; pass `'/'` for text),`maxVisible` | — |
| `IzTabsComponent` | `iz-tabs` | `tabs: IzTab[]`,`value`(2-way) | `IzTab` |
| `IzTabsVerticalComponent` | `iz-tabs-vertical` | `tabs`,`value`(2-way) | — |
| `IzStepperComponent` | `iz-stepper` | `steps`,`activeStep` | — |
| `IzStepperVerticalComponent` | `iz-stepper-vertical` | `steps`,`activeStep` | — |
| `IzPaginationComponent` | `iz-pagination` | `page`(2-way),`pageSize`(2-way),`total`,`pageSizeOptions` | `(pageChange)`,`(pageSizeChange)` |
| `IzScrollbarComponent` | `iz-scrollbar` | (wraps content) | — |

### Data Display
| Class | Selector | Key inputs | Types |
|-------|----------|-----------|-------|
| `IzCardComponent` | `iz-card` | `title`,`subtitle`,`variant`(default/outlined/elevated),`padding`(sm/md/lg),`tone`(default/brand/success/warning/error/neutral — tinted bg+border),`clickable` | `IzCardVariant,IzCardPadding,IzCardTone` |
| `IzDataDisplayGroupComponent` | `iz-data-display-group` | `columns` | — |
| `IzStatCardComponent` | `iz-stat-card` | `heading`(req),`subheading`,`icon: IzIconName`,`tint`(teal/primary/success/warning/error/info/purple),`rows: {label,value}[]`,`type`(detailed/overview),`bordered` | `IzStatCardRow` |
| `IzAvatarGroupComponent` | `iz-avatar-group` | `avatars`,`max`,`size` | — |
| `IzBadgeComponent` | `iz-badge` | `variant`(default/primary/success/warning/error/info/bluegray/blue/indigo/purple/pink/orange),`appearance`(light/solid),`size`(sm/md),`dot`,`count`,`maxCount` | `IzBadgeVariant,IzBadgeAppearance,IzBadgeSize` |
| `IzFiltersComponent` | `iz-filters` | `type`(drawer/bar),`title`,`filters: IzFilter[]` (`section:'additional'` for 2nd group),`width`,`showSavedFilters`,`showClose` — bar: `chips: IzFilterChip[]`,`filterLabel`,`views: IzFilterView[]`,`viewValue`(2-way),`showSync`,`sync`(2-way) | `(filterChange)`,`(save)`,`(clearAll)`,`(apply)`,`(savedFiltersClick)`,`(closed)`,`(chipRemove)`,`(filterClick)` · `IzFilter,IzFilterChip,IzFilterView,IzFiltersType` |
| `IzTagComponent` | `iz-tag` | `variant`(12-color),`icon: IzIconName`,`removable`,`size`(sm/md) | `(removed)` · `IzTagVariant` |
| `IzTooltipComponent` | `iz-tooltip` | `content`,`placement`,`disabled` | — |
| `IzAccordionComponent` | `iz-accordion` | `items: IzAccordionItem[]`,`allowMultiple` | `IzAccordionItem` |
| `IzTreeViewComponent` | `iz-tree-view` | `nodes`,`expandedIds`(2-way),`selectedId`(2-way) | — |
| `IzTimelineComponent` | `iz-timeline` | `items` | — |
| `IzCarouselComponent` | `iz-carousel` (+ `iz-carousel-slide`) | `autoPlay`,`interval`,`showDots`,`showArrows` | — |
| `IzCalendarComponent` | `iz-calendar` | `value`(2-way),`mode`(2-way),`events`,`min`,`max` | `(dateSelect)` · `CalendarEvent` |
| `IzDescriptionListComponent` | `iz-description-list` | `items`,`columns` | — |
| `IzCodeBlockComponent` | `iz-code-block` | `code`,`language`,`showCopy`,`showLineNumbers` | — |
| `IzImageComponent` | `iz-image` | `src`,`alt`,`lazy`,`fallback` | — |
| `IzVideoPlayerComponent` | `iz-video-player` | `src`,`poster`,`controls`,`autoplay`,`muted`,`loop` | — |

### Tables & Grids
| Class | Selector | Key inputs | Outputs / types |
|-------|----------|-----------|-----------------|
| `IzTableComponent` | `iz-table` | `columns: IzTableColumn[]`,`rows`,`loading`,`striped`,`hoverable`,`bordered`,`caption` | `(sortChange)`,`(rowClick)` · `IzTableColumn,IzSortState` |
| `IzTableCellComponent` | `iz-table-cell` | `type`(text/number/date/badge/**status**/**severity**/**tag**/**avatar**/actions/checkbox),`value`,`align`,`sortable`,`badgeVariant` (colour for status/severity) | `(sort)` · `IzTableCellType` |
| `IzExpandableTableComponent` | `iz-expandable-table` | `columns`,`rows`,`expandedKey`,`striped` | — |
| `IzEditableTableComponent` | `iz-editable-table` | `columns` (per-col `editor:'text'|'select'` + `options`),`rows`,`mode`(**inline** default = always-visible editors / click) | `(cellChange)` · `IzCellChangeEvent` |
| `IzFrozenTableComponent` | `iz-frozen-table` | `columns`,`rows`,`frozenColumns` | — |
| `IzPaginatedTableComponent` | `iz-paginated-table` | `columns`,`rows`,`pageSize`,`loading` | — |
| `IzVirtualTableComponent` | `iz-virtual-table` | `columns`,`rows`,`rowHeight`,`visibleRows` | — |
| `IzResizableTableComponent` | `iz-resizable-table` | `columns`,`rows` | — |
| `IzGroupedTableComponent` | `iz-grouped-table` | `columns`,`rows`,`groupBy`,`loading`,`groupCollapsible` | `IzGroupedTableColumn,IzGroupedTableRow,IzTableGroup` |
| `IzSummaryTableComponent` | `iz-summary-table` | `columns`,`rows`,`showSummary` | `IzSummaryColumn` |

### Feedback & Overlays
| Class | Selector | Key inputs | Outputs / types |
|-------|----------|-----------|-----------------|
| `IzAlertComponent` | `iz-alert` | `variant`(info/success/warning/error),`title`,`dismissible`,`icon` | `(dismissed)` |
| `IzToastComponent` | `iz-toast` | `toasts: IzToastItem[]`,`position` | `(toastDismissed)` · `IzToastItem` |
| `IzModalComponent` | `iz-modal` | `open`,`title`,`size`(sm/md/lg/xl),`closeOnBackdrop` | `(closed)` |
| `IzConfirmDialogComponent` | `iz-confirm-dialog` | `open`,`title`,`message`,`confirmLabel`,`cancelLabel`,`variant` | `(confirmed)`,`(cancelled)` |
| `IzNotificationCenterComponent` | `iz-notification-center` | `notifications`,`open` | `(notificationRead)`,`(allRead)`,`(closed)` |
| `IzPopconfirmComponent` | `iz-popconfirm` | `title`,`message`,`confirmLabel`,`cancelLabel`,`open`,`placement` | `(confirmed)`,`(cancelled)` |
| `IzStatusBannerComponent` | `iz-status-banner` | `variant`,`title` (bold, colored),`message`,`actionLabel` (navy CTA),`dismissible`,`icon` — light-tinted banner | `(action)`,`(dismissed)` |
| `IzTourComponent` | `iz-tour` | `steps`,`active`,`startStep` | `(completed)`,`(skipped)` |

### Loaders & Progress
| Class | Selector | Key inputs | Types |
|-------|----------|-----------|-------|
| `IzSpinnerComponent` | `iz-spinner` | `size`(xs…xl),`variant`(brand/white/grey),`label` | `IzSpinnerSize,IzSpinnerVariant` |
| `IzProgressBarComponent` | `iz-progress-bar` | `value`,`label`,`variant`(brand/success/warning/error/**neutral**),`size`,`layout`(stacked/**inline** = value right of track),`valueText`(e.g. "2/3"),`indeterminate`,`showValue` | `IzProgressVariant,IzProgressLayout` |
| `IzStepProgressComponent` | `iz-step-progress` | `currentStep`,`totalSteps`,`stepLabel`,`showLabel`,`status`(default/ontrack/error/inactive) | `IzStepProgressStatus` |
| `IzDrawerComponent` | `iz-drawer` | `open`,`title`,`width`,`height`,`closeOnBackdrop`,`hasFooter` | `(closed)` |
| `IzDrawerHeaderComponent` | `iz-drawer-header` | `title`,`subtitle`,`backLabel` | `(closed)`,`(back)` |
| `IzDrawerFooterComponent` | `iz-drawer-footer` | `align`(end/start/between) — sticky footer button group (projected) | — |
| `IzUploadProgressComponent` | `iz-upload-progress` | `files`,`value` | — |
| `IzSkeletonTextComponent` | `iz-skeleton-text` | `lineCount`,`lineHeight`,`lastLineWidth` | — |
| `IzSkeletonCardComponent` | `iz-skeleton-card` | `showMedia`,`showAvatar`,`showActions` | — |
| `IzSkeletonTableComponent` | `iz-skeleton-table` | `rows`,`columns` | — |
| `IzSkeletonAvatarComponent` | `iz-skeleton-avatar` | `size`,`shape` | — |
| `IzLoadingOverlayComponent` | `iz-loading-overlay` | `loading`,`fullscreen`,`blur`,`label` | — |

### Layout & Structure
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzPageLayoutComponent` | `iz-page-layout` | `sidebarWidth`,`gutter` |
| `IzContainerComponent` | `iz-container` | `centered` |
| `IzDividerComponent` | `iz-divider` | `label`,`dashed` |
| `IzPanelComponent` | `iz-panel` | `title`,`subtitle`,`flat`,`bordered`,`hasFooter` |
| `IzSplitterComponent` | `iz-splitter` | `initialSize`,`minSize`,`maxSize`,`disabled` |
| `IzPageHeaderComponent` | `iz-page-header` | `title`,`subtitle`,`eyebrow`,`backLabel`,`bordered`,`hasTabs` |
| `IzStickyHeaderComponent` | `iz-sticky-header` | `offsetTop`,`shadow`,`bordered` |
| `IzDashboardLayoutComponent` | `iz-dashboard-layout` | `sidebarWidth`,`sidebarCollapsed` |
| `IzCardGridComponent` | `iz-card-grid` | `columns`,`minCardWidth`,`gap` |
| `IzEmptyStateComponent` | `iz-empty-state` | `title`,`description`,`icon: IzIconName`,`actionLabel`,`compact` |
| `IzErrorStateComponent` | `iz-error-state` | `title`,`message`,`showRetry`,`showHome` |

> Exact input names/types live in the package's `.d.ts` — `import type { … } from '@deepak17112000/ui'`.

---

## 5. Design Tokens (use these for ALL styling)

Reference as CSS: `color: var(--iz-text-primary);` — or in TS via `import { IZ_SEMANTIC, izToken } from '@deepak17112000/ui';`

| Group | Tokens |
|-------|--------|
| Color palette | `--iz-color-{grey\|primary\|secondary\|teal\|error\|warning\|success\|info\|bluegray\|blue\|indigo\|purple\|pink\|orange}-{25…900}` (primary = brand navy, `600 = #204385`; **secondary = brand green**, `600 = #0B974C`, aliases the `teal` ramp; purple = true `#7A5AF8…`; bluegray = the old purple shade) |
| Spacing | `--iz-spacing-{0,0-5,1,1-5,2,2-5,3…64}` (base 2px) |
| Radius | `--iz-radius-{none,xs,sm,md,lg,xl,2xl,3xl,full}` |
| Typography | `--iz-font-family-sans\|mono`, `--iz-font-size-{xs…7xl}`, `--iz-font-weight-{regular,medium,semibold,bold}`, `--iz-line-height-*`, `--iz-letter-spacing-*` |
| Shadow | `--iz-shadow-{xs,sm,md,lg,xl,2xl,inner}` |
| Z-index | `--iz-z-{base,raised,dropdown,sticky,overlay,popover,modal,toast,tooltip}` |
| Semantic — brand | `--iz-brand-primary{,-hover,-active,-subtle,-border}` (navy) · `--iz-brand-secondary{,-hover,-active,-subtle,-border}` (green) |
| Semantic — text | `--iz-text-{primary,secondary,tertiary,disabled,inverse,on-brand,link,link-hover,placeholder}` |
| Semantic — bg | `--iz-bg-{primary,secondary,tertiary,disabled,overlay,overlay-loading,brand,brand-subtle}` |
| Semantic — border | `--iz-border-{primary,secondary,strong,brand,error}` |
| Semantic — state | `--iz-state-{error,warning,success,info}-{bg,border,text,icon}` |
| Focus ring | `--iz-focus-ring-{color,width,offset}` |
| Misc | `--iz-border-width`, `--iz-disabled-opacity`, `--iz-transition-{fast,normal,slow}` |

Dark mode auto-switches the **semantic** tokens under `[data-theme="dark"]` / `.iz-dark` — always
style with semantic tokens (`--iz-text-*`, `--iz-bg-*`, …) so dark mode works for free.

TS exports: `IZ_COLOR_*`, `IZ_SPACING`, `IZ_RADIUS`, `IZ_FONT_SIZE/WEIGHT`, `IZ_SHADOW`,
`IZ_Z_INDEX`, `IZ_TRANSITION`, `IZ_SEMANTIC`, and `izToken('--iz-brand-primary') // → "var(--iz-brand-primary)"`.

---

## 6. ENFORCEMENT — create these files exactly

These make the rules **fail the build**. Do not remove or weaken them.

### 6a. ESLint  (`eslint.config.js` — flat config, Angular 19 default)

If your project has no ESLint yet: `ng add @angular-eslint/schematics`. Then ensure
`eslint.config.js` contains these rule blocks (merge into the generated config):

```js
// eslint.config.js
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

/** Banned non-design-system UI libraries. */
const BANNED_UI = [
  '@angular/material', '@angular/material/*',
  '@angular/cdk', '@angular/cdk/*',            // CDK is a peer of the lib; do not use it directly in apps
  'primeng', 'primeng/*', '@primeng/*',
  'bootstrap', 'ngx-bootstrap', 'ngx-bootstrap/*', '@ng-bootstrap/ng-bootstrap',
  'ng-zorro-antd', 'ng-zorro-antd/*', 'antd',
  '@progress/kendo-angular-*', '@nebular/*', '@taiga-ui/*', '@clr/*', '@fluentui/*',
  '@swimlane/*', 'primeicons', 'bootstrap-icons',
];

module.exports = tseslint.config(
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          group: BANNED_UI,
          message: 'Banned: use @deepak17112000/ui components/tokens only.',
        }, {
          group: ['@deepak17112000/ui/*'],
          message: 'Import from the package root "@deepak17112000/ui" only.',
        }],
      }],
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended],
    rules: {
      // Best-effort native-element ban (uses the angular-eslint template AST; tune node name
      // per @angular-eslint version if needed). The guard script in 6c is the guaranteed gate.
      'no-restricted-syntax': ['error',
        { selector: "Element$1[name='button']",   message: 'Use <iz-button> instead of <button>.' },
        { selector: "Element$1[name='input']",    message: 'Use <iz-text-input>/<iz-number-input>/… instead of <input>.' },
        { selector: "Element$1[name='select']",   message: 'Use <iz-select> instead of <select>.' },
        { selector: "Element$1[name='textarea']", message: 'Use <iz-textarea> instead of <textarea>.' },
        { selector: "Element$1[name='table']",    message: 'Use <iz-table> instead of <table>.' },
        { selector: "Element$1[name='dialog']",   message: 'Use <iz-modal> instead of <dialog>.' },
      ],
    },
  },
);
```

### 6b. Stylelint  (`.stylelintrc.json`)

Install: `npm i -D stylelint stylelint-config-standard-scss stylelint-declaration-strict-value`

```json
{
  "extends": ["stylelint-config-standard-scss"],
  "plugins": ["stylelint-declaration-strict-value"],
  "rules": {
    "color-no-hex": true,
    "scale-unlimited/declaration-strict-value": [
      ["/color$/", "fill", "stroke", "background", "background-color", "border", "border-color", "box-shadow", "outline-color"],
      {
        "ignoreValues": ["transparent", "currentColor", "inherit", "initial", "unset", "none"],
        "message": "Use a design token, e.g. var(--iz-…), not a literal color."
      }
    ],
    "declaration-property-value-disallowed-list": {
      "/color/": ["/rgba?\\(/", "/hsla?\\(/"],
      "background": ["/rgba?\\(/", "/hsla?\\(/", "/#[0-9a-fA-F]/"],
      "/^border/": ["/rgba?\\(/", "/hsla?\\(/"]
    }
  }
}
```

### 6c. Guard script  (`scripts/check-iz-only.mjs`) — the reliable gate

```js
// scripts/check-iz-only.mjs — fails if a banned native UI element appears in a template.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = 'src';
const BANNED = /<\s*(button|input|select|textarea|table|thead|tbody|tr|td|th|dialog)\b/i;
const BANNED_ANCHOR_BTN = /<\s*a\b[^>]*class\s*=\s*["'][^"']*\bbtn\b/i;
const ALLOW = /iz-allow/; // add `<!-- iz-allow -->` on a line to whitelist a justified exception

const offenders = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) { walk(p); continue; }
    if (!['.html'].includes(extname(p))) continue;       // ESLint covers inline templates
    const lines = readFileSync(p, 'utf8').split(/\r?\n/);
    lines.forEach((line, i) => {
      if (ALLOW.test(line)) return;
      if (BANNED.test(line) || BANNED_ANCHOR_BTN.test(line)) {
        offenders.push(`${p}:${i + 1}  ${line.trim().slice(0, 100)}`);
      }
    });
  }
}
try { walk(ROOT); } catch (e) { console.error(e.message); process.exit(2); }

if (offenders.length) {
  console.error('\n✖ Banned native UI elements found — use @deepak17112000/ui (iz-*) components:\n');
  offenders.forEach((o) => console.error('  ' + o));
  console.error(`\n${offenders.length} violation(s). Replace with iz-* components, or add <!-- iz-allow --> if truly justified.\n`);
  process.exit(1);
}
console.log('✓ check-iz-only: no banned native UI elements.');
```

### 6d. Wire it into `package.json`

```jsonc
{
  "scripts": {
    "lint:iz": "node scripts/check-iz-only.mjs",
    "lint:ds": "eslint . && stylelint \"src/**/*.{css,scss}\" && npm run lint:iz",
    "prebuild": "npm run lint:ds",
    "build": "ng build"
  }
}
```

Optional **pre-commit** (`npm i -D husky && npx husky init`, then `.husky/pre-commit`):

```sh
npm run lint:ds
```

Optional **CI** (`.github/workflows/ui-contract.yml`):

```yaml
name: UI Contract
on: [push, pull_request]
jobs:
  lint-ds:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run lint:ds
```

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|------|---------|
| `<iz-button type="primary" label="Save" (clicked)="save()" />` | `<button class="btn btn-primary">Save</button>` |
| `<iz-text-input label="Name" formControlName="name" />` | `<input type="text" class="form-control">` |
| `<iz-select [options]="opts" [(value)]="v" />` | `<select><option>…</option></select>` |
| `<iz-table [columns]="cols" [rows]="rows" />` | `<table><tr><td>…</td></tr></table>` |
| `import { IzButtonComponent } from '@deepak17112000/ui';` | `import { MatButtonModule } from '@angular/material/button';` |
| `color: var(--iz-text-primary);` | `color: #101828;` / `color: rgb(16 24 40);` |
| `background: var(--iz-bg-secondary);` | `background: #f9fafb;` |
| Override `--iz-brand-primary` token to re-brand | Override `.iz-btn--primary { background: … }` |
| Need something new? Request it in `@deepak17112000/ui` | Hand-roll a custom button/table/modal in the app |

---

---

## Design tokens — shipped, not pasted (v3.1.0+)

The full `--iz-*` token set (light + dark) and the Inter font ship inside the package and load via the
single `angular.json` line in §2 (`…/@deepak17112000/ui/styles/styles.css`). **There is no token block
to copy any more.** Token *names* are listed in §5; the values live in the shipped
`styles/tokens.css`. To inspect them, open `node_modules/@deepak17112000/ui/styles/tokens.css` after
install, or the library repo's `projects/infozech/ui/src/styles/tokens.css`.

> **Prefer the lean split setup?** The repo's `consumer-template/` folder ships a small `CLAUDE.md`
> plus `.claude/rules/iz-components.md` / `iz-styling.md` — drop those into a project instead of this
> single large file (this file remains the full human reference).

# Infozech Design System — LLM Context File

> **Instructions for the LLM:** This file provides complete API context for the
> Infozech Design System Angular component library. When generating code for a
> project that uses this library, follow §3 Rules strictly and check §4 Catalogue
> before writing any custom HTML. Feed this file at the start of any conversation
> about a project that uses `@deepak17112000/ui`.

---

## §1 — Library Identity

| Property | Value |
|----------|-------|
| npm package | `@deepak17112000/ui` |
| Version | `1.0.0` |
| Angular | 19 (standalone components only) |
| Registry | GitHub Packages |
| Source repo | `github.com/deepak17112000/Infozech-UI-library` |
| Component selector prefix | `iz-` |
| Total components | 91 across 9 sections |
| Design tokens | CSS custom properties: `--iz-*` |

---

## §2 — One-Time Project Setup

Run these steps once per consuming Angular 19 project.

### 2a · Create `.npmrc` in the project root
```
@deepak17112000:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_READ_PAT
```
Get a `read:packages` PAT at: `github.com/settings/tokens/new`

### 2b · Install
```bash
npm install @deepak17112000/ui@1.0.0
npm install @angular/cdk@^19.0.0
```

### 2c · Import design tokens globally
Add to `src/styles.css` (first line, before any other styles):
```css
@import '@deepak17112000/ui/styles/tokens';
```

### 2d · No NgModule setup needed
All 91 components are standalone. Import only what you use inside each component's `imports[]`.

---

## §3 — Hard Rules (ALWAYS follow when generating code)

1. **Standalone only.** Every generated component must have `standalone: true`.
2. **Import from `@deepak17112000/ui` exclusively.** Never use Angular Material, PrimeNG, or NGZorro selectors. If an `iz-*` component exists for the UI need, use it.
3. **Angular 17+ control flow syntax.** Use `@if`, `@for`, `@switch` inside templates. Never `*ngIf`, `*ngFor`, `*ngSwitch`.
4. **Form inputs are ControlValueAccessor.** All `iz-*` input components work with `formControlName` (ReactiveFormsModule) and `[(ngModel)]` (FormsModule). Do not manage values manually with events unless specifically requested.
5. **Zero hardcoded visual values.** Never put hex colors, pixel sizes, border radii, or shadow values in generated CSS. Always use `--iz-*` CSS custom properties from §6.
6. **OnPush by default.** Add `changeDetection: ChangeDetectionStrategy.OnPush` to every generated component.
7. **Check §4 before writing HTML.** If a matching `iz-*` selector exists, use it. Fall back to native HTML only when nothing matches, and style it exclusively with `--iz-*` tokens.
8. **Typed columns for tables.** Always import `IzTableColumn` as a type and declare column arrays with it: `columns: IzTableColumn[] = [...]`.
9. **Content projection for layouts.** `iz-modal`, `iz-drawer`, `iz-card`, `iz-panel` accept child content via `<ng-content>`. Do not put content in an `[open]` binding.
10. **Overlays are boolean-controlled.** `iz-modal`, `iz-drawer`, `iz-confirm-dialog` open/close via `[open]="boolean"` + `(closed)="flag = false"`. No service injection needed.

---

## §4 — Component Catalogue

### BUTTONS & ACTIONS

| Selector | Class | Key `@Input()` | Key `@Output()` |
|----------|-------|----------------|-----------------|
| `iz-button` | `IzButtonComponent` | `label`, `type` (`primary\|secondary\|tertiary\|tonal`), `size` (`xx-small\|x-small\|small\|medium\|large`), `[disabled]`, `[loading]`, `iconLeading`, `iconTrailing`, `iconPosition` (`none\|leading\|trailing\|both\|only`), `nativeType` (`button\|submit\|reset`) | `(clicked): MouseEvent` |
| `iz-button-group` | `IzButtonGroupComponent` | `orientation` (`horizontal\|vertical`) | — |
| `iz-link-button` | `IzLinkButtonComponent` | `label`, `href`, `target`, `[disabled]`, `size` | `(clicked)` |

---

### FORMS & INPUTS

All form inputs implement `ControlValueAccessor`. Bind with `formControlName` or `[(ngModel)]`.

| Selector | Class | Key `@Input()` | Notes |
|----------|-------|----------------|-------|
| `iz-text-input` | `IzTextInputComponent` | `label`, `placeholder`, `[disabled]`, `[readonly]`, `state` (`default\|error\|success\|warning`), `errorMessage`, `hint`, `size` (`sm\|md\|lg`) | — |
| `iz-textarea` | `IzTextareaComponent` | `label`, `placeholder`, `rows`, `[disabled]`, `[readonly]`, `state`, `errorMessage`, `hint` | — |
| `iz-number-input` | `IzNumberInputComponent` | `label`, `min`, `max`, `step`, `placeholder`, `[disabled]` | — |
| `iz-password-input` | `IzPasswordInputComponent` | `label`, `placeholder`, `[disabled]`, `hint`, `errorMessage` | Toggle show/hide built in |
| `iz-search-input` | `IzSearchInputComponent` | `placeholder`, `[disabled]` | `@Output() search` |
| `iz-select` | `IzSelectComponent` | `label`, `options` (`{label,value,disabled?}[]`), `placeholder`, `[disabled]` | — |
| `iz-searchable-select` | `IzSearchableSelectComponent` | `label`, `options`, `placeholder`, `[disabled]` | Filtered dropdown |
| `iz-multi-select` | `IzMultiSelectComponent` | `label`, `options`, `placeholder`, `[disabled]` | Value is `Array<string\|number>` |
| `iz-checkbox` | `IzCheckboxComponent` | `label`, `[disabled]`, `[indeterminate]` | Value is `boolean` |
| `iz-radio-group` | `IzRadioGroupComponent` | `options` (`{label,value,disabled?}[]`), `name`, `[disabled]` | — |
| `iz-toggle` | `IzToggleComponent` | `label`, `[disabled]`, `size` | Value is `boolean` |
| `iz-slider` | `IzSliderComponent` | `min`, `max`, `step`, `label`, `[disabled]` | Value is `number` |
| `iz-date-picker` | `IzDatePickerComponent` | `label`, `placeholder`, `min`, `max`, `[disabled]`, `mode` (`date\|datetime\|time`), `hint`, `errorMessage` | Value is `Date\|null` |
| `iz-file-upload` | `IzFileUploadComponent` | `accept`, `[multiple]`, `maxSizeMb`, `label`, `hint`, `[disabled]` | `@Output() filesSelected: File[]` |
| `iz-otp-input` | `IzOtpInputComponent` | `length`, `type` (`numeric\|alphanumeric`), `[disabled]` | `@Output() completed: string` |
| `iz-form-layout` | `IzFormLayoutComponent` | `columns`, `gap` | Layout wrapper only |

---

### NAVIGATION

| Selector | Class | Key `@Input()` | Key `@Output()` |
|----------|-------|----------------|-----------------|
| `iz-top-nav` | `IzTopNavComponent` | `brand` (`{logo,name}`), `items` (`{label,route,icon?,badge?}[]`), `user` (`{name,avatar?,email}`), `[elevated]` | — |
| `iz-tabs-strip` | `IzTabsStripComponent` | `tabs` (`{label,value,icon?,badge?,disabled?}[]`), `value`, `[fullWidth]`, `ariaLabel` | `(valueChange): string` |
| `iz-header-strip` | `IzHeaderStripComponent` | `title`, `subtitle` | — |
| `iz-sidebar` | `IzSidebarComponent` | `items`, `[collapsed]` | `(collapsedChange): boolean` |
| `iz-mega-menu` | `IzMegaMenuComponent` | `sections`, `[open]` | `(openChange): boolean` |
| `iz-dropdown-menu` | `IzDropdownMenuComponent` | `items` (`{label,icon?,shortcut?,divider?,disabled?,fn}[]`), `[open]`, `ariaLabel` | `(openChange): boolean` |
| `iz-context-menu` | `IzContextMenuComponent` | `items` (`{label,icon?,disabled?,action}[]`), `ariaLabel` | `(itemSelected)` |
| `iz-command-palette` | `IzCommandPaletteComponent` | `commands` (`{id,label,group?,shortcut?,action}[]`), `[open]`, `placeholder`, `emptyText` | `(openChange)`, `(closed)` |
| `iz-breadcrumb` | `IzBreadcrumbComponent` | `items` (`{label,href?}[]`), `separator`, `maxVisible` | — |
| `iz-tabs` | `IzTabsComponent` | `tabs` (`{label,value,icon?,badge?,disabled?}[]`), `value` | `(valueChange): string` |
| `iz-tabs-vertical` | `IzTabsVerticalComponent` | `tabs`, `value` | `(valueChange): string` |
| `iz-stepper` | `IzStepperComponent` | `steps` (`{label,subtitle?,status}[]`), `activeStep` | `(stepClick): number` |
| `iz-stepper-vertical` | `IzStepperVerticalComponent` | `steps`, `activeStep` | `(stepClick): number` |
| `iz-pagination` | `IzPaginationComponent` | `total`, `page`, `pageSize`, `[disabled]` | `(pageChange): number` |
| `iz-scrollbar` | `IzScrollbarComponent` | `orientation` (`vertical\|horizontal`) | — |

---

### DATA DISPLAY

| Selector | Class | Key `@Input()` | Key `@Output()` |
|----------|-------|----------------|-----------------|
| `iz-card` | `IzCardComponent` | `title`, `subtitle`, `[elevated]`, `padding` | — |
| `iz-data-display-group` | `IzDataDisplayGroupComponent` | `items`, `columns` | — |
| `iz-stat-card` | `IzStatCardComponent` | `label`, `value`, `change`, `changeType` (`up\|down\|neutral`), `icon` | — |
| `iz-avatar-group` | `IzAvatarGroupComponent` | `avatars` (`{src?,name,size?}[]`), `max`, `size` | — |
| `iz-badge` | `IzBadgeComponent` | `label`, `variant` (`default\|primary\|success\|warning\|error\|info`), `size`, `[dot]` | — |
| `iz-filters` | `IzFiltersComponent` | `filters`, `value` | `(valueChange)` |
| `iz-tag` | `IzTagComponent` | `label`, `color`, `[closable]`, `[disabled]` | `(removed)` |
| `iz-tooltip` | `IzTooltipComponent` | `content`, `placement` (`top\|bottom\|left\|right`), `trigger` (`hover\|click`) | — |
| `iz-accordion` | `IzAccordionComponent` | `items` (`{title,content}[]`), `[multiple]`, `value` | `(valueChange)` |
| `iz-tree-view` | `IzTreeViewComponent` | `nodes`, `[selectable]`, `[expandable]` | `(nodeSelected)`, `(nodeExpanded)` |
| `iz-timeline` | `IzTimelineComponent` | `items` (`{title,description?,date?,status?}[]`), `orientation` (`vertical\|horizontal`) | — |
| `iz-carousel` | `IzCarouselComponent` | `[autoPlay]`, `interval`, `[showDots]`, `[showArrows]` | — |
| `iz-calendar` | `IzCalendarComponent` | `value`, `min`, `max`, `mode` (`month\|week\|day`) | `(dateSelect)` |
| `iz-description-list` | `IzDescriptionListComponent` | `items` (`{label,value,copyable?}[]`), `layout` (`horizontal\|vertical`) | — |
| `iz-code-block` | `IzCodeBlockComponent` | `code`, `language`, `[showCopy]`, `[showLineNumbers]`, `theme` (`light\|dark`) | — |
| `iz-image` | `IzImageComponent` | `src`, `alt`, `fit` (`cover\|contain\|fill`), `ratio`, `[lazy]` | — |
| `iz-video-player` | `IzVideoPlayerComponent` | `src`, `poster`, `[controls]`, `[autoplay]`, `[loop]`, `[muted]` | — |

---

### TABLES & GRIDS

Import `IzTableColumn` as a type for all column definitions:
```typescript
import type { IzTableColumn } from '@deepak17112000/ui';
```

| Selector | Class | Key `@Input()` | Key `@Output()` |
|----------|-------|----------------|-----------------|
| `iz-table-cell` | `IzTableCellComponent` | `align`, `[truncate]` | — |
| `iz-table` | `IzTableComponent` | `columns: IzTableColumn[]`, `rows`, `[loading]`, `[selectable]`, `[striped]` | `(rowClick)`, `(selectionChange)`, `(sort)` |
| `iz-expandable-table` | `IzExpandableTableComponent` | `columns`, `rows`, `[loading]` | `(rowExpand)` |
| `iz-editable-table` | `IzEditableTableComponent` | `columns`, `rows` | `(cellChange): IzCellChangeEvent` |
| `iz-frozen-table` | `IzFrozenTableComponent` | `columns`, `rows`, `frozenColumns`, `[loading]` | `(rowClick)` |
| `iz-paginated-table` | `IzPaginatedTableComponent` | `columns`, `rows`, `[loading]`, `pageSize`, `totalRows` | `(pageChange)`, `(rowClick)` |
| `iz-virtual-table` | `IzVirtualTableComponent` | `columns`, `rows`, `rowHeight`, `[loading]` | `(rowClick)` |
| `iz-resizable-table` | `IzResizableTableComponent` | `columns`, `rows`, `[loading]` | `(columnResize)` |
| `iz-grouped-table` | `IzGroupedTableComponent` | `columns`, `rows`, `groupBy`, `[loading]`, `[groupCollapsible]` | — |
| `iz-summary-table` | `IzSummaryTableComponent` | `columns`, `rows`, `[loading]` | `(rowClick)` |

---

### FEEDBACK & OVERLAYS

| Selector | Class | Key `@Input()` | Key `@Output()` |
|----------|-------|----------------|-----------------|
| `iz-alert` | `IzAlertComponent` | `type` (`info\|success\|warning\|error`), `message`, `title?`, `[closable]` | `(closed)` |
| `iz-toast` | `IzToastComponent` | `message`, `type`, `[visible]`, `duration`, `position` | `(dismissed)` |
| `iz-modal` | `IzModalComponent` | `[open]`, `title`, `size` (`sm\|md\|lg\|xl\|full`), `[closeOnBackdrop]` | `(closed)` |
| `iz-confirm-dialog` | `IzConfirmDialogComponent` | `[open]`, `message`, `title?`, `confirmLabel`, `cancelLabel`, `variant` (`warning\|danger\|info`) | `(confirmed)`, `(cancelled)` |
| `iz-notification-center` | `IzNotificationCenterComponent` | `notifications`, `[open]` | `(openChange)`, `(notificationRead)`, `(allRead)` |
| `iz-popconfirm` | `IzPopconfirmComponent` | `message`, `confirmLabel`, `cancelLabel`, `[open]`, `placement` | `(confirmed)`, `(cancelled)`, `(openChange)` |
| `iz-status-banner` | `IzStatusBannerComponent` | `type`, `message`, `[dismissible]` | `(dismissed)` |
| `iz-tour` | `IzTourComponent` | `steps` (`{target,title,content}[]`), `[active]`, `step` | `(completed)`, `(stepChange)` |

---

### LOADERS & PROGRESS

| Selector | Class | Key `@Input()` | Notes |
|----------|-------|----------------|-------|
| `iz-spinner` | `IzSpinnerComponent` | `size` (`xs\|sm\|md\|lg\|xl`), `variant` (`brand\|white\|grey`) | — |
| `iz-progress-bar` | `IzProgressBarComponent` | `value`, `max`, `label`, `[showPercent]`, `variant` | — |
| `iz-step-progress` | `IzStepProgressComponent` | `steps`, `current` | — |
| `iz-drawer` | `IzDrawerComponent` | `[open]`, `title`, `placement` (`left\|right\|top\|bottom`), `size`, `[closeOnBackdrop]` | `@Output() (closed)` |
| `iz-drawer-header` | `IzDrawerHeaderComponent` | `title`, `subtitle` | `@Output() (closed)` |
| `iz-upload-progress` | `IzUploadProgressComponent` | `files` (`{id,name,size,progress,status,errorMessage?}[]`) | `@Output() (fileRemoved): string` |
| `iz-skeleton-text` | `IzSkeletonTextComponent` | `lines`, `width` | — |
| `iz-skeleton-card` | `IzSkeletonCardComponent` | `[showAvatar]`, `lines` | — |
| `iz-skeleton-table` | `IzSkeletonTableComponent` | `rows`, `columns` | — |
| `iz-skeleton-avatar` | `IzSkeletonAvatarComponent` | `size` (`sm\|md\|lg`) | — |
| `iz-loading-overlay` | `IzLoadingOverlayComponent` | `[loading]`, `message` | — |

---

### LAYOUT & STRUCTURE

| Selector | Class | Key `@Input()` | Key `@Output()` |
|----------|-------|----------------|-----------------|
| `iz-page-layout` | `IzPageLayoutComponent` | `maxWidth`, `padding` | — |
| `iz-container` | `IzContainerComponent` | `maxWidth`, `[centered]` | — |
| `iz-divider` | `IzDividerComponent` | `orientation` (`horizontal\|vertical`), `label?` | — |
| `iz-panel` | `IzPanelComponent` | `title`, `[collapsible]`, `[collapsed]`, `padding` | `(collapsedChange)` |
| `iz-splitter` | `IzSplitterComponent` | `orientation` (`horizontal\|vertical`), `initialSize`, `minSize`, `maxSize`, `[disabled]` | `(sizeChange): number` |
| `iz-page-header` | `IzPageHeaderComponent` | `title`, `subtitle`, `eyebrow`, `backLabel` | `(back)` |
| `iz-sticky-header` | `IzStickyHeaderComponent` | `offset`, `zIndex` | — |
| `iz-dashboard-layout` | `IzDashboardLayoutComponent` | `[sidebarCollapsed]` | — |
| `iz-card-grid` | `IzCardGridComponent` | `columns`, `gap` | — |
| `iz-empty-state` | `IzEmptyStateComponent` | `title`, `message`, `icon`, `actionLabel` | `(action)` |
| `iz-error-state` | `IzErrorStateComponent` | `variant` (`404\|500\|403\|generic\|offline`), `title?`, `message?`, `actionLabel?` | `(action)` |

**Content projection slots in layout components:**
- `iz-dashboard-layout`: `[izDashboardTopbar]`, `[izDashboardSidebar]`, default slot for main content
- `iz-modal`, `iz-drawer`, `iz-card`, `iz-panel`: default `<ng-content>` for body content
- `iz-page-header`: `[izPageActions]`, `[izPageTabs]`

---

## §5 — Code Patterns

### Standalone component shell
```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IzButtonComponent, IzAlertComponent } from '@deepak17112000/ui';

@Component({
  selector: 'app-feature',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IzButtonComponent, IzAlertComponent],
  template: `
    <iz-alert type="info" message="Ready" />
    <iz-button label="Action" type="primary" (clicked)="onAction()" />
  `,
})
export class FeatureComponent {
  onAction() {}
}
```

### Reactive form
```typescript
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IzTextInputComponent, IzSelectComponent, IzButtonComponent } from '@deepak17112000/ui';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, IzTextInputComponent, IzSelectComponent, IzButtonComponent],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <iz-text-input formControlName="name" label="Name" />
      <iz-select formControlName="role" label="Role" [options]="roles" />
      <iz-button label="Save" type="primary" nativeType="submit" [disabled]="form.invalid" />
    </form>
  `,
})
export class MyFormComponent {
  roles = [{ label: 'Admin', value: 'admin' }, { label: 'Viewer', value: 'viewer' }];
  form = inject(FormBuilder).group({
    name: ['', Validators.required],
    role: ['viewer'],
  });
  submit() { if (this.form.valid) console.log(this.form.value); }
}
```

### Template-driven form
```typescript
import { FormsModule } from '@angular/forms';
import { IzTextInputComponent, IzToggleComponent } from '@deepak17112000/ui';

@Component({
  standalone: true,
  imports: [FormsModule, IzTextInputComponent, IzToggleComponent],
  template: `
    <iz-text-input [(ngModel)]="name" label="Name" />
    <iz-toggle [(ngModel)]="enabled" label="Enable" />
  `,
})
export class SettingsComponent {
  name = ''; enabled = true;
}
```

### Modal / Drawer open-close
```typescript
import { IzButtonComponent, IzModalComponent, IzDrawerComponent } from '@deepak17112000/ui';

@Component({
  standalone: true,
  imports: [IzButtonComponent, IzModalComponent, IzDrawerComponent],
  template: `
    <iz-button label="Open" (clicked)="open = true" />
    <iz-modal [open]="open" title="Details" (closed)="open = false">
      <p>Content inside modal</p>
    </iz-modal>
  `,
})
export class PageComponent { open = false; }
```

### Data table with typed columns
```typescript
import { IzTableComponent } from '@deepak17112000/ui';
import type { IzTableColumn } from '@deepak17112000/ui';

@Component({
  standalone: true,
  imports: [IzTableComponent],
  template: `<iz-table [columns]="cols" [rows]="rows" [loading]="loading" />`,
})
export class TableComponent {
  cols: IzTableColumn[] = [
    { key: 'name',  label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role',  label: 'Role', width: '120px' },
  ];
  rows = [{ name: 'Alice', email: 'alice@co.com', role: 'Admin' }];
  loading = false;
}
```

### Full app shell
```typescript
import { RouterOutlet } from '@angular/router';
import { IzDashboardLayoutComponent, IzTopNavComponent, IzSidebarComponent } from '@deepak17112000/ui';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, IzDashboardLayoutComponent, IzTopNavComponent, IzSidebarComponent],
  template: `
    <iz-dashboard-layout>
      <iz-top-nav izDashboardTopbar [brand]="brand" [items]="nav" [user]="user" />
      <iz-sidebar izDashboardSidebar [items]="sidebar" />
      <router-outlet />
    </iz-dashboard-layout>
  `,
})
export class AppShellComponent {
  brand   = { name: 'MyApp', logo: '/assets/logo.svg' };
  nav     = [{ label: 'Dashboard', route: '/dashboard' }];
  sidebar = [{ label: 'Overview', icon: '📊', route: '/dashboard' }];
  user    = { name: 'Deepak Sethi', email: 'deepak@infozech.com' };
}
```

### Dark mode service
```typescript
// src/app/core/theme.service.ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private dark = false;
  toggle() {
    this.dark = !this.dark;
    document.documentElement.setAttribute('data-theme', this.dark ? 'dark' : 'light');
  }
  isDark() { return this.dark; }
}
```

---

## §6 — Design Token Quick Reference

All tokens are CSS custom properties. Use them in component stylesheets like:
```css
.my-element { color: var(--iz-text-primary); background: var(--iz-bg-secondary); }
```

### Colors
| Token | Purpose |
|-------|---------|
| `--iz-brand-primary` | Primary brand color (buttons, links, focus rings) |
| `--iz-brand-secondary` | Secondary/accent brand color |
| `--iz-text-primary` | Main body text |
| `--iz-text-secondary` | Subdued/label text |
| `--iz-text-tertiary` | Placeholder, disabled text |
| `--iz-text-inverse` | Text on dark/colored backgrounds |
| `--iz-bg-primary` | Main page/card background |
| `--iz-bg-secondary` | Slightly off-white/grey background |
| `--iz-bg-tertiary` | Input/field background |
| `--iz-border-primary` | Default border color |
| `--iz-border-secondary` | Subtle divider color |
| `--iz-color-success` | Success state green |
| `--iz-color-error` | Error/danger red |
| `--iz-color-warning` | Warning amber/yellow |
| `--iz-color-info` | Info blue |

### Spacing
| Token | Approx. value |
|-------|--------------|
| `--iz-space-2xs` | 2px |
| `--iz-space-xs` | 4px |
| `--iz-space-sm` | 8px |
| `--iz-space-md` | 16px |
| `--iz-space-lg` | 24px |
| `--iz-space-xl` | 32px |
| `--iz-space-2xl` | 48px |

### Border Radius
| Token | Size |
|-------|------|
| `--iz-radius-sm` | Small (inputs, tags) |
| `--iz-radius-md` | Medium (cards, panels) |
| `--iz-radius-lg` | Large (modals, drawers) |
| `--iz-radius-full` | Pill / fully round |

### Shadow
| Token | Usage |
|-------|-------|
| `--iz-shadow-sm` | Subtle elevation (dropdowns) |
| `--iz-shadow-md` | Cards, panels |
| `--iz-shadow-lg` | Modals, drawers |

### Typography
| Token | Usage |
|-------|-------|
| `--iz-font-sans` | Default UI font |
| `--iz-font-mono` | Code, monospace |
| `--iz-text-xs` | 12px |
| `--iz-text-sm` | 14px |
| `--iz-text-base` | 16px |
| `--iz-text-lg` | 18px |
| `--iz-text-xl` | 20px |
| `--iz-text-2xl` | 24px |
| `--iz-font-regular` | 400 |
| `--iz-font-medium` | 500 |
| `--iz-font-semibold` | 600 |
| `--iz-font-bold` | 700 |

### Transition
| Token | Usage |
|-------|-------|
| `--iz-transition-fast` | 150ms ease — hover states |
| `--iz-transition-base` | 250ms ease — open/close |
| `--iz-transition-slow` | 400ms ease — page transitions |

### Override example (per-project brand)
```css
/* src/styles.css — after the @import */
:root {
  --iz-brand-primary:   #0066cc;
  --iz-brand-secondary: #ff6600;
  --iz-radius-md:       4px;
}
[data-theme="dark"] {
  --iz-brand-primary: #3b82f6;
}
```

---

## §7 — Source Code Location

Library source is at:
```
projects/infozech/ui/src/lib/<component-name>/iz-<component-name>.component.ts
```

All public exports are in:
```
projects/infozech/ui/src/public-api.ts
```

Built output (npm package contents):
```
dist/infozech/ui/
├── fesm2022/infozech-ui.mjs   ← main bundle
├── index.d.ts                  ← type entry point
├── styles/tokens.css           ← design tokens
└── lib/**/*.d.ts               ← per-component types
```

---

*Infozech Design System · github.com/deepak17112000/Infozech-UI-library · v1.0.0 · Angular 19*

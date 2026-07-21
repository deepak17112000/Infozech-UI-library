---
description: Infozech Design System component catalog / allowlist — use these iz-* components for all UI.
globs: ["**/*.ts", "**/*.html"]
alwaysApply: false
---

# `@deepak17112000/ui` — Component catalog (the allowlist)

Use **only** these for UI. `(2-way)` marks `model()` inputs usable with `[(prop)]`. If nothing here
fits, **stop and tell the user** the component is missing — do not hand-roll one. Exact input
names/types also live in the package `.d.ts` (`import type { … } from '@deepak17112000/ui'`).

## Foundations
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzIconComponent` | `iz-icon` | `name: IzIconName` (req), `size`(px, def 20), `strokeWidth`(1.5), `ariaLabel` |

**`IzIconName` (39):** plus · minus · close · check · search · bell · chevron-{down,up,left,right} ·
chevrons-{left,right,up-down} · arrow-{left,right} · ellipsis-{v,h} · eye · eye-off · image · edit ·
trash · filter · settings · calendar · clock · upload · download · file · external-link · grid · user ·
user-plus · info · check-circle · alert-circle · alert-triangle · x-circle · copy. Every icon input
across the library takes an `IzIconName` — never emoji/font glyphs. Unknown names render nothing;
request additions rather than substituting.

## Buttons & Actions
| Class | Selector | Key inputs | Outputs / types |
|-------|----------|-----------|-----------------|
| `IzButtonComponent` | `iz-button` | `type`(primary/secondary/tertiary/tonal), `size`(xx-small…large), `label`, `iconLeading: IzIconName`, `iconTrailing`, `iconPosition`, `disabled`, `loading`, `nativeType` | `(clicked)=MouseEvent` |
| `IzButtonGroupComponent` | `iz-button-group, iz-split-button` | `options: IzButtonGroupOption[]`, `value`(2-way), `size`(small/medium), `ariaLabel` | — |
| `IzLinkButtonComponent` | `iz-link-button` | `href`, `target`, `iconLeading`, `iconTrailing`, `disabled` | — |

## Forms & Inputs
| Class | Selector | Key inputs | Notes |
|-------|----------|-----------|-------|
| `IzTextInputComponent` | `iz-text-input` | `label`,`placeholder`,`hint`,`errorMessage`,`type`,`size`(sm/md/lg),`state`,`prefixIcon`,`suffixIcon`,`required`,`disabled`(2-way),`readonly` | CVA |
| `IzTextareaComponent` | `iz-textarea` | `label`,`placeholder`,`hint`,`errorMessage`,`rows`,`maxLength`,`required`,`disabled`(2-way) | CVA |
| `IzNumberInputComponent` | `iz-number-input` | `label`,`hint`,`errorMessage`,`min`,`max`,`stepSize`,`required`,`disabled`(2-way) | CVA |
| `IzPasswordInputComponent` | `iz-password-input` | `label`,`placeholder`,`hint`,`errorMessage`,`required`,`disabled`(2-way),`showStrength` | CVA |
| `IzSearchInputComponent` | `iz-search-input` | `placeholder`,`ariaLabel`,`disabled`(2-way) | CVA |
| `IzSelectComponent` | `iz-select` | `label`,`placeholder`,`hint`,`errorMessage`,`options: IzSelectOption[]`,`state`,`required`,`disabled`(2-way) | CVA |
| `IzSearchableSelectComponent` | `iz-searchable-select` | `label`,`placeholder`,`errorMessage`,`options`,`disabled`(2-way) | CVA |
| `IzMultiSelectComponent` | `iz-multi-select` | `label`,`placeholder`,`errorMessage`,`options`,`disabled`(2-way) | CVA |
| `IzCheckboxComponent` | `iz-checkbox` | `label`,`checked`(2-way),`indeterminate`(2-way),`disabled`(2-way) | CVA |
| `IzRadioGroupComponent` | `iz-radio-group` | `options: RadioOption[]`,`value`(2-way),`name`,`disabled`(2-way) | CVA |
| `IzToggleComponent` | `iz-toggle` | `label`,`checked`(2-way),`disabled`(2-way) | CVA |
| `IzSliderComponent` | `iz-slider` | `label`,`min`,`max`,`step`,`disabled`(2-way),`showValue`,`showMinMax`,`showTooltip` | CVA |
| `IzDatePickerComponent` | `iz-date-picker` | `label`,`placeholder`,`min`,`max`,`mode`(date/datetime/time),`format`(def DD/MM/YYYY),`hint`,`errorMessage`,`disabled`(2-way) — calendar panel; model = ISO `YYYY-MM-DD` | CVA |
| `IzFileUploadComponent` | `iz-file-upload` | `accept`,`multiple`,`maxSizeMb`,`label`,`hint`,`disabled` | — |
| `IzOtpInputComponent` | `iz-otp-input` | `length`,`disabled`(2-way) | `(completed)`,`(valueChange)` · CVA |
| `IzFormLayoutComponent` | `iz-form-layout` | `title`,`subtitle`,`meta`,`variant`(vertical/horizontal/grid),`columns`,`compact`,`hasActions`,`collapsible`,`collapsed`(2-way) | slot `[izFormActions]` |
| `IzFormFieldComponent` | `iz-form-field` | `label`,`for`,`required`,`hint`,`error`,`fullWidth` — wrap each control | — |

## Navigation
| Class | Selector | Key inputs | Outputs |
|-------|----------|-----------|---------|
| `IzTopNavComponent` | `iz-top-nav` | `title`,`showBack`,`backLabel`,`showApps`,`showNotifications`,`notificationCount`,`user: TopNavUser`,`elevated` | `(back)`,`(appsClick)`,`(notificationsClick)` |
| `IzTabsStripComponent` | `iz-tabs-strip` | `tabs: TabItem[]`,`value`,`orientation`(horizontal underline / vertical side-tabs),`fullWidth`,`ariaLabel` | `(valueChange)` |
| `IzHeaderStripComponent` | `iz-header-strip` | `title`,`subtitle`,`icon: IzIconName`,`meta: IzHeaderMetaItem[]` (key→value chips, opt `badge`),`tabs: IzTab[]`,`activeTab`(2-way),`sticky` | slots `[izBreadcrumb]`/`[izTitleMeta]`/`[izActions]` |
| `IzSidebarComponent` | `iz-sidebar` | `items: IzSidebarItem[]`,`activeId`(2-way),`collapsed`(2-way),`width`,`collapsedWidth` | `(itemSelect)` · slots `[sidebarLogo]`/`[sidebarFooter]` |
| `IzMegaMenuComponent` | `iz-mega-menu` | `sections`,`openOnHover`,`ariaLabel` | `(itemSelected)`,`(openChange)` |
| `IzDropdownMenuComponent` | `iz-dropdown-menu` | `items: IzDropdownMenuItem[]`,`open`(2-way),`ariaLabel` | — |
| `IzContextMenuComponent` | `iz-context-menu` | `items`,`ariaLabel` | `(itemSelected)` |
| `IzCommandPaletteComponent` | `iz-command-palette` | `commands`,`open`(2-way),`placeholder`,`emptyText` | `(closed)` |
| `IzBreadcrumbComponent` | `iz-breadcrumb` | `items`,`separator` (empty = chevron; `'/'` = text),`maxVisible` | — |
| `IzTabsComponent` / `IzTabsVerticalComponent` | `iz-tabs` / `iz-tabs-vertical` | `tabs: IzTab[]`,`value`(2-way) | — |
| `IzStepperComponent` / `IzStepperVerticalComponent` | `iz-stepper` / `iz-stepper-vertical` | `steps`,`activeStep` | — |
| `IzPaginationComponent` | `iz-pagination` | `page`(2-way),`pageSize`(2-way),`total`,`pageSizeOptions` | `(pageChange)`,`(pageSizeChange)` |
| `IzScrollbarComponent` | `iz-scrollbar` | wraps content | — |

## Data Display
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzCardComponent` | `iz-card` | `title`,`subtitle`,`variant`(default/outlined/elevated),`padding`(sm/md/lg),`tone`(default/brand/success/warning/error/neutral),`clickable` · slots `[izCardHeader]`/`[izCardFooter]` |
| `IzStatCardComponent` | `iz-stat-card` | `heading`(req),`subheading`,`icon: IzIconName`,`tint`,`rows: {label,value}[]`,`type`(detailed/overview),`bordered` |
| `IzDataDisplayGroupComponent` | `iz-data-display-group` | `items: IzDataItem[]`,`columns` |
| `IzAvatarGroupComponent` | `iz-avatar-group` | `avatars`,`max`,`size` |
| `IzBadgeComponent` | `iz-badge` | `variant`(default/primary/success/warning/error/info/bluegray/blue/indigo/purple/pink/orange),`appearance`(light/solid),`size`(sm/md),`dot`,`count`,`maxCount` |
| `IzTagComponent` | `iz-tag` | `variant`(12-colour),`icon: IzIconName`,`removable`,`size` · `(removed)` |
| `IzFiltersComponent` | `iz-filters` | `type`(drawer/bar),`title`,`filters: IzFilter[]` (`section:'additional'`),`width`,`showSavedFilters`,`showClose` — bar: `chips`,`filterLabel`,`views`,`viewValue`(2-way),`showSync`,`sync`(2-way) · outputs `(filterChange)/(save)/(clearAll)/(apply)/(chipRemove)/(filterClick)/(closed)` |
| `IzTooltipComponent` | `iz-tooltip` | `content`,`placement`,`disabled` |
| `IzAccordionComponent` | `iz-accordion` | `items: IzAccordionItem[]`,`allowMultiple` |
| `IzTreeViewComponent` | `iz-tree-view` | `nodes`,`expandedIds`(2-way),`selectedId`(2-way) |
| `IzTimelineComponent` | `iz-timeline` | `items` |
| `IzCarouselComponent` | `iz-carousel` (+ `iz-carousel-slide`) | `autoPlay`,`interval`,`showDots`,`showArrows` |
| `IzCalendarComponent` | `iz-calendar` | `value`(2-way),`mode`(2-way),`events`,`min`,`max` · `(dateSelect)` |
| `IzDescriptionListComponent` | `iz-description-list` | `items`,`columns` |
| `IzCodeBlockComponent` | `iz-code-block` | `code`,`language`,`showCopy`,`showLineNumbers` |
| `IzImageComponent` | `iz-image` | `src`,`alt`,`lazy`,`fallback` |
| `IzVideoPlayerComponent` | `iz-video-player` | `src`,`poster`,`controls`,`autoplay`,`muted`,`loop` |

## Tables & Grids
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzTableComponent` | `iz-table` | `columns: IzTableColumn[]`,`rows`,`loading`,`striped`,`hoverable`,`bordered`,`caption` · `(sortChange)`,`(rowClick)` |
| `IzTableCellComponent` | `iz-table-cell` | `type`(text/number/date/badge/status/severity/tag/avatar/actions/checkbox),`value`,`align`,`sortable`,`badgeVariant` · `(sort)` |
| `IzEditableTableComponent` | `iz-editable-table` | `columns`(per-col `editor:'text'|'select'`+`options`),`rows`,`mode`(inline default / click) · `(cellChange)` |
| `IzExpandableTableComponent` | `iz-expandable-table` | `columns`,`rows`,`expandedKey`,`striped` |
| `IzFrozenTableComponent` | `iz-frozen-table` | `columns`,`rows`,`frozenColumns` |
| `IzPaginatedTableComponent` | `iz-paginated-table` | `columns`,`rows`,`pageSize`,`loading` |
| `IzVirtualTableComponent` | `iz-virtual-table` | `columns`,`rows`,`rowHeight`,`visibleRows` |
| `IzResizableTableComponent` | `iz-resizable-table` | `columns`,`rows` |
| `IzGroupedTableComponent` | `iz-grouped-table` | `columns`,`rows`,`groupBy`,`loading`,`groupCollapsible` |
| `IzSummaryTableComponent` | `iz-summary-table` | `columns`,`rows`,`showSummary` |

## Feedback & Overlays
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzAlertComponent` | `iz-alert` | `variant`(info/success/warning/error),`title`,`dismissible`,`icon` · `(dismissed)` |
| `IzToastComponent` | `iz-toast` | `toasts: IzToastItem[]`,`position` · `(toastDismissed)` |
| `IzModalComponent` | `iz-modal` | `open`,`title`,`size`(sm/md/lg/xl),`closeOnBackdrop` · `(closed)` |
| `IzConfirmDialogComponent` | `iz-confirm-dialog` | `open`,`title`,`message`,`confirmLabel`,`cancelLabel` · `(confirmed)`,`(cancelled)` |
| `IzNotificationCenterComponent` | `iz-notification-center` | `notifications`(opt `avatar`/`initials`),`open` · `(notificationRead)`,`(allRead)`,`(closed)` |
| `IzPopconfirmComponent` | `iz-popconfirm` | `title`,`message`,`confirmLabel`,`cancelLabel`,`open`,`placement` · `(confirmed)`,`(cancelled)` |
| `IzStatusBannerComponent` | `iz-status-banner` | `variant`,`title`,`message`,`actionLabel`,`dismissible`,`icon` · `(action)`,`(dismissed)` |
| `IzTourComponent` | `iz-tour` | `steps`,`active`,`startStep` · `(completed)`,`(skipped)` |

## Loaders & Progress
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzSpinnerComponent` | `iz-spinner` | `size`(xs…xl),`variant`(brand/white/grey),`label` |
| `IzProgressBarComponent` | `iz-progress-bar` | `value`,`label`,`variant`(brand/success/warning/error/neutral),`size`,`layout`(stacked/inline),`valueText`,`indeterminate`,`showValue` |
| `IzStepProgressComponent` | `iz-step-progress` | `currentStep`,`totalSteps`,`stepLabel`,`showLabel`,`status`(default/ontrack/error/inactive) |
| `IzDrawerComponent` | `iz-drawer` | `open`,`title`,`width`,`height`,`closeOnBackdrop`,`hasFooter` · `(closed)` |
| `IzDrawerHeaderComponent` / `IzDrawerFooterComponent` | `iz-drawer-header` / `iz-drawer-footer` | header: `title`,`subtitle`,`backLabel` · `(closed)`,`(back)` — footer: `align`(end/start/between) |
| `IzUploadProgressComponent` | `iz-upload-progress` | `files`,`value` |
| `IzSkeleton{Text,Card,Table,Avatar}Component` | `iz-skeleton-{text,card,table,avatar}` | text: `lineCount`… · card: `showMedia/Avatar/Actions` · table: `rows,columns` · avatar: `size,shape` |
| `IzLoadingOverlayComponent` | `iz-loading-overlay` | `loading`,`fullscreen`,`blur`,`label` |

## Layout & Structure
| Class | Selector | Key inputs |
|-------|----------|-----------|
| `IzPageLayoutComponent` | `iz-page-layout` | `sidebarWidth`,`gutter` |
| `IzDashboardLayoutComponent` | `iz-dashboard-layout` | `sidebarWidth`,`sidebarCollapsed` (slots `[izDashboardSidebar]`/`[izDashboardTopbar]`) |
| `IzContainerComponent` | `iz-container` | `centered` |
| `IzDividerComponent` | `iz-divider` | `label`,`dashed` |
| `IzPanelComponent` | `iz-panel` | `title`,`subtitle`,`flat`,`bordered`,`hasFooter` |
| `IzSplitterComponent` | `iz-splitter` | `initialSize`,`minSize`,`maxSize`,`disabled` |
| `IzPageHeaderComponent` | `iz-page-header` | `title`,`subtitle`,`eyebrow`,`backLabel`,`bordered`,`hasTabs` |
| `IzStickyHeaderComponent` | `iz-sticky-header` | `offsetTop`,`shadow`,`bordered` |
| `IzCardGridComponent` | `iz-card-grid` | `columns`,`minCardWidth`,`gap` |
| `IzEmptyStateComponent` | `iz-empty-state` | `title`,`description`,`icon: IzIconName`,`actionLabel`,`compact` |
| `IzErrorStateComponent` | `iz-error-state` | `title`,`message`,`showRetry`,`showHome` |

## Do / Don't
| ✅ Do | ❌ Don't |
|------|---------|
| `<iz-button type="primary" label="Save" (clicked)="save()" />` | `<button class="btn">Save</button>` |
| `<iz-text-input label="Name" formControlName="name" />` | `<input class="form-control">` |
| `<iz-table [columns]="cols" [rows]="rows" />` | `<table><tr><td>…` |
| `import { IzButtonComponent } from '@deepak17112000/ui';` | `import { MatButtonModule } …` |
| `color: var(--iz-text-primary);` | `color: #101828;` |
| Need something new? Request it in the library | Hand-roll a bespoke button/table/modal |

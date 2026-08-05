# @deepak17112000/ui — Migration Guide

## How to upgrade a child project

```bash
ng update @deepak17112000/ui
```

The `ng-update` schematic will automatically:
- Rename deprecated selectors and inputs in templates
- Fix broken imports
- Update renamed token references
- Add `// TODO:` comments for items requiring manual review

---

## v3.3.x → v3.4.0 (Drawer Figma-fidelity — still Angular 19)

Minor, mostly additive — `npm i @deepak17112000/ui@^3` picks it up.

- **`iz-drawer` width types:** new `[size]` input (`sm` 30 % / `md` 50 % / `lg` 88 %) matches Figma's
  "Site Panels Types". The default width is now `size='sm'` (30vw) instead of a fixed **400px**. If a
  screen relied on the old 400px default, set `[width]="'400px'"` (explicit `width` still wins) or pick
  a `[size]`.
- **New optional parts (additive, no action needed):** `subtitle`, `backLabel` (+ `back` output),
  a projected `[izDrawerActions]` header slot, and `hasSubnav` + `[izDrawerSubnav]` for a sub-nav row.
- `placement` still accepts `top`/`bottom`; these are a non-Figma convenience (Figma = side panels).

---

## v3.2.0 → v3.3.0 (Sidebar Figma-fidelity + domain icons — still Angular 19)

Minor, backward-compatible — `npm i @deepak17112000/ui@^3` picks it up. Public inputs/outputs are
unchanged and the new icon names are additive.

**Visual change to check:** `iz-sidebar` now renders the **real Figma design** — an **80px vertical
rail** with each item's icon **stacked over a small centered label**, and the active item drawn as a
light-grey fill + a **navy bar on its right edge**. This **corrects** 3.2.0 (which had switched to a
240px icon-beside-label list). The `width` default moved `240px → 80px`, `collapsedWidth` `64px → 56px`.
- If your layout expects the 240px beside-label list, set `[width]="'240px'"` — but note the item layout
  is now icon-over-label; restyle if you specifically need the wide beside-label form.
- `[(collapsed)]="true"` now renders a **56px icon-only rail** (previously a no-op).

**New icons (additive):** `dashboard`, `requests`, `sites`, `landlords`, `properties`, `tickets`,
`reports`, `config`, `billing` — two-tone domain nav icons. Use them via `IzSidebarItem.icon` or
`<iz-icon [name]="…">`.

---

## v3.1.0 → v3.2.0 (Table & Card Figma-fidelity — still Angular 19)

Minor, backward-compatible release — `ng update` / `npm i @deepak17112000/ui@^3` picks it up. All new
`iz-table` / `iz-paginated-table` inputs are **optional**; existing table usage renders unchanged.

**One visual change to check:** `iz-sidebar` now matches Figma — an **icon-beside-label list at 240px**
(was an 80px icon-over-label rail). Public inputs are unchanged; only the `width` default moved
`80px → 240px`.
- If your layout depended on the 80px rail, set it back explicitly: `<iz-sidebar [width]="'80px'" …>`
  (note: the item layout is still the new beside-label list; the narrow rail styling is not restored by
  width alone — restyle if you need the old rail).

**New (opt-in) table capabilities** — no action needed unless you want them: `selectable` (checkbox
column), per-column `cellType` (status/severity/status-icon/tag/avatar/actions), `badgeVariant`,
`frozen:'right'`, and `iz-paginated-table` now includes the full Figma pagination footer.

**Fix:** `iz-card`'s `[izCardHeader]` slot now renders even when the card has no `title` (previously it
was dropped). If you worked around this by always setting a `title`, you can remove that workaround.

---

## Within v1.x — signals migration (no consumer action)

As of `1.0.0`, all components use the Angular 19 signal API (`input()` / `output()` /
`model()`) internally. **Public input and output names are unchanged**, so existing
templates such as `<iz-button [disabled]="x" (clicked)="y()">` continue to work with no
edits. Two-way bindings additionally support the `[(prop)]` shorthand where a `model()`
is exposed (e.g. `iz-toggle`, `iz-tabs`, `iz-pagination`, `iz-sidebar`).

---

## v1.x → v2.0.0 (Figma-fidelity overhaul — still Angular 19)

> **Note:** `2.0.0` is a **visual + API** overhaul to match the Figma design system. It stays on
> **Angular 19** (the Angular-20 bump will be a later `2.x`/`3.x`). The major bump reflects breaking
> component/token changes below.

### Breaking changes

| Area | Change | Action |
|------|--------|--------|
| `iz-stat-card` | API replaced: `heading`/`subheading`/`icon`(IzIconName)/`tint`/`rows`/`type`/`bordered` (was `label`/`value`/`change`/`changeLabel`/emoji `icon`/`trend`) | Rewrite usages to pass `heading` + `rows: [{label,value}]` + an `iz-icon` name |
| `iz-top-nav` | Redesigned to page bar; removed `brand`/`items` inputs + `RouterModule` | Use `title`/`showBack`/`showApps`/`showNotifications`/`user` + the `back`/`appsClick`/`notificationsClick` outputs; build link-nav with `iz-sidebar` `items` instead |
| `iz-button` | `iconLeading`/`iconTrailing` now `IzIconName` (bundled icons), not Material/emoji strings | Replace icon strings with bundled `iz-icon` names (e.g. `plus`, `download`) |
| `iz-badge` | Added `appearance` (light default / solid) + more variants | None (defaults preserved); opt into `appearance="solid"` for filled pills |
| `iz-sidebar` | Added `items` nav API + `[(activeId)]`/`(itemSelect)` + logo/footer slots | Optional — projected content still works; prefer `items` for the Figma nav |
| `iz-pagination` | Footer layout: page-size + "of N Results" left, controls right | None (same inputs/outputs) |
| Tokens | `--iz-color-purple-*` repointed to true Figma purple; old values now `--iz-color-bluegray-*`; minor hex fixes (error-700/warning-900/success-700) | If you referenced `--iz-color-purple-*` expecting the blue-gray shade, switch to `--iz-color-bluegray-*` |
| Icons | All component icons render via `iz-icon` | None for consumers (internal) |

### New inputs / outputs

| Component | Input/Output | Notes |
|-----------|-------------|-------|
| — | — | — |

### Deprecated (removed in v3)

| Selector | Replacement |
|----------|------------|
| — | — |

### Token changes

| Old token | New token | Notes |
|-----------|-----------|-------|
| — | — | — |

### Manual fix checklist

- [ ] Review all `// TODO: @deepak17112000/ui migration` comments added by the schematic
- [ ] Re-test any custom CSS that overrides library component internals
- [ ] Verify dark-mode via `[data-theme="dark"]` still applies correctly
- [ ] Update Storybook to Storybook 9.x if not already on it

---

## v2.0.0 → 3.0.0 (Figma-fidelity completion — still Angular 19)

> `3.0.0` finishes the Figma 1:1 program: every Figma page with a real design is rebuilt or
> verified. Still **Angular 19**. Breaking changes per component:

| Component | What changed | What you do |
|-----------|--------------|-------------|
| `iz-filters` | Rebuilt to the Figma **two types**: `type="drawer"` (576px side panel, fields reuse `iz-text-input`/`iz-select`/`iz-date-picker`) and `type="bar"` (chips + view toggle + sync). **Removed** `showReset`/`(reset)`. | Replace `showReset`/`(reset)` with the footer outputs `(clearAll)`/`(apply)`/`(save)`; add `section:'additional'` to fields for the second group. |
| `iz-date-picker` | Native input → **calendar panel popup**; model value is ISO `YYYY-MM-DD`; new `format` (display, default `DD/MM/YYYY`). | No template change for basic use; if you parsed the old native value, expect ISO dates. |
| `iz-tabs-strip` | Pill style → Figma **underline**; new `orientation="vertical"` side-tabs. | Visual only; if you relied on the pill look, keep using `iz-button-group`. |
| `iz-status-banner` | Solid dark bar → **light-tinted** banner; new `title`, `actionLabel` + `(action)`. | Pass `title` for the bold heading; wire `(action)` if you show the CTA. |
| `iz-toast` | White card + left accent → Figma **tinted** background + colored title. | Visual only. |
| `iz-confirm-dialog` | Centered glyph icon (`!`/`?`) removed; now **title + close-X** header and `iz-button` footer. Close-X emits `(cancelled)`. | Visual only; same inputs/outputs. |
| `iz-editable-table` | New default `mode="inline"` (always-visible editors; per-column `editor`/`options`). Also **fixes** a bug where `cellChange.rowIndex` was wrong for non-first columns. | Pass `mode="click"` to keep the old click-to-edit behaviour. |
| `iz-breadcrumb` | Default separator `'/'` → chevron icon. | Pass `separator="/"` to restore text. |
| `iz-empty-state` / icon inputs | All icon inputs are typed `IzIconName` (no emoji strings). | Replace emoji with a bundled icon name. |
| Tokens | Added `--iz-color-secondary-*` + `--iz-brand-secondary*` (Figma Secondary/Brand, green). `teal-*` unchanged. | Optional adoption. |

**Additive (no action):** `iz-form-field`, `iz-drawer-footer` (new); `iz-header-strip` icon/meta/tabs;
`iz-card` `tone`; `iz-slider` `showTooltip`; `iz-progress-bar` `neutral`/`inline`/`valueText`;
`iz-step-progress` `status`; `iz-table-cell` `status`/`severity`/`tag`/`avatar`; `iz-popconfirm`
`title`; `iz-notification-center` `avatar`/`initials`; 12px `iz-scrollbar` thumb.

---

## v3.0.0 → 3.1.0 (self-contained styles + bundled Inter — no breaking changes)

> Purely additive. Nothing breaks if you change nothing. But you can now **delete the manual token
> paste** and use one line.

**New, simpler setup (recommended):** in `angular.json`, set the app's `styles` to the shipped
stylesheet — it bundles tokens + base typography + the Inter font (all inside the package):

```jsonc
"styles": [
  "node_modules/@deepak17112000/ui/styles/styles.css",
  "src/styles.scss"
]
```

Then **remove** the big `:root { --iz-… }` token block you previously pasted into `src/styles.scss`
(and any `@fontsource` import) — it's now shipped. Variables-only consumers can use
`@deepak17112000/ui/styles/tokens.css` instead of the umbrella `styles.css`.

This fixes the "everything renders in serif" issue: the shipped `base.css` applies
`font-family: var(--iz-font-family-sans)` to `<body>`, and Inter ships in the package (no CDN/install).

---

## v3.x → v4.x (Angular 20/21)

> Template — fill when the Angular peer-dependency major is raised.

---

## Figma design system sync

When the Figma design system is updated, regenerate tokens:

1. Generate new Figma Personal Access Token with `file_variables:read` scope
2. Update `FIGMA_API_KEY` in `~/.claude/settings.json`
3. Run: `ng generate @deepak17112000/ui:sync-tokens`
4. Review diff in `tokens.css` and `tokens.ts`
5. Bump `MINOR` version if tokens changed, `PATCH` if bug fix only
6. Update this file with token changes

---

## Version compatibility table

| `@deepak17112000/ui` | Angular | Node | Status |
|---------------|---------|------|--------|
| `1.x` | 19.x | 18+ | Superseded |
| `2.x` | 19.x | 18+ | Superseded (Figma overhaul, wave 1) |
| `3.x` | 19.x | 18+ | **Active** (Figma-fidelity complete) |
| `4.x` | 20.x+ | 20+ | Future (Angular major bump) |

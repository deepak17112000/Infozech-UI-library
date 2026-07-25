# Project UI Contract — `@deepak17112000/ui`

This project builds its UI **exclusively** with the Infozech Design System
(`@deepak17112000/ui` — Angular 19 standalone `iz-*` components + CSS design tokens).
Do not hand-roll UI or pull in another component/UI library.

## 🔒 Hard rules (non-negotiable)
1. **Components:** use ONLY `@deepak17112000/ui` (`iz-*`) for UI. No `@angular/material`, `primeng`,
   `bootstrap`, `ng-zorro`, Kendo, Taiga, etc.
2. **No raw native UI** where an `iz-*` exists: `<button>`→`iz-button`, `<input>`→`iz-text-input`/…,
   `<select>`→`iz-select`, `<table>`→`iz-table`, `<dialog>`→`iz-modal`, checkbox/radio/toggle →
   `iz-checkbox`/`iz-radio-group`/`iz-toggle`. Plain `<div>/<span>/<p>/<section>/<ul>/<li>` are fine.
3. **Styling = tokens only.** Every colour/border/shadow references a `var(--iz-…)` token. No raw
   `#hex`/`rgb()` on colour properties. Prefer `var(--iz-spacing-*)` / `var(--iz-radius-*)` too.
4. **Icons:** use `<iz-icon name="…">` / `iconLeading` with a bundled `IzIconName`. Never emoji or
   Material/FontAwesome strings.
5. **Escalation:** if no `iz-*` fits, **stop and tell the user** the component is missing — do NOT
   build a bespoke one. Request it be added to `@deepak17112000/ui`.

> **When generating or editing UI, first read [`.claude/rules/iz-components.md`](.claude/rules/iz-components.md)**
> (the component catalog / allowlist). **When writing styles, read
> [`.claude/rules/iz-styling.md`](.claude/rules/iz-styling.md)** (tokens + theming).
> Pick from the catalog; if nothing fits, escalate per rule 5.

---

## One-time setup

**1. `.npmrc`** (project root) — GitHub Packages needs a token **even though the package is public**
(anonymous install = `401`). Use your own token with `read:packages` (read-only, safe):
```ini
@deepak17112000:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

**2. Install** (Angular 19 app; peers: `@angular/core|common|forms|cdk ^19`):
```bash
npm install @deepak17112000/ui@^3.1.0
```

**3. Register styles — ONE line** in `angular.json` → `projects.<app>.architect.build.options.styles`:
```jsonc
"styles": [
  "node_modules/@deepak17112000/ui/styles/styles.css",
  "src/styles.scss"
]
```
That single file ships **everything**: all `--iz-*` design tokens, base typography, and the **Inter
font** (bundled in the package — no CDN, no font install). Nothing else to paste.
*(Variables only, no font/base? Use `…/ui/styles/tokens.css` instead.)*

**4. Dark mode** — set on `<html>`:
```html
<html data-theme="dark">   <!-- or class="iz-dark" -->
```

**5. `npm audit` looks scary? It isn't.** Most findings are Angular **build tooling** (dev-only, not
shipped) and **none** come from this package (it ships only `tslib`). **Never run `npm audit fix
--force`** — it jumps to Angular 21 and breaks the 19 stack. Full playbook →
[`SECURITY-AUDIT.md`](SECURITY-AUDIT.md).

---

## Usage (standalone imports)
```ts
import { IzButtonComponent, IzTextInputComponent } from '@deepak17112000/ui';

@Component({
  standalone: true,
  imports: [IzButtonComponent, IzTextInputComponent],
  template: `
    <iz-text-input label="Email" formControlName="email" />
    <iz-button type="primary" label="Save" (clicked)="save()" />
  `,
})
```
- Inputs are signal inputs (`[type]="…"`); two-way (`model()`) inputs support `[(value)]`.
- Form controls (`iz-text-input`/`iz-select`/`iz-checkbox`/`iz-toggle`/`iz-radio-group`/
  `iz-date-picker`/`iz-otp-input`) are `ControlValueAccessor` → `formControlName` / `[(ngModel)]`.

Full component list + inputs → **`.claude/rules/iz-components.md`**. Design tokens →
**`.claude/rules/iz-styling.md`**. Repo / new-component requests:
`https://github.com/deepak17112000/Infozech-UI-library`.

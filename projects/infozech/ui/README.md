# @deepak17112000/ui

Infozech Design System — a production-ready **Angular 19** standalone component
library. Every component is `standalone: true`, uses the Angular signal inputs/outputs
API (`input()` / `output()` / `model()`), Angular 19 control flow (`@if` / `@for`),
and is styled exclusively with CSS custom-property design tokens (light + dark mode).

> Design source of truth: [Infozech Design System (Figma)](https://www.figma.com/design/4Fh4reuBwTB73eoF9p5ZOP/Infozech-Design-System--Copy-)

---

## Requirements (peer dependencies)

This library does **not** bundle Angular — your app provides it:

| Peer dependency | Version |
|-----------------|---------|
| `@angular/core` | `^19.0.0` |
| `@angular/common` | `^19.0.0` |
| `@angular/forms` | `^19.0.0` |
| `@angular/cdk` | `^19.0.0` |

---

## Installation

The package is published to **GitHub Packages** under the `@deepak17112000` scope.

### Option A — GitHub Packages registry (recommended)

Add an `.npmrc` to the consuming project so the scope resolves to GitHub Packages:

```
@deepak17112000:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then install — **pin to a version (safe)**:

```bash
npm install @deepak17112000/ui@1.0.0
```

…or track the latest published release:

```bash
npm install @deepak17112000/ui
```

### Option B — install straight from Git

Pin to a tag (safe):

```bash
npm install git+https://github.com/deepak17112000/Infozech-UI-library.git#v1.0.0
```

Always latest `main`:

```bash
npm install git+https://github.com/deepak17112000/Infozech-UI-library.git
```

---

## Register the design tokens (styles)

The tokens stylesheet defines every CSS custom property the components consume.
Add it once, globally, in `angular.json`:

```jsonc
"styles": [
  "node_modules/@deepak17112000/ui/styles/tokens.css",
  "src/styles.css"
]
```

It is also exposed via the package `exports` map, so in a global SCSS/CSS you can:

```css
@import '@deepak17112000/ui/styles';
```

### Dark mode

Tokens ship with a built-in dark theme. Toggle it by setting `data-theme` (or the
`.iz-dark` class) on a wrapping element — typically `<html>`:

```html
<html data-theme="dark">
```

Override any token in your own global stylesheet to re-brand:

```css
:root {
  --iz-brand-primary: #1a73e8;
  --iz-font-family-sans: 'Your Font', sans-serif;
}
```

---

## Usage

Components are standalone — import the ones you use directly into a standalone
component (tree-shakeable; importing one component does not pull in the rest):

```ts
import { Component } from '@angular/core';
import { IzButtonComponent } from '@deepak17112000/ui';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [IzButtonComponent],
  template: `
    <iz-button type="primary" size="medium" label="Save changes"
               (clicked)="onSave()" />
    <iz-button type="secondary" [loading]="saving()" label="Refresh" />
  `,
})
export class DemoComponent {
  saving = signal(false);
  onSave() { /* … */ }
}
```

Two-way bindable components use the `model()` API, so both forms work:

```html
<!-- banana-in-a-box -->
<iz-toggle [(checked)]="enabled" />
<!-- or input + output -->
<iz-tabs [value]="active" (valueChange)="active = $event" />
```

Form controls implement `ControlValueAccessor`, so they work with template-driven
and reactive forms:

```html
<iz-text-input formControlName="email" label="Email" placeholder="you@infozech.com" />
```

---

## Upgrading

```bash
# Check the version you have installed
cat node_modules/@deepak17112000/ui/package.json | grep '"version"'

# Review CHANGELOG.md before upgrading, then:
npm install @deepak17112000/ui@<new-version>     # registry
# or
npm install git+https://github.com/deepak17112000/Infozech-UI-library.git#v<new-version>
```

A pinned version is locked by `package-lock.json` — `npm install` will **not** move
you off it until you explicitly change the version. See
[`MIGRATION.md`](../../MIGRATION.md) for breaking-change guidance and the
`ng update @deepak17112000/ui` schematic.

---

## Version compatibility

| `@deepak17112000/ui` | Angular | Node | Branch | Status |
|----------------------|---------|------|--------|--------|
| `1.x` | 19.x | 18+ | `v19.x` | Active |
| `2.x` | 20.x | 20+ | `v20.x` | Future |
| `3.x` | 21.x | 20+ | `v21.x` | Future |

---

## Local development

```bash
ng build @infozech/ui      # build the library (output: dist/infozech/ui)
ng test @infozech/ui       # run unit tests (Karma/Jasmine)
```

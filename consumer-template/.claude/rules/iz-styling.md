---
description: Infozech Design System styling rules — use --iz-* design tokens for all styling; never hardcode.
globs: ["**/*.css", "**/*.scss", "**/*.html"]
alwaysApply: false
---

# `@deepak17112000/ui` — Styling & tokens

The token CSS ships with the package (loaded via the one `angular.json` line
`node_modules/@deepak17112000/ui/styles/styles.css`). **Do not paste tokens** — just reference them.

## Rules
1. **Every colour/border/shadow value = a token.** `color: var(--iz-text-primary);`,
   `background: var(--iz-bg-secondary);`, `border: 1px solid var(--iz-border-primary);`.
   **No raw `#hex` / `rgb()` / `hsl()`** on colour properties.
2. Prefer spacing/radius/typography tokens too: `var(--iz-spacing-4)`, `var(--iz-radius-sm)`,
   `var(--iz-font-size-sm)`.
3. **Style with SEMANTIC tokens** (`--iz-text-*`, `--iz-bg-*`, `--iz-border-*`, `--iz-state-*`) so
   dark mode works automatically.
4. **Re-brand by overriding tokens** in your global stylesheet — **never** override component internal
   classes (`.iz-btn…`, `.iz-select__…`).
5. **Dark mode:** `<html data-theme="dark">` (or `class="iz-dark"`) — semantic tokens switch for free.

## Token reference (names — values ship in the package)
| Group | Tokens |
|-------|--------|
| Colour palette | `--iz-color-{grey\|primary\|secondary\|teal\|error\|warning\|success\|info\|bluegray\|blue\|indigo\|purple\|pink\|orange}-{25…900}` (primary = brand navy `600 #204385`; **secondary = brand green** `600 #0B974C`) |
| Spacing | `--iz-spacing-{0,0-5,1,1-5,2,2-5,3…64}` (base 2px) |
| Radius | `--iz-radius-{none,xs,sm,md,lg,xl,2xl,3xl,full}` (sm = 4px) |
| Typography | `--iz-font-family-{sans\|mono}`, `--iz-font-size-{xs…7xl}`, `--iz-font-weight-{regular,medium,semibold,bold}`, `--iz-line-height-*`, `--iz-letter-spacing-*` |
| Shadow | `--iz-shadow-{xs,sm,md,lg,xl,2xl,inner}` |
| Z-index | `--iz-z-{base,raised,dropdown,sticky,overlay,popover,modal,toast,tooltip}` |
| Brand | `--iz-brand-primary{,-hover,-active,-subtle,-border}` (navy) · `--iz-brand-secondary{,…}` (green) |
| Text | `--iz-text-{primary,secondary,tertiary,disabled,inverse,on-brand,link,link-hover,placeholder}` |
| Background | `--iz-bg-{primary,secondary,tertiary,disabled,overlay,overlay-loading,brand,brand-subtle}` |
| Border | `--iz-border-{primary,secondary,strong,brand,error}` |
| State | `--iz-state-{error,warning,success,info}-{bg,border,text,icon}` |
| Focus / motion | `--iz-focus-ring-{color,width,offset}`, `--iz-transition-{fast,normal,slow}` |

TS access (if needed): `import { IZ_SEMANTIC, izToken } from '@deepak17112000/ui';` —
`izToken('--iz-brand-primary')` → `"var(--iz-brand-primary)"`.

## Fonts
The **Inter** font ships bundled in the package (variable, weights 100–900) and is applied to `<body>`
by the shipped `styles.css`. No font install, no CDN. `--iz-font-family-mono` (JetBrains Mono) is a
stack only (used by `iz-code-block`); no mono font is bundled.

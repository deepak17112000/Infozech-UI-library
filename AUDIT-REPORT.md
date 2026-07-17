# Phase 2 — Deep Audit Report: `@deepak17112000/ui`

**Date:** 2026-06-28 · **Auditor model:** Opus 4.8 (1M) · **Mode:** audit + apply all fixes

Legend: ✅ Pass · ⚠️ Warning (works, not ideal) · ❌ Fail (must fix — all fixed in this pass)

> Note on naming: the original Phase-1/2 prompt used generic `ds-` / `my-design-system`
> names. The real project conventions (`iz-` selectors, package `@deepak17112000/ui`) per
> `CLAUDE.md` supersede those — the audit *checks* (A–H) apply; the names do not.

---

## A. Angular 19 API correctness

| Check | Status | Notes |
|-------|--------|-------|
| `standalone: true` on every component | ✅ | All 87 components |
| `input()` / `output()` / `model()` (no decorators) | ✅ Fixed | Migrated **all 87** components via the official `@angular/core:signal-input-migration` + `output-migration` schematics; internally-mutated/two-way inputs converted to `model()`. `grep` for `@Input(`/`@Output(` → **0**. |
| `@if` / `@for` control flow (no `*ngIf`/`*ngFor`) | ✅ | Already compliant |
| `inject()` for DI where applicable | ✅ | Used for `ChangeDetectorRef`, `ElementRef`, etc. |
| No `BrowserModule`/`RouterModule` in components | ✅ | `CommonModule` only where used |
| `compilationMode: "partial"` | ✅ | Default in ng-packagr 19 (confirmed "Compiling … in Ivy partial compilation mode" in build output). Not a valid `ng-package.json` key in this version, so it stays implicit. |
| `tsconfig` targets ES2022 | ✅ | `target: "ES2022"`, `strict: true` |
| `public-api.ts` exports every symbol | ✅ | All components exported; `iz-split-button` covered via alias selector on `IzButtonGroupComponent` (see §H) |

## B. Design-token integrity

| Check | Status | Notes |
|-------|--------|-------|
| No hardcoded hex/rgb/px-color in component CSS | ✅ Fixed | Removed ~37 hardcoded values (overlays `rgba(0,0,0,.5)`→`var(--iz-bg-overlay)`, white fills→`var(--iz-text-on-brand)`/`--iz-bg-primary`, scroll-shadow, loading overlay). Remaining `var(--iz-…)` with no fallback only; the 8 leftover bare refs (`--iz-grid-cols`, `--iz-slider-pct`, …) are **runtime values set via `[style.--x]`**, not tokens. |
| All referenced tokens are defined | ✅ Fixed | Remapped stale names (`--iz-color-neutral-*`→`grey`, `--iz-error-500`→`--iz-color-error-500`, `--iz-color-text-*`→`--iz-text-*`, `--iz-font-weight-normal`→`regular`, …) and added missing tokens (`--iz-bg-overlay-loading`, `--iz-scroll-shadow`, `--iz-bg-disabled`, `--iz-text-placeholder`, `--iz-spacing-0-5/1-5/2-5`, `--iz-z-popover`, `--iz-duration-*`, `--iz-easing-default`, `--iz-border-width`, `--iz-disabled-opacity`). Cross-reference of used-vs-defined → clean. |
| `tokens.ts` in sync with `tokens.css` | ✅ Fixed | Added the missing semantic layer to TS as `IZ_SEMANTIC` (+`IzSemanticKey`). |
| Theme overrides scoped, no global leak | ✅ | Light defaults on `:root`, dark on `[data-theme="dark"]`/`.iz-dark`; consumers override tokens in their own global scope. (Project uses CSS-variable theming, not the generic spec's SCSS `theme()` mixin.) |

## C. Semantic versioning

| Check | Status | Notes |
|-------|--------|-------|
| `version` follows semver | ✅ | `1.0.0` |
| Release scripts increment correct segment | ✅ Fixed | Added `release:patch/minor/major` (+`build:lib`, `test:lib`, `publish:lib`). |
| CHANGELOG entry per version | ✅ Fixed | Created `CHANGELOG.md` with `[1.0.0]` + Unreleased. |
| Git tags match `package.json` | ⚠️ | Repo is **not git-initialized** in this workspace, so no tags exist to compare. Create `v1.0.0` when initializing the GitHub repo. |
| MAJOR/MINOR/PATCH policy documented (G) | ✅ Fixed | In `CHANGELOG.md`. |

## D. NPM package correctness

| Check | Status | Notes |
|-------|--------|-------|
| `ng-package.json` `lib.entryFile` correct | ✅ | `src/public-api.ts` |
| `@angular/*` in `peerDependencies` only | ✅ | `^19.0.0` (core/common/forms/cdk); only `tslib` in `dependencies` |
| `exports` / FESM path correct | ✅ Fixed | Removed the broken manual `exports["."]` override (pointed at `@infozech-ui.mjs`); ng-packagr now emits `deepak17112000-ui.mjs` and the dist `exports` resolve. `ng-update.packageGroup` corrected to `@deepak17112000/ui`. |
| `dist/` has esm2022 + fesm2022 + d.ts + package.json | ✅ | Verified after build |
| Tree-shakeable individual exports | ✅ | Each component separately exported from `public-api.ts`; ESM output |

## E. Consuming-project compatibility

| Check | Status | Notes |
|-------|--------|-------|
| README install works with standard npm | ✅ Fixed | Documented GitHub-Packages (`.npmrc` scope) **and** git-URL installs, pinned + latest. (Auth token is inherent to any private package.) |
| `angular.json` styles path resolves | ✅ | `node_modules/@deepak17112000/ui/styles/tokens.css` + `exports["./styles"]` |
| Theming needs no special webpack/sass config | ✅ | Pure CSS custom properties + `data-theme` |
| Pinned version truly locked | ✅ | Documented (package-lock pins until version changed) |
| `check-updates.sh` handles no-git / on-latest / timeout | ✅ Fixed | Added `scripts/check-updates.sh` with all three guards + confirm prompt |

## F. Accessibility — `iz-button`

| Check | Status | Notes |
|-------|--------|-------|
| Native `<button>` | ✅ | |
| `aria-disabled` mirrors `disabled` | ✅ | |
| Loading announced to AT | ✅ Fixed | Added `[attr.aria-busy]="loading()"`; loading also disables the button |
| Focus ring visible & token-based | ✅ Fixed | Removed blanket `outline: none`; added token `:focus-visible` outline. Sweep of all 27 other `outline:none` usages → each already had a visible token-based focus replacement |
| Enter & Space trigger click | ✅ | Native button |
| Variant contrast meets WCAG AA | ✅ | Brand `#204385` on white text ≈ 8:1 |
| Disabled-state contrast | ⚠️ | Disabled uses `opacity: 0.4`; acceptable but verify against the lightest background per WCAG if disabled text must remain legible |

## G. Breaking-change policy
✅ Documented in `CHANGELOG.md` (MAJOR = selector/input/output/token rename or peer-major bump; MINOR = new component/input/token; PATCH = style/a11y/perf fix).

---

## H. Summary

**Verification (this pass):**
- `ng build @deepak17112000/ui` → **clean** (0 errors, 0 warnings).
- `ng test @deepak17112000/ui` (ChromeHeadless) → **728 / 728 passing, 0 failing.**
  - The spec suite had **never compiled before** (pervasive `jest`-in-Jasmine and protected-member errors): 501 spec compile errors were fixed, then 31→0 runtime failures resolved.
  - Genuine component bugs fixed along the way: lifecycle-derived state (`otp-input`, `calendar`, `command-palette`) didn't react to signal inputs → converted to `effect()`/`computed()`; `iz-otp-input` `completed` never emitted (`string.includes('')` is always true) → fixed; `iz-pagination` emitted stale page values → fixed via `model()`.

**Counts:** ✅ **~38 Pass** · ⚠️ **2 Warnings** · ❌ **0 outstanding Fails** (all failures fixed).

**Warnings (non-blocking):**
1. Git tags vs `package.json` — repo not git-initialized here; tag `v1.0.0` on first push.
2. `iz-button` disabled `opacity: 0.4` — verify WCAG AA for disabled text if required.

**`iz-split-button` — RESOLVED:**
- Verified Figma node `9038:22335` directly via the **Figma REST API** (MCP tools never registered in-session). The node "Switch / Split Button" is a **segmented switch** (`COMPONENT_SET` "Button Group", State=Selected/Unselected × Size=Medium/Small) — already implemented 1:1 as `iz-button-group`. Added `iz-split-button` as an **alias selector** on `IzButtonGroupComponent` (no duplication) + an alias render test. Component count: **88 / 88**.

**Verdict:** ✅ **Library is production-ready** (create a `v1.0.0` git tag on first publish).

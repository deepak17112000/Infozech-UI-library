# `npm audit` on this project — what it means, what to do

**TL;DR:** A fresh Angular 19 app + `@deepak17112000/ui` reports ~25–35 `npm audit` findings, sometimes
1 *"critical"*. **This is expected and almost entirely harmless.** It is **not** caused by the design
system, and it does **not** mean your shipped app is insecure. **Never run `npm audit fix --force`.**

---

## The one number that actually matters

```bash
npm audit --omit=dev
```

This counts only packages that **ship to your users' browsers**. On a clean Angular 19 app it's a
handful of findings and **usually 0 critical**. The big scary number from plain `npm audit` is mostly
**build tools** — code that runs only on your machine / CI while compiling, and never reaches a browser.

| Command | What it counts | Typical result | Ships to users? |
|---|---|---|---|
| `npm audit` | everything, incl. build tools | ~25–35, maybe 1 critical | **No** — most of it is build-only |
| `npm audit --omit=dev` | only runtime / shipped code | a few, ~0 critical | Yes |

The *"critical"* is almost always **`tar`** (`GHSA-23hp-3jrh-7fpw`), used by npm **while installing
packages**. A website visitor cannot reach it — it's a build-machine concern, not a shipped-app risk.

## None of this comes from the design system

`@deepak17112000/ui` adds exactly **one** runtime dependency — `tslib` (no known vulnerabilities) — and
otherwise uses the Angular your app already has. It is **not the source of any of these findings.** The
build-tool findings belong to your app's own `@angular/cli` / `@angular-devkit/build-angular`.

## Why `npm audit fix --force` says "Angular 21" — and why you must not run it

When no fix exists inside your version range, npm's `--force` proposes the **newest major** (Angular 21).
Running it drags your app from Angular 19 → 21, which **breaks the build** and puts you out of sync with
every other Infozech project. **This whole stack stays on Angular 19 on purpose.**

## Safe playbook (Angular 19)

1. **See real shipped risk:** `npm audit --omit=dev` — this is the honest number to report/track.
2. **Apply in-range fixes only:** `npm audit fix`  ← **never** with `--force`.
3. **Pull the latest 19.x build-tool patches:**
   ```bash
   npm update @angular/cli @angular-devkit/build-angular
   ```
   Stays inside your `^19` ranges and clears any finding that **has** an Angular-19-compatible patch.
   (It will **not** clear advisories whose only fix is a newer major — that's expected, see step 4.)
4. **Accept the rest.** Some build-only advisories (e.g. `esbuild`, `vite`) have no fix within Angular
   19's dependency ranges. They are **dev-machine-only** and are accepted risk **until Infozech moves
   the entire stack to a newer Angular major together** — decided centrally, not per-project.

## What NOT to do

- ❌ `npm audit fix --force` — jumps Angular majors, breaks Angular 19.
- ❌ Manually bumping `@angular/*` to 20/21 in one project — desyncs the stack.
- ❌ Treating the plain `npm audit` headline as "shipped vulnerabilities" — use `--omit=dev`.

## Windows / PowerShell note

If `npm` is blocked by *"running scripts is disabled on this system"*, use `npm.cmd audit --omit=dev`
(and `npm.cmd install`, etc.), or run once:
```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

---

*The design system itself is audit-clean (ships only `tslib`). To raise a component request, or to
propose moving the whole stack to a newer Angular major:*
*https://github.com/deepak17112000/Infozech-UI-library*

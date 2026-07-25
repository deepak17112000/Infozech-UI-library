# Consumer template — drop these into a project that uses `@deepak17112000/ui`

Copy the contents of this folder into the **root** of your consuming Angular 19 project:

```
your-app/
├── CLAUDE.md                       ← the contract + one-time setup (small, always loaded)
├── SECURITY-AUDIT.md               ← how to read `npm audit` on Angular 19 (dev-only noise, safe fixes)
└── .claude/
    └── rules/
        ├── iz-components.md        ← component catalog / allowlist
        └── iz-styling.md           ← design-token & theming rules
```

- **`CLAUDE.md`** is intentionally small so it stays well under Claude Code's ~40 KB memory limit and
  loads every session. It carries the hard rules + setup and **points to** the two rules files.
- The **rules files** carry the bulky catalog/token reference. They declare `globs` frontmatter so a
  tool that supports path-scoped rules loads them only when you touch frontend / style files. The
  root `CLAUDE.md` also links them explicitly, so Claude Code will read them when doing UI work
  regardless of whether your version auto-applies `.claude/rules/`.

> If your Claude Code version does **not** auto-apply `.claude/rules/*.md`, either keep them (the
> `CLAUDE.md` pointer still makes Claude read them for UI work), or move the two files' content into a
> nested `src/CLAUDE.md` (loaded on demand when editing files under `src/`).

## Then, one-time in the project
1. `.npmrc` with the GitHub Packages registry + your `read:packages` token (see `CLAUDE.md`).
2. `npm install @deepak17112000/ui@^3.1.0`
3. Add **one line** to `angular.json` `styles`:
   `"node_modules/@deepak17112000/ui/styles/styles.css"` — ships tokens + base typography + the Inter
   font. Nothing to paste.

Full details are in `CLAUDE.md`.

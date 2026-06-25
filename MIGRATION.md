# @infozech/ui — Migration Guide

## How to upgrade a child project

```bash
ng update @infozech/ui
```

The `ng-update` schematic will automatically:
- Rename deprecated selectors and inputs in templates
- Fix broken imports
- Update renamed token references
- Add `// TODO:` comments for items requiring manual review

---

## v1.x → v2.x (Angular 19 → Angular 20)

> **Branch:** `v20.x` | **Release date:** TBD

### Breaking changes

| Component | Change | Auto-fixed |
|-----------|--------|-----------|
| — | — | — |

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

- [ ] Review all `// TODO: @infozech/ui migration` comments added by the schematic
- [ ] Re-test any custom CSS that overrides library component internals
- [ ] Verify dark-mode via `[data-theme="dark"]` still applies correctly
- [ ] Update Storybook to Storybook 9.x if not already on it

---

## v2.x → v3.x (Angular 20 → Angular 21)

> Template — fill when Angular 21 is released.

---

## Figma design system sync

When the Figma design system is updated, regenerate tokens:

1. Generate new Figma Personal Access Token with `file_variables:read` scope
2. Update `FIGMA_API_KEY` in `~/.claude/settings.json`
3. Run: `ng generate @infozech/ui:sync-tokens`
4. Review diff in `tokens.css` and `tokens.ts`
5. Bump `MINOR` version if tokens changed, `PATCH` if bug fix only
6. Update this file with token changes

---

## Version compatibility table

| `@infozech/ui` | Angular | Node | Status |
|---------------|---------|------|--------|
| `1.x` | 19.x | 18+ | Active |
| `2.x` | 20.x | 20+ | Future |
| `3.x` | 21.x | 20+ | Future |

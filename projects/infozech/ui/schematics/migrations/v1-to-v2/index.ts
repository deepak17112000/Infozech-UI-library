import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { visitAllHtmlFiles, replaceSelector, renameInput } from '../../utils/migration-utils';

/**
 * ng-update migration: @infozech/ui v1.x (Angular 19) → v2.x (Angular 20)
 * Run automatically via: ng update @infozech/ui
 */
export function migrateV1ToV2(): Rule {
  return (tree: Tree, context: SchematicContext) => {
    context.logger.info('[@infozech/ui] Running v1 → v2 migration...');

    visitAllHtmlFiles(tree, (filePath, content) => {
      let updated = content;

      // ── Selector renames ──────────────────────────────────
      // Example: updated = replaceSelector(updated, 'old-selector', 'new-selector');

      // ── Input renames ─────────────────────────────────────
      // Example: updated = renameInput(updated, 'iz-button', 'variant', 'appearance');

      // ── Token renames (if Figma variables changed) ────────
      // updated = updated.replace(/--iz-color-brand-/g, '--iz-color-primary-');

      if (updated !== content) {
        tree.overwrite(filePath, updated);
        context.logger.info(`  ✔ Updated ${filePath}`);
      }
    });

    context.logger.info('[@infozech/ui] Migration complete. Check TODO comments for manual fixes.');
    return tree;
  };
}

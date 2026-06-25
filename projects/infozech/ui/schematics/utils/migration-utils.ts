import { Tree } from '@angular-devkit/schematics';

/** Walk every .html file in the tree and call `visitor` with path + content. */
export function visitAllHtmlFiles(
  tree: Tree,
  visitor: (filePath: string, content: string) => void
): void {
  tree.visit((filePath) => {
    if (!filePath.endsWith('.html')) return;
    const content = tree.read(filePath)?.toString('utf-8');
    if (content) visitor(filePath, content);
  });
}

/** Replace all occurrences of an element selector in HTML. */
export function replaceSelector(html: string, from: string, to: string): string {
  const open  = new RegExp(`<${from}(\\s|>)`, 'g');
  const close = new RegExp(`</${from}>`, 'g');
  return html.replace(open, `<${to}$1`).replace(close, `</${to}>`);
}

/** Rename an @Input() binding on a specific element selector. */
export function renameInput(
  html: string,
  selector: string,
  fromInput: string,
  toInput: string
): string {
  // Matches <selector ... [fromInput]="..." fromInput="..." or (fromInput)="..."
  const pattern = new RegExp(
    `(<${selector}[^>]*?)\\[?${fromInput}\\]?(=)`,
    'g'
  );
  return html.replace(pattern, (_, prefix, eq) => `${prefix}[${toInput}]${eq}`);
}

/** Flag a manual intervention point with a TODO comment. */
export function addTodo(html: string, selector: string, message: string): string {
  return html.replace(
    new RegExp(`(<${selector}[^>]*>)`, 'g'),
    `<!-- TODO: @infozech/ui migration — ${message} -->$1`
  );
}

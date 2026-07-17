import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input,
  model,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/**
 * TreeView component — recursive expandable/collapsible tree.
 *
 * Figma: node 9009:16909 | Selector: iz-tree-view
 *
 * @example
 * <iz-tree-view [nodes]="tree" [selectedId]="selected" (selectedChange)="onSelect($event)" />
 */

export interface TreeNode {
  id: string;
  label: string;
  icon?: IzIconName;
  children?: TreeNode[];
  disabled?: boolean;
}

@Component({
  selector: 'iz-tree-view',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="iz-tree" role="tree" [attr.aria-label]="'Tree view'">
      @for (node of nodes(); track node.id) {
        <ng-container *ngTemplateOutlet="treeNodeTpl; context: { node: node, depth: 0 }" />
      }
    </ul>

    <ng-template #treeNodeTpl let-node="node" let-depth="depth">
      <li
        class="iz-tree__item"
        [class.iz-tree__item--disabled]="node.disabled"
        role="treeitem"
        [attr.aria-expanded]="hasChildren(node) ? isExpanded(node.id) : null"
        [attr.aria-selected]="node.id === selectedId()"
        [attr.aria-disabled]="node.disabled || null"
        [style.--depth]="depth"
      >
        <div
          class="iz-tree__row"
          [class.iz-tree__row--selected]="node.id === selectedId()"
          [class.iz-tree__row--disabled]="node.disabled"
          (click)="onRowClick(node)"
          (keydown.enter)="onRowClick(node)"
          (keydown.space)="onRowClick(node)"
          [tabindex]="node.disabled ? -1 : 0"
        >
          <span class="iz-tree__indent" [style.width.px]="depth * 16"></span>

          @if (hasChildren(node)) {
            <button
              class="iz-tree__toggle"
              type="button"
              [attr.aria-label]="isExpanded(node.id) ? 'Collapse' : 'Expand'"
              (click)="onToggle(node, $event)"
              [tabindex]="-1"
            >
              <span
                class="iz-tree__chevron"
                [class.iz-tree__chevron--open]="isExpanded(node.id)"
                aria-hidden="true"
              >
                <iz-icon name="chevron-right" [size]="16" />
              </span>
            </button>
          } @else {
            <span class="iz-tree__toggle iz-tree__toggle--leaf" aria-hidden="true"></span>
          }

          @if (node.icon) {
            <span class="iz-tree__icon" aria-hidden="true"><iz-icon [name]="node.icon" [size]="16" /></span>
          }

          <span class="iz-tree__label">{{ node.label }}</span>
        </div>

        @if (hasChildren(node) && isExpanded(node.id)) {
          <ul class="iz-tree__children" role="group">
            @for (child of node.children; track child.id) {
              <ng-container *ngTemplateOutlet="treeNodeTpl; context: { node: child, depth: depth + 1 }" />
            }
          </ul>
        }
      </li>
    </ng-template>
  `,
  styleUrl: './iz-tree-view.component.css',
})
export class IzTreeViewComponent {
  private readonly cdr = inject(ChangeDetectorRef);

  /** Tree data nodes. */
  readonly nodes = input<TreeNode[]>([]);

  /** IDs of currently expanded nodes. */
  readonly expandedIds = model<string[]>([]);

  /** Currently selected node ID. */
  readonly selectedId = model('');

  /** Emits the selected node ID when a node is clicked. */
  readonly selectedChange = output<string>();

  /** Emits the updated expanded IDs array when a node is toggled. */
  readonly expandedChange = output<string[]>();

  protected hasChildren(node: TreeNode): boolean {
    return Array.isArray(node.children) && node.children.length > 0;
  }

  protected isExpanded(id: string): boolean {
    return this.expandedIds().includes(id);
  }

  protected onToggle(node: TreeNode, event: MouseEvent): void {
    event.stopPropagation();
    if (node.disabled) return;

    const current = [...this.expandedIds()];
    const idx = current.indexOf(node.id);
    if (idx >= 0) {
      current.splice(idx, 1);
    } else {
      current.push(node.id);
    }
    this.expandedIds.set(current);
    this.expandedChange.emit(current);
    this.cdr.markForCheck();
  }

  protected onRowClick(node: TreeNode): void {
    if (node.disabled) return;

    if (this.hasChildren(node)) {
      const current = [...this.expandedIds()];
      const idx = current.indexOf(node.id);
      if (idx >= 0) {
        current.splice(idx, 1);
      } else {
        current.push(node.id);
      }
      this.expandedIds.set(current);
      this.expandedChange.emit(current);
    }

    this.selectedId.set(node.id);
    this.selectedChange.emit(node.id);
    this.cdr.markForCheck();
  }
}

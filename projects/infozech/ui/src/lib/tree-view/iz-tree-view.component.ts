import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';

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
  icon?: string;
  children?: TreeNode[];
  disabled?: boolean;
}

@Component({
  selector: 'iz-tree-view',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="iz-tree" role="tree" [attr.aria-label]="'Tree view'">
      @for (node of nodes; track node.id) {
        <ng-container *ngTemplateOutlet="treeNodeTpl; context: { node: node, depth: 0 }" />
      }
    </ul>

    <ng-template #treeNodeTpl let-node="node" let-depth="depth">
      <li
        class="iz-tree__item"
        [class.iz-tree__item--disabled]="node.disabled"
        role="treeitem"
        [attr.aria-expanded]="hasChildren(node) ? isExpanded(node.id) : null"
        [attr.aria-selected]="node.id === selectedId"
        [attr.aria-disabled]="node.disabled || null"
        [style.--depth]="depth"
      >
        <div
          class="iz-tree__row"
          [class.iz-tree__row--selected]="node.id === selectedId"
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
              <svg
                class="iz-tree__chevron"
                [class.iz-tree__chevron--open]="isExpanded(node.id)"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          } @else {
            <span class="iz-tree__toggle iz-tree__toggle--leaf" aria-hidden="true"></span>
          }

          @if (node.icon) {
            <span class="iz-tree__icon" aria-hidden="true">{{ node.icon }}</span>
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
  @Input() nodes: TreeNode[] = [];

  /** IDs of currently expanded nodes. */
  @Input() expandedIds: string[] = [];

  /** Currently selected node ID. */
  @Input() selectedId = '';

  /** Emits the selected node ID when a node is clicked. */
  @Output() readonly selectedChange = new EventEmitter<string>();

  /** Emits the updated expanded IDs array when a node is toggled. */
  @Output() readonly expandedChange = new EventEmitter<string[]>();

  protected hasChildren(node: TreeNode): boolean {
    return Array.isArray(node.children) && node.children.length > 0;
  }

  protected isExpanded(id: string): boolean {
    return this.expandedIds.includes(id);
  }

  protected onToggle(node: TreeNode, event: MouseEvent): void {
    event.stopPropagation();
    if (node.disabled) return;

    const current = [...this.expandedIds];
    const idx = current.indexOf(node.id);
    if (idx >= 0) {
      current.splice(idx, 1);
    } else {
      current.push(node.id);
    }
    this.expandedIds = current;
    this.expandedChange.emit(current);
    this.cdr.markForCheck();
  }

  protected onRowClick(node: TreeNode): void {
    if (node.disabled) return;

    if (this.hasChildren(node)) {
      const current = [...this.expandedIds];
      const idx = current.indexOf(node.id);
      if (idx >= 0) {
        current.splice(idx, 1);
      } else {
        current.push(node.id);
      }
      this.expandedIds = current;
      this.expandedChange.emit(current);
    }

    this.selectedId = node.id;
    this.selectedChange.emit(node.id);
    this.cdr.markForCheck();
  }
}

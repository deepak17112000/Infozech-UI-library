import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Context Menu — right-click activated menu positioned at the cursor.
 *
 * Figma: node 9009:16890 | Selector: iz-context-menu
 * Annotation: Appears on contextmenu event on the host element. Renders at
 * the mouse cursor position. Supports icons, shortcuts, dividers, and
 * disabled states.
 *
 * @example
 * <iz-context-menu [items]="contextActions">
 *   <div>Right-click me</div>
 * </iz-context-menu>
 */

export interface IzContextMenuItem {
  label: string;
  icon?: string;
  shortcut?: string;
  divider?: boolean;
  disabled?: boolean;
  fn: () => void;
}

@Component({
  selector: 'iz-context-menu',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-context-host">
      <ng-content />

      @if (isOpen) {
        <div
          class="iz-context-menu"
          role="menu"
          [attr.aria-label]="ariaLabel"
          [style.top.px]="menuY"
          [style.left.px]="menuX"
        >
          @for (item of items; track item.label; let i = $index) {
            @if (item.divider && i > 0) {
              <div class="iz-context-menu__divider" role="separator" aria-hidden="true"></div>
            }
            <button
              class="iz-context-menu__item"
              role="menuitem"
              [class.iz-context-menu__item--disabled]="item.disabled"
              [disabled]="item.disabled || null"
              [attr.aria-disabled]="item.disabled || null"
              (click)="onItemClick(item)"
            >
              @if (item.icon) {
                <span class="iz-context-menu__item-icon" aria-hidden="true">
                  <i class="iz-icon">{{ item.icon }}</i>
                </span>
              }
              <span class="iz-context-menu__item-label">{{ item.label }}</span>
              @if (item.shortcut) {
                <span
                  class="iz-context-menu__item-shortcut"
                  [attr.aria-label]="'keyboard shortcut ' + item.shortcut"
                >
                  {{ item.shortcut }}
                </span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './iz-context-menu.component.css',
})
export class IzContextMenuComponent {
  /** List of context menu items. */
  @Input() items: IzContextMenuItem[] = [];

  /** Accessible label for the menu panel. */
  @Input() ariaLabel = 'Context menu';

  /** Emits when an item is selected. */
  @Output() readonly itemSelected = new EventEmitter<IzContextMenuItem>();

  protected isOpen = false;
  protected menuX = 0;
  protected menuY = 0;

  constructor(private _el: ElementRef<HTMLElement>) {}

  @HostListener('contextmenu', ['$event'])
  onContextMenu(event: MouseEvent): void {
    event.preventDefault();
    const hostRect = this._el.nativeElement.getBoundingClientRect();
    this.menuX = event.clientX - hostRect.left;
    this.menuY = event.clientY - hostRect.top;
    this.isOpen = true;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this._el.nativeElement.contains(event.target as Node)) {
      this.isOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isOpen = false;
  }

  @HostListener('document:contextmenu', ['$event'])
  onDocumentContextMenu(event: MouseEvent): void {
    if (!this._el.nativeElement.contains(event.target as Node)) {
      this.isOpen = false;
    }
  }

  protected onItemClick(item: IzContextMenuItem): void {
    if (item.disabled) return;
    item.fn();
    this.isOpen = false;
    this.itemSelected.emit(item);
  }
}

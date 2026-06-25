import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Dropdown Menu — contextual action list anchored below a trigger.
 *
 * Figma: node 9009:16889 | Selector: iz-dropdown-menu
 * Annotation: Dropdown list with icons, keyboard shortcuts, dividers, and
 * disabled states. Trigger provided via ng-content slot.
 *
 * @example
 * <iz-dropdown-menu [items]="actions" [(open)]="menuOpen">
 *   <button trigger>Options</button>
 * </iz-dropdown-menu>
 */

export interface IzDropdownMenuItem {
  label: string;
  icon?: string;
  shortcut?: string;
  divider?: boolean;
  disabled?: boolean;
  fn: () => void;
}

@Component({
  selector: 'iz-dropdown-menu',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-dropdown" [class.iz-dropdown--open]="open">
      <!-- Trigger slot -->
      <div
        class="iz-dropdown__trigger"
        (click)="toggleMenu()"
        [attr.aria-expanded]="open"
        [attr.aria-haspopup]="'menu'"
      >
        <ng-content select="[trigger]" />
      </div>

      <!-- Menu panel -->
      @if (open) {
        <div
          class="iz-dropdown__panel"
          role="menu"
          [attr.aria-label]="ariaLabel"
        >
          @for (item of items; track item.label; let i = $index) {
            @if (item.divider && i > 0) {
              <div class="iz-dropdown__divider" role="separator" aria-hidden="true"></div>
            }
            <button
              class="iz-dropdown__item"
              role="menuitem"
              [class.iz-dropdown__item--disabled]="item.disabled"
              [disabled]="item.disabled || null"
              [attr.aria-disabled]="item.disabled || null"
              (click)="onItemClick(item)"
            >
              @if (item.icon) {
                <span class="iz-dropdown__item-icon" aria-hidden="true">
                  <i class="iz-icon">{{ item.icon }}</i>
                </span>
              }
              <span class="iz-dropdown__item-label">{{ item.label }}</span>
              @if (item.shortcut) {
                <span class="iz-dropdown__item-shortcut" [attr.aria-label]="'keyboard shortcut ' + item.shortcut">
                  {{ item.shortcut }}
                </span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './iz-dropdown-menu.component.css',
})
export class IzDropdownMenuComponent {
  /** List of menu items. Items with divider:true render a separator before them. */
  @Input() items: IzDropdownMenuItem[] = [];

  /** Controls the open/closed state of the menu. Supports two-way binding. */
  @Input({ transform: booleanAttribute }) open = false;

  /** Accessible label for the menu panel. */
  @Input() ariaLabel = 'Options menu';

  /** Emits the new open state; supports [(open)] two-way binding. */
  @Output() readonly openChange = new EventEmitter<boolean>();

  constructor(private _el: ElementRef<HTMLElement>) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this._el.nativeElement.contains(event.target as Node) && this.open) {
      this._setOpen(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this._setOpen(false);
    }
  }

  protected toggleMenu(): void {
    this._setOpen(!this.open);
  }

  protected onItemClick(item: IzDropdownMenuItem): void {
    if (item.disabled) return;
    item.fn();
    this._setOpen(false);
  }

  private _setOpen(value: boolean): void {
    this.open = value;
    this.openChange.emit(value);
  }
}

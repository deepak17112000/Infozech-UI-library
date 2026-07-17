import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/**
 * Mega Menu — full-width multi-column navigation dropdown.
 *
 * Figma: node 9009:16888 | Selector: iz-mega-menu
 * Annotation: Full-width dropdown with multiple columns, section headings,
 * icon-enhanced items, and optional descriptions. Opens on trigger hover/click.
 *
 * @example
 * <iz-mega-menu [sections]="navSections">
 *   <button trigger>Products</button>
 * </iz-mega-menu>
 */

export interface IzMegaMenuItem {
  label: string;
  route: string;
  icon?: IzIconName;
  description?: string;
}

export interface IzMegaMenuSection {
  title: string;
  items: IzMegaMenuItem[];
}

@Component({
  selector: 'iz-mega-menu',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-mega-menu" [class.iz-mega-menu--open]="isOpen">
      <!-- Trigger slot -->
      <div
        class="iz-mega-menu__trigger"
        (click)="toggleMenu()"
        (mouseenter)="onTriggerEnter()"
        (mouseleave)="onTriggerLeave()"
        [attr.aria-expanded]="isOpen"
        [attr.aria-haspopup]="'true'"
      >
        <ng-content select="[trigger]" />
      </div>

      <!-- Dropdown panel -->
      @if (isOpen) {
        <div
          class="iz-mega-menu__panel"
          role="menu"
          [attr.aria-label]="ariaLabel()"
          (mouseenter)="onPanelEnter()"
          (mouseleave)="onPanelLeave()"
        >
          <div class="iz-mega-menu__columns">
            @for (section of sections(); track section.title) {
              <div class="iz-mega-menu__column">
                <p class="iz-mega-menu__section-title">{{ section.title }}</p>
                <ul class="iz-mega-menu__list" role="none">
                  @for (item of section.items; track item.route) {
                    <li role="none">
                      <a
                        class="iz-mega-menu__item"
                        role="menuitem"
                        [attr.href]="item.route"
                        (click)="onItemClick(item, $event)"
                      >
                        @if (item.icon) {
                          <span class="iz-mega-menu__item-icon" aria-hidden="true">
                            <iz-icon [name]="item.icon" [size]="18" />
                          </span>
                        }
                        <span class="iz-mega-menu__item-content">
                          <span class="iz-mega-menu__item-label">{{ item.label }}</span>
                          @if (item.description) {
                            <span class="iz-mega-menu__item-desc">{{ item.description }}</span>
                          }
                        </span>
                      </a>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-mega-menu.component.css',
})
export class IzMegaMenuComponent {
  /** Navigation sections, each with a title and list of items. */
  readonly sections = input<IzMegaMenuSection[]>([]);

  /** Whether the menu opens on hover in addition to click. */
  readonly openOnHover = input(true, { transform: booleanAttribute });

  /** Accessible label for the menu panel. */
  readonly ariaLabel = input('Navigation menu');

  /** Emits when a menu item is clicked, with the item data. */
  readonly itemSelected = output<IzMegaMenuItem>();

  /** Emits when the open state changes. */
  readonly openChange = output<boolean>();

  protected isOpen = false;

  private _hoverTimer: ReturnType<typeof setTimeout> | null = null;
  private _insidePanel = false;
  private _insideTrigger = false;

  constructor(private _el: ElementRef<HTMLElement>) {}

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this._el.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  protected toggleMenu(): void {
    this.isOpen ? this.close() : this.open();
  }

  protected onTriggerEnter(): void {
    this._insideTrigger = true;
    if (this.openOnHover()) {
      this.open();
    }
  }

  protected onTriggerLeave(): void {
    this._insideTrigger = false;
    if (this.openOnHover()) {
      this._scheduleClose();
    }
  }

  protected onPanelEnter(): void {
    this._insidePanel = true;
    if (this._hoverTimer !== null) {
      clearTimeout(this._hoverTimer);
      this._hoverTimer = null;
    }
  }

  protected onPanelLeave(): void {
    this._insidePanel = false;
    if (this.openOnHover()) {
      this._scheduleClose();
    }
  }

  protected onItemClick(item: IzMegaMenuItem, event: MouseEvent): void {
    event.preventDefault();
    this.itemSelected.emit(item);
    this.close();
  }

  private open(): void {
    if (!this.isOpen) {
      this.isOpen = true;
      this.openChange.emit(true);
    }
  }

  private close(): void {
    if (this.isOpen) {
      this.isOpen = false;
      this.openChange.emit(false);
    }
  }

  private _scheduleClose(): void {
    this._hoverTimer = setTimeout(() => {
      if (!this._insidePanel && !this._insideTrigger) {
        this.close();
      }
    }, 150);
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Horizontal tabs component with underline indicator.
 *
 * Figma: node 9009:16893 | Selector: iz-tabs
 * Supports icons, badges, and disabled states per tab.
 *
 * @example
 * <iz-tabs [tabs]="tabs" [value]="activeTab" (valueChange)="activeTab=$event" />
 */

export interface IzTab {
  label: string;
  value: string;
  icon?: string;
  badge?: string;
  disabled?: boolean;
}

@Component({
  selector: 'iz-tabs',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-tabs" role="tablist" aria-orientation="horizontal">
      @for (tab of tabs; track tab.value) {
        <button
          class="iz-tabs__tab"
          role="tab"
          [class.iz-tabs__tab--active]="tab.value === value"
          [class.iz-tabs__tab--disabled]="tab.disabled"
          [attr.aria-selected]="tab.value === value"
          [attr.aria-disabled]="tab.disabled || null"
          [disabled]="tab.disabled || null"
          [tabindex]="tab.value === value ? 0 : -1"
          (click)="select(tab)"
          (keydown.enter)="select(tab)"
          (keydown.space)="select(tab)"
        >
          @if (tab.icon) {
            <span class="iz-tabs__icon" aria-hidden="true">
              <i class="iz-icon">{{ tab.icon }}</i>
            </span>
          }
          <span class="iz-tabs__label">{{ tab.label }}</span>
          @if (tab.badge) {
            <span class="iz-tabs__badge" [attr.aria-label]="'(' + tab.badge + ')'">{{ tab.badge }}</span>
          }
        </button>
      }
    </div>
  `,
  styleUrl: './iz-tabs.component.css',
})
export class IzTabsComponent {
  /** Tab definitions. */
  @Input() tabs: IzTab[] = [];

  /** Currently active tab value. */
  @Input() value = '';

  /** Emits the value of the newly selected tab. */
  @Output() readonly valueChange = new EventEmitter<string>();

  protected select(tab: IzTab): void {
    if (!tab.disabled && tab.value !== this.value) {
      this.value = tab.value;
      this.valueChange.emit(tab.value);
    }
  }
}

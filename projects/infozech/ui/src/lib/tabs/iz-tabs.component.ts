import {
  ChangeDetectionStrategy,
  Component,
  input,
  model
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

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
  icon?: IzIconName;
  badge?: string;
  disabled?: boolean;
}

@Component({
  selector: 'iz-tabs',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-tabs" role="tablist" aria-orientation="horizontal">
      @for (tab of tabs(); track tab.value) {
        <button
          class="iz-tabs__tab"
          role="tab"
          [class.iz-tabs__tab--active]="tab.value === value()"
          [class.iz-tabs__tab--disabled]="tab.disabled"
          [attr.aria-selected]="tab.value === value()"
          [attr.aria-disabled]="tab.disabled || null"
          [disabled]="tab.disabled || null"
          [tabindex]="tab.value === value() ? 0 : -1"
          (click)="select(tab)"
          (keydown.enter)="select(tab)"
          (keydown.space)="select(tab)"
        >
          @if (tab.icon) {
            <span class="iz-tabs__icon" aria-hidden="true">
              <iz-icon [name]="tab.icon" [size]="16" />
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
  readonly tabs = input<IzTab[]>([]);

  /** Currently active tab value. */
  readonly value = model('');
  // valueChange removed — model() auto-emits `valueChange` with the new value.

  protected select(tab: IzTab): void {
    if (!tab.disabled && tab.value !== this.value()) {
      this.value.set(tab.value);
    }
  }
}

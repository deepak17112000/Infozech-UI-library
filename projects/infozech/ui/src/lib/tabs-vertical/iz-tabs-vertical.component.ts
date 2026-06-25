import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Vertical tabs component with left-side indicator.
 *
 * Figma: node 9009:16894 | Selector: iz-tabs-vertical
 * Tabs are stacked vertically on the left, content area on the right.
 *
 * @example
 * <iz-tabs-vertical [tabs]="tabs" [value]="activeTab" (valueChange)="activeTab=$event" />
 */

export interface IzVerticalTab {
  label: string;
  value: string;
  icon?: string;
  badge?: string;
  disabled?: boolean;
}

@Component({
  selector: 'iz-tabs-vertical',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-tabs-v" role="tablist" aria-orientation="vertical">
      @for (tab of tabs; track tab.value) {
        <button
          class="iz-tabs-v__tab"
          role="tab"
          [class.iz-tabs-v__tab--active]="tab.value === value"
          [class.iz-tabs-v__tab--disabled]="tab.disabled"
          [attr.aria-selected]="tab.value === value"
          [attr.aria-disabled]="tab.disabled || null"
          [disabled]="tab.disabled || null"
          [tabindex]="tab.value === value ? 0 : -1"
          (click)="select(tab)"
          (keydown.enter)="select(tab)"
          (keydown.space)="select(tab)"
        >
          @if (tab.icon) {
            <span class="iz-tabs-v__icon" aria-hidden="true">
              <i class="iz-icon">{{ tab.icon }}</i>
            </span>
          }
          <span class="iz-tabs-v__label">{{ tab.label }}</span>
          @if (tab.badge) {
            <span class="iz-tabs-v__badge" [attr.aria-label]="'(' + tab.badge + ')'">{{ tab.badge }}</span>
          }
        </button>
      }
    </div>
  `,
  styleUrl: './iz-tabs-vertical.component.css',
})
export class IzTabsVerticalComponent {
  /** Tab definitions. */
  @Input() tabs: IzVerticalTab[] = [];

  /** Currently active tab value. */
  @Input() value = '';

  /** Emits the value of the newly selected tab. */
  @Output() readonly valueChange = new EventEmitter<string>();

  protected select(tab: IzVerticalTab): void {
    if (!tab.disabled && tab.value !== this.value) {
      this.value = tab.value;
      this.valueChange.emit(tab.value);
    }
  }
}

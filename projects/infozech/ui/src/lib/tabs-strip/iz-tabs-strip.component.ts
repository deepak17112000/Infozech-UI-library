import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Horizontal pill/tab strip navigation.
 *
 * Selector: iz-tabs-strip
 *
 * @example
 * <iz-tabs-strip [tabs]="tabs" [value]="activeTab" (valueChange)="activeTab = $event" />
 */

export interface TabItem {
  label: string;
  value: string;
  icon?: string;
  badge?: string;
  disabled?: boolean;
}

@Component({
  selector: 'iz-tabs-strip',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-tabs-strip"
      [class.iz-tabs-strip--full-width]="fullWidth"
      role="tablist"
      [attr.aria-label]="ariaLabel || 'Tab navigation'"
    >
      @for (tab of tabs; track tab.value) {
        <button
          class="iz-tabs-strip__tab"
          [class.iz-tabs-strip__tab--active]="tab.value === value"
          [class.iz-tabs-strip__tab--disabled]="tab.disabled"
          role="tab"
          type="button"
          [attr.aria-selected]="tab.value === value"
          [attr.aria-disabled]="tab.disabled || false"
          [attr.aria-controls]="'panel-' + tab.value"
          [attr.id]="'tab-' + tab.value"
          [disabled]="tab.disabled || null"
          (click)="selectTab(tab)"
          (keydown.enter)="selectTab(tab)"
          (keydown.space)="selectTab(tab)"
        >
          @if (tab.icon) {
            <span class="iz-tabs-strip__icon" aria-hidden="true">{{ tab.icon }}</span>
          }
          <span class="iz-tabs-strip__label">{{ tab.label }}</span>
          @if (tab.badge) {
            <span
              class="iz-tabs-strip__badge"
              [class.iz-tabs-strip__badge--active]="tab.value === value"
              [attr.aria-label]="tab.badge + ' items'"
            >
              {{ tab.badge }}
            </span>
          }
        </button>
      }
    </div>
  `,
  styleUrl: './iz-tabs-strip.component.css',
})
export class IzTabsStripComponent {
  /** Array of tab definitions. */
  @Input() tabs: TabItem[] = [];

  /** Currently selected tab value. */
  @Input() value = '';

  /** Whether tabs stretch to fill the available width. */
  @Input({ transform: booleanAttribute }) fullWidth = false;

  /** Accessible label for the tablist container. */
  @Input() ariaLabel = '';

  /** Emits the value of the newly selected tab. */
  @Output() readonly valueChange = new EventEmitter<string>();

  selectTab(tab: TabItem): void {
    if (tab.disabled || tab.value === this.value) {
      return;
    }
    this.valueChange.emit(tab.value);
  }
}

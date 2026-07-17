import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/**
 * Tabs Strip — Figma node `9065:3053`. A horizontal **underline** tab strip (active tab marked by a
 * navy underline over a full-width bottom border) or, with `orientation="vertical"`, **side tabs**
 * (active tab gets a left accent bar + subtle fill) — both supporting per-tab icons and count badges.
 *
 * Selector: iz-tabs-strip
 *
 * @example
 * <iz-tabs-strip [tabs]="tabs" [value]="activeTab" (valueChange)="activeTab = $event" />
 * <iz-tabs-strip orientation="vertical" [tabs]="tabs" [value]="active" (valueChange)="active = $event" />
 */

export interface TabItem {
  label: string;
  value: string;
  icon?: IzIconName;
  badge?: string;
  disabled?: boolean;
}

@Component({
  selector: 'iz-tabs-strip',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-tabs-strip"
      [class]="'iz-tabs-strip--' + orientation()"
      [class.iz-tabs-strip--full-width]="fullWidth()"
      role="tablist"
      [attr.aria-orientation]="orientation()"
      [attr.aria-label]="ariaLabel() || 'Tab navigation'"
    >
      @for (tab of tabs(); track tab.value) {
        <button
          class="iz-tabs-strip__tab"
          [class.iz-tabs-strip__tab--active]="tab.value === value()"
          [class.iz-tabs-strip__tab--disabled]="tab.disabled"
          role="tab"
          type="button"
          [attr.aria-selected]="tab.value === value()"
          [attr.aria-disabled]="tab.disabled || false"
          [attr.aria-controls]="'panel-' + tab.value"
          [attr.id]="'tab-' + tab.value"
          [disabled]="tab.disabled || null"
          (click)="selectTab(tab)"
          (keydown.enter)="selectTab(tab)"
          (keydown.space)="selectTab(tab)"
        >
          @if (tab.icon) {
            <span class="iz-tabs-strip__icon" aria-hidden="true"><iz-icon [name]="tab.icon" [size]="16" /></span>
          }
          <span class="iz-tabs-strip__label">{{ tab.label }}</span>
          @if (tab.badge) {
            <span
              class="iz-tabs-strip__badge"
              [class.iz-tabs-strip__badge--active]="tab.value === value()"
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
  readonly tabs = input<TabItem[]>([]);

  /** Currently selected tab value. */
  readonly value = input('');

  /** Whether tabs stretch to fill the available width. */
  readonly fullWidth = input(false, { transform: booleanAttribute });

  /** Layout — 'horizontal' (underline strip) or 'vertical' (side tabs with count badges). */
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  /** Accessible label for the tablist container. */
  readonly ariaLabel = input('');

  /** Emits the value of the newly selected tab. */
  readonly valueChange = output<string>();

  selectTab(tab: TabItem): void {
    if (tab.disabled || tab.value === this.value()) {
      return;
    }
    this.valueChange.emit(tab.value);
  }
}

import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * DescriptionList component — label/value pair display with optional copy.
 *
 * Figma: node 9009:16913 | Selector: iz-description-list
 *
 * @example
 * <iz-description-list [items]="details" layout="horizontal" [columns]="2" />
 */

export type DescriptionListLayout = 'horizontal' | 'vertical';

export interface DescriptionListItem {
  label: string;
  value: string | number;
  copyable?: boolean;
}

@Component({
  selector: 'iz-description-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dl
      class="iz-description-list"
      [class.iz-description-list--horizontal]="layout === 'horizontal'"
      [class.iz-description-list--vertical]="layout === 'vertical'"
      [style.--iz-dl-columns]="columns"
    >
      @for (item of items; track item.label) {
        <div class="iz-description-list__item">
          <dt class="iz-description-list__label">{{ item.label }}</dt>
          <dd class="iz-description-list__value">
            <span class="iz-description-list__value-text">{{ item.value }}</span>
            @if (item.copyable) {
              <button
                class="iz-description-list__copy-btn"
                type="button"
                [attr.aria-label]="'Copy ' + item.label"
                [class.iz-description-list__copy-btn--copied]="copiedLabel === item.label"
                (click)="copyValue(item)"
              >
                @if (copiedLabel === item.label) {
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7L5.5 10.5L12 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                } @else {
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="5" y="1" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.25"/>
                    <path d="M9 9V11.5C9 12.052 8.552 12.5 8 12.5H2C1.448 12.5 1 12.052 1 11.5V5.5C1 4.948 1.448 4.5 2 4.5H4.5" stroke="currentColor" stroke-width="1.25"/>
                  </svg>
                }
              </button>
            }
          </dd>
        </div>
      }
    </dl>
  `,
  styleUrl: './iz-description-list.component.css',
})
export class IzDescriptionListComponent {
  private readonly cdr = inject(ChangeDetectorRef);

  /** List of label/value pairs. */
  @Input() items: DescriptionListItem[] = [];

  /** Whether items flow horizontally or vertically. */
  @Input() layout: DescriptionListLayout = 'horizontal';

  /** Number of columns in horizontal layout. */
  @Input() columns = 2;

  protected copiedLabel: string | null = null;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  protected copyValue(item: DescriptionListItem): void {
    const text = String(item.value);
    navigator.clipboard.writeText(text).then(() => {
      this.copiedLabel = item.label;
      this.cdr.markForCheck();

      if (this.copyTimer !== null) {
        clearTimeout(this.copyTimer);
      }
      this.copyTimer = setTimeout(() => {
        this.copiedLabel = null;
        this.cdr.markForCheck();
      }, 2000);
    });
  }
}

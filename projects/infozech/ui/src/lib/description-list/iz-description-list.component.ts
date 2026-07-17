import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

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
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dl
      class="iz-description-list"
      [class.iz-description-list--horizontal]="layout() === 'horizontal'"
      [class.iz-description-list--vertical]="layout() === 'vertical'"
      [style.--iz-dl-columns]="columns()"
    >
      @for (item of items(); track item.label) {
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
                  <iz-icon name="check" [size]="14" />
                } @else {
                  <iz-icon name="copy" [size]="14" />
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
  readonly items = input<DescriptionListItem[]>([]);

  /** Whether items flow horizontally or vertically. */
  readonly layout = input<DescriptionListLayout>('horizontal');

  /** Number of columns in horizontal layout. */
  readonly columns = input(2);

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

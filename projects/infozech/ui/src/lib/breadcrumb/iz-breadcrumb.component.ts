import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Breadcrumb navigation component.
 *
 * Figma: node 9009:16892 | Selector: iz-breadcrumb
 * Shows ordered navigation trail; collapses middle items when maxVisible > 0.
 *
 * @example
 * <iz-breadcrumb [items]="crumbs" separator="/" [maxVisible]="4" />
 */

export interface IzBreadcrumbItem {
  label: string;
  route?: string;
}

@Component({
  selector: 'iz-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="iz-breadcrumb" aria-label="Breadcrumb">
      <ol class="iz-breadcrumb__list" role="list">
        @for (item of visibleItems(); track item.label + $index; let last = $last; let i = $index) {
          @if (item.ellipsis) {
            <li class="iz-breadcrumb__item iz-breadcrumb__item--ellipsis">
              <span
                class="iz-breadcrumb__ellipsis"
                role="button"
                tabindex="0"
                aria-label="Show hidden breadcrumbs"
                (click)="expand()"
                (keydown.enter)="expand()"
                (keydown.space)="expand()"
              >…</span>
              <span class="iz-breadcrumb__separator" aria-hidden="true">
                @if (separator()) { {{ separator() }} } @else { <iz-icon name="chevron-right" [size]="14" /> }
              </span>
            </li>
          } @else {
            <li class="iz-breadcrumb__item" [attr.aria-current]="last ? 'page' : null">
              @if (item.route && !last) {
                <a class="iz-breadcrumb__link" [routerLink]="item.route">{{ item.label }}</a>
              } @else {
                <span class="iz-breadcrumb__text" [class.iz-breadcrumb__text--current]="last">{{ item.label }}</span>
              }
              @if (!last) {
                <span class="iz-breadcrumb__separator" aria-hidden="true">
                  @if (separator()) { {{ separator() }} } @else { <iz-icon name="chevron-right" [size]="14" /> }
                </span>
              }
            </li>
          }
        }
      </ol>
    </nav>
  `,
  styleUrl: './iz-breadcrumb.component.css',
})
export class IzBreadcrumbComponent {
  /** Breadcrumb trail items in order. */
  readonly items = input<IzBreadcrumbItem[]>([]);

  /** Separator between items. Empty (default) renders the Figma chevron icon;
   *  pass a string (e.g. '/') to use a text separator instead. */
  readonly separator = input('');

  /**
   * Maximum number of items to show before collapsing.
   * 0 = show all. When collapsing, first and last are always visible.
   */
  readonly maxVisible = input(0);

  private readonly expanded = signal(false);

  protected readonly visibleItems = computed(() => {
    const all = this.items();
    const max = this.maxVisible();

    if (!max || max <= 0 || all.length <= max || this.expanded()) {
      return all.map(item => ({ ...item, ellipsis: false }));
    }

    // Always show first and last; collapse middle
    const keepStart = Math.max(1, Math.floor((max - 1) / 2));
    const keepEnd = Math.max(1, max - keepStart - 1);
    const start = all.slice(0, keepStart).map(item => ({ ...item, ellipsis: false }));
    const end = all.slice(all.length - keepEnd).map(item => ({ ...item, ellipsis: false }));
    const ellipsis: (IzBreadcrumbItem & { ellipsis: boolean }) = { label: '…', ellipsis: true };

    return [...start, ellipsis, ...end];
  });

  protected expand(): void {
    this.expanded.set(true);
  }
}

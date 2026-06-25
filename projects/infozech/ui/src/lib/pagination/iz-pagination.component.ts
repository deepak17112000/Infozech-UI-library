import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * IzPaginationComponent
 *
 * A full-featured pagination control with page size selection and smart
 * ellipsis-based page number display. Shows "Showing X-Y of Z" summary text.
 *
 * Figma node: 9009:16897
 *
 * @example
 * ```html
 * <iz-pagination
 *   [page]="currentPage"
 *   [pageSize]="10"
 *   [total]="totalItems"
 *   (pageChange)="onPageChange($event)"
 *   (pageSizeChange)="onPageSizeChange($event)"
 * ></iz-pagination>
 * ```
 */
@Component({
  selector: 'iz-pagination',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="iz-pagination" aria-label="Pagination navigation">
      <span class="iz-pagination__summary" aria-live="polite" aria-atomic="true">
        Showing {{ from }}&ndash;{{ to }} of {{ total }}
      </span>

      <div class="iz-pagination__controls">
        <button
          class="iz-pagination__btn iz-pagination__btn--nav"
          type="button"
          aria-label="Previous page"
          [disabled]="page <= 1"
          [class.iz-pagination__btn--disabled]="page <= 1"
          (click)="changePage(page - 1)"
        >
          ‹
        </button>

        @for (p of pages; track p) {
          @if (p === -1) {
            <span class="iz-pagination__ellipsis" aria-hidden="true">&hellip;</span>
          } @else {
            <button
              class="iz-pagination__btn iz-pagination__btn--page"
              [class.iz-pagination__btn--active]="p === page"
              type="button"
              [attr.aria-label]="'Page ' + p"
              [attr.aria-current]="p === page ? 'page' : null"
              (click)="changePage(p)"
            >
              {{ p }}
            </button>
          }
        }

        <button
          class="iz-pagination__btn iz-pagination__btn--nav"
          type="button"
          aria-label="Next page"
          [disabled]="page >= totalPages"
          [class.iz-pagination__btn--disabled]="page >= totalPages"
          (click)="changePage(page + 1)"
        >
          ›
        </button>
      </div>

      @if (pageSizeOptions.length > 1) {
        <div class="iz-pagination__page-size">
          <label [for]="pageSizeId" class="iz-pagination__page-size-label">
            Rows per page:
          </label>
          <select
            [id]="pageSizeId"
            class="iz-pagination__page-size-select"
            [value]="pageSize"
            (change)="onPageSizeChange($event)"
            [attr.aria-label]="'Rows per page'"
          >
            @for (option of pageSizeOptions; track option) {
              <option [value]="option" [selected]="option === pageSize">{{ option }}</option>
            }
          </select>
        </div>
      }
    </nav>
  `,
  styleUrl: './iz-pagination.component.css',
})
export class IzPaginationComponent {
  /**
   * Current active page (1-indexed).
   * @default 1
   */
  @Input() page: number = 1;

  /**
   * Number of items per page.
   * @default 10
   */
  @Input() pageSize: number = 10;

  /**
   * Total number of items across all pages.
   * @default 0
   */
  @Input() total: number = 0;

  /**
   * Available page size options shown in the rows-per-page selector.
   * @default [10, 20, 50]
   */
  @Input() pageSizeOptions: number[] = [10, 20, 50];

  /**
   * Emits the new page number when the user navigates to a different page.
   */
  @Output() pageChange = new EventEmitter<number>();

  /**
   * Emits the new page size when the user selects a different rows-per-page option.
   */
  @Output() pageSizeChange = new EventEmitter<number>();

  /** Unique ID for the page-size label association. */
  readonly pageSizeId = `iz-page-size-${Math.random().toString(36).slice(2, 9)}`;

  /** Total number of pages. */
  get totalPages(): number {
    if (this.total <= 0 || this.pageSize <= 0) return 1;
    return Math.ceil(this.total / this.pageSize);
  }

  /** First item index on current page (1-based). */
  get from(): number {
    if (this.total === 0) return 0;
    return (this.page - 1) * this.pageSize + 1;
  }

  /** Last item index on current page (1-based, capped to total). */
  get to(): number {
    return Math.min(this.page * this.pageSize, this.total);
  }

  /**
   * Returns the array of page numbers to display, inserting -1 as an ellipsis sentinel.
   * Always shows: first page, last page, current page, and up to 2 neighbours of current.
   */
  get pages(): number[] {
    const total = this.totalPages;
    const current = this.page;

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const result: number[] = [];
    const delta = 2;
    const left = Math.max(2, current - delta);
    const right = Math.min(total - 1, current + delta);

    result.push(1);

    if (left > 2) {
      result.push(-1); // left ellipsis
    }

    for (let i = left; i <= right; i++) {
      result.push(i);
    }

    if (right < total - 1) {
      result.push(-1); // right ellipsis
    }

    result.push(total);

    return result;
  }

  /** Navigates to the given page, clamped to valid range. */
  changePage(newPage: number): void {
    const clamped = Math.max(1, Math.min(newPage, this.totalPages));
    if (clamped !== this.page) {
      this.page = clamped;
      this.pageChange.emit(this.page);
    }
  }

  /** Handles page size select change. */
  onPageSizeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const newSize = Number(select.value);
    if (newSize !== this.pageSize) {
      this.pageSize = newSize;
      this.page = 1;
      this.pageSizeChange.emit(this.pageSize);
      this.pageChange.emit(this.page);
    }
  }
}

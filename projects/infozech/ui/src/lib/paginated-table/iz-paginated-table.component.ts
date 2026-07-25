import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  model,
  output
} from '@angular/core';
import { IzTableComponent, IzTableColumn, IzSortState } from '../table/iz-table.component';
import { IzPaginationComponent } from '../pagination/iz-pagination.component';

/**
 * Paginated Table component — an `iz-table` with a built-in Figma-accurate pagination footer
 * (page-size selector, "of N Results" summary, numbered pages with ellipsis — reuses `iz-pagination`).
 * Inherits `iz-table`'s typed cells (`cellType`/`badgeVariant` — status/severity/status-icon/tag/
 * avatar/actions) and row `selectable` checkbox column.
 *
 * Figma: node 9009:16924 | Selector: iz-paginated-table
 *
 * @example
 * <iz-paginated-table [columns]="cols" [rows]="data" [pageSize]="10" [selectable]="true" />
 */

export type { IzTableColumn };

@Component({
  selector: 'iz-paginated-table',
  standalone: true,
  imports: [IzTableComponent, IzPaginationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-paginated-table.component.html',
  styleUrl: './iz-paginated-table.component.css',
})
export class IzPaginatedTableComponent {
  /** Column definitions (same shape as `iz-table`'s `IzTableColumn`). */
  readonly columns = input<IzTableColumn[]>([]);

  /** Full dataset — sliced internally per page. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** Number of rows to show per page (two-way bindable). */
  readonly pageSize = model(10);

  /** Available page-size choices in the footer selector. */
  readonly pageSizeOptions = input<number[]>([10, 20, 50]);

  /** Displays a loading state on the table when true. */
  readonly loading = input(false, { transform: booleanAttribute });

  /** Shows a leading checkbox column with a header "select all" checkbox. */
  readonly selectable = input(false, { transform: booleanAttribute });

  /** Emits the new sort state when a sortable column header is clicked. */
  readonly sortChange = output<IzSortState>();

  /** Emits the full row object when a data row is clicked. */
  readonly rowClick = output<Record<string, unknown>>();

  /** Emits the current set of selected rows (current page only) whenever selection changes. */
  readonly selectionChange = output<Record<string, unknown>[]>();

  /** Current page (1-indexed, two-way bindable). */
  readonly page = model(1);

  get pagedRows(): Record<string, unknown>[] {
    const start = (this.page() - 1) * this.pageSize();
    return this.rows().slice(start, start + this.pageSize());
  }

  /** Total number of pages — kept for backwards-compatible programmatic access. */
  get totalPages(): number {
    return Math.max(1, Math.ceil(this.rows().length / this.pageSize()));
  }
}

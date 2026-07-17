import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input
} from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Paginated Table component — wraps a basic table with built-in client-side pagination controls.
 *
 * Figma: node 9009:16924 | Selector: iz-paginated-table
 *
 * @example
 * <iz-paginated-table [columns]="cols" [rows]="data" [pageSize]="10" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'iz-paginated-table',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-paginated-table.component.html',
  styleUrl: './iz-paginated-table.component.css',
})
export class IzPaginatedTableComponent {
  /** Column definitions. */
  readonly columns = input<IzTableColumn[]>([]);

  /** Full dataset — sliced internally per page. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** Number of rows to show per page. */
  readonly pageSize = input(10);

  /** Displays a loading state on the table when true. */
  readonly loading = input(false, { transform: booleanAttribute });

  protected page = 1;

  get pagedRows(): Record<string, unknown>[] {
    const start = (this.page - 1) * this.pageSize();
    return this.rows().slice(start, start + this.pageSize());
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.rows().length / this.pageSize()));
  }

  protected prevPage(): void {
    if (this.page > 1) this.page--;
  }

  protected nextPage(): void {
    if (this.page < this.totalPages) this.page++;
  }
}

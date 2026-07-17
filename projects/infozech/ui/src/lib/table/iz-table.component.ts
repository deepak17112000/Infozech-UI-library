import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/**
 * Table component — full-featured data table with sorting, striped rows, bordered variant, and empty/loading states.
 *
 * Figma: node 9009:16917 | Selector: iz-table
 *
 * @example
 * <iz-table [columns]="cols" [rows]="data" [striped]="true" (sortChange)="onSort($event)" />
 * <iz-table [columns]="cols" [rows]="[]" [loading]="true" caption="Users" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface IzSortState {
  key: string;
  direction: 'asc' | 'desc';
}

@Component({
  selector: 'iz-table',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-table.component.html',
  styleUrl: './iz-table.component.css',
})
export class IzTableComponent {
  /** Column definitions including labels, keys, optional sort and width. */
  readonly columns = input<IzTableColumn[]>([]);

  /** Array of row data objects keyed by column key. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** Displays a loading overlay when true. */
  readonly loading = input(false, { transform: booleanAttribute });

  /** Applies alternating row background colours. */
  readonly striped = input(false, { transform: booleanAttribute });

  /** Highlights rows on hover. */
  readonly hoverable = input(true, { transform: booleanAttribute });

  /** Draws borders around all cells. */
  readonly bordered = input(false, { transform: booleanAttribute });

  /** Accessible caption rendered above the table. */
  readonly caption = input('');

  /** Emits the new sort state when a sortable column header is clicked. */
  readonly sortChange = output<IzSortState>();

  /** Emits the full row object when a data row is clicked. */
  readonly rowClick = output<Record<string, unknown>>();

  protected sortState: IzSortState | null = null;

  protected onSort(col: IzTableColumn): void {
    if (!col.sortable) return;
    if (this.sortState && this.sortState.key === col.key) {
      this.sortState = {
        key: col.key,
        direction: this.sortState.direction === 'asc' ? 'desc' : 'asc',
      };
    } else {
      this.sortState = { key: col.key, direction: 'asc' };
    }
    this.sortChange.emit(this.sortState);
  }

  protected sortable(col: IzTableColumn): 'ascending' | 'descending' | null {
    if (!col.sortable) return null;
    if (!this.sortState || this.sortState.key !== col.key) return null;
    return this.sortState.direction === 'asc' ? 'ascending' : 'descending';
  }

  protected sortIconName(key: string): IzIconName {
    if (!this.sortState || this.sortState.key !== key) return 'chevron-down';
    return this.sortState.direction === 'asc' ? 'chevron-up' : 'chevron-down';
  }

  protected isSorted(key: string): boolean {
    return !!this.sortState && this.sortState.key === key;
  }
}

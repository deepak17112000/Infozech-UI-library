import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';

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
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-table.component.html',
  styleUrl: './iz-table.component.css',
})
export class IzTableComponent {
  /** Column definitions including labels, keys, optional sort and width. */
  @Input() columns: IzTableColumn[] = [];

  /** Array of row data objects keyed by column key. */
  @Input() rows: Record<string, unknown>[] = [];

  /** Displays a loading overlay when true. */
  @Input({ transform: booleanAttribute }) loading = false;

  /** Applies alternating row background colours. */
  @Input({ transform: booleanAttribute }) striped = false;

  /** Highlights rows on hover. */
  @Input({ transform: booleanAttribute }) hoverable = true;

  /** Draws borders around all cells. */
  @Input({ transform: booleanAttribute }) bordered = false;

  /** Accessible caption rendered above the table. */
  @Input() caption = '';

  /** Emits the new sort state when a sortable column header is clicked. */
  @Output() readonly sortChange = new EventEmitter<IzSortState>();

  /** Emits the full row object when a data row is clicked. */
  @Output() readonly rowClick = new EventEmitter<Record<string, unknown>>();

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

  protected sortIcon(key: string): string {
    if (!this.sortState || this.sortState.key !== key) return '↕';
    return this.sortState.direction === 'asc' ? '↑' : '↓';
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';
import { IzTableCellComponent, IzTableCellType } from '../table-cell/iz-table-cell.component';
import { IzBadgeVariant } from '../badge/iz-badge.component';

/**
 * Table component — full-featured data table with sorting, striped rows, bordered variant,
 * row selection, typed status/severity/tag/avatar cells, and empty/loading states.
 *
 * Figma: node 9009:16917 | Selector: iz-table
 *
 * Cell rendering reuses `iz-table-cell` (Figma's "Table Cells" set, node 9177:10191) — set a
 * column's `cellType` to `status`/`severity`/`tag`/`avatar` to get the same badge/tag/avatar
 * treatment Figma shows, instead of plain text. Set `selectable` for a checkbox column with a
 * header "select all" — matches the Figma table's row-selection pattern.
 *
 * @example
 * <iz-table [columns]="cols" [rows]="data" [striped]="true" [selectable]="true"
 *           (sortChange)="onSort($event)" (selectionChange)="onSelect($event)" />
 * <iz-table [columns]="cols" [rows]="[]" [loading]="true" caption="Users" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  /** Cell rendering type (reuses `iz-table-cell`). Defaults to plain text. */
  cellType?: IzTableCellType;
  /** Badge colour for `status`/`severity` cells — a fixed variant, or a per-row function. */
  badgeVariant?: IzBadgeVariant | ((row: Record<string, unknown>) => IzBadgeVariant);
  /** Pin the column to the right edge while the rest scroll horizontally (e.g. an Actions column). */
  frozen?: 'right';
}

export interface IzSortState {
  key: string;
  direction: 'asc' | 'desc';
}

@Component({
  selector: 'iz-table',
  standalone: true,
  imports: [IzIconComponent, IzTableCellComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-table.component.html',
  styleUrl: './iz-table.component.css',
})
export class IzTableComponent {
  /** Column definitions including labels, keys, optional sort, width, and cell type. */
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

  /** Shows a leading checkbox column with a header "select all" checkbox. */
  readonly selectable = input(false, { transform: booleanAttribute });

  /** Accessible caption rendered above the table. */
  readonly caption = input('');

  /** Emits the new sort state when a sortable column header is clicked. */
  readonly sortChange = output<IzSortState>();

  /** Emits the full row object when a data row is clicked. */
  readonly rowClick = output<Record<string, unknown>>();

  /** Emits the current set of selected rows whenever selection changes. */
  readonly selectionChange = output<Record<string, unknown>[]>();

  /** Emits when a row's built-in view/more action button is clicked (`cellType: 'actions'` column). */
  readonly rowAction = output<{ row: Record<string, unknown>; action: 'view' | 'more' }>();

  private selected = new Set<Record<string, unknown>>();

  protected toggleRow(row: Record<string, unknown>): void {
    if (this.selected.has(row)) this.selected.delete(row);
    else this.selected.add(row);
    this.selectionChange.emit([...this.selected]);
  }

  protected toggleAll(): void {
    this.selected = this.allSelected ? new Set() : new Set(this.rows());
    this.selectionChange.emit([...this.selected]);
  }

  protected isRowSelected(row: Record<string, unknown>): boolean {
    return this.selected.has(row);
  }

  protected get allSelected(): boolean {
    return this.rows().length > 0 && this.selected.size === this.rows().length;
  }

  protected resolveBadgeVariant(col: IzTableColumn, row: Record<string, unknown>): IzBadgeVariant {
    const bv = col.badgeVariant;
    if (typeof bv === 'function') return bv(row);
    return bv ?? 'default';
  }

  /** Safely narrows a row's raw `unknown` value to what `iz-table-cell` accepts. */
  protected cellValue(row: Record<string, unknown>, key: string): string | number | boolean {
    const v = row[key];
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return v;
    return v == null ? '' : String(v);
  }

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

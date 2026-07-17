import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Editable Table component — cells transition to text inputs on click, emitting changes on blur or Enter.
 *
 * Figma: node 9009:16922 | Selector: iz-editable-table
 *
 * @example
 * <iz-editable-table [columns]="cols" [rows]="data" (cellChange)="onCellChange($event)" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  readonly?: boolean;
  /** Editor control for this column in `inline` mode — text input (default) or select. */
  editor?: 'text' | 'select';
  /** Options for `editor: 'select'`. */
  options?: { label: string; value: string }[];
}

export interface IzCellChangeEvent {
  rowIndex: number;
  key: string;
  value: unknown;
}

@Component({
  selector: 'iz-editable-table',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-editable-table.component.html',
  styleUrl: './iz-editable-table.component.css',
})
export class IzEditableTableComponent {
  /** Column definitions. A column can be marked readonly to prevent editing. */
  readonly columns = input<IzTableColumn[]>([]);

  /** Row data objects. Mutated locally before emitting. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /**
   * Editing style — `inline` (Figma node 9009:16922: always-visible bordered inputs/selects
   * per cell) or `click` (click a cell to edit).
   */
  readonly mode = input<'inline' | 'click'>('inline');

  /** Emits whenever a cell value is committed. */
  readonly cellChange = output<IzCellChangeEvent>();

  protected commit(event: Event, rowIndex: number, key: string): void {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    const value = target.value;
    this.rows()[rowIndex][key] = value;
    this.cellChange.emit({ rowIndex, key, value });
  }

  protected editingCell: { rowIndex: number; key: string } | null = null;

  protected startEdit(rowIndex: number, col: IzTableColumn): void {
    if (col.readonly) return;
    this.editingCell = { rowIndex, key: col.key };
  }

  protected isEditing(rowIndex: number, key: string): boolean {
    return (
      this.editingCell !== null &&
      this.editingCell.rowIndex === rowIndex &&
      this.editingCell.key === key
    );
  }

  protected finishEdit(event: Event, rowIndex: number, key: string): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.rows()[rowIndex][key] = value;
    this.cellChange.emit({ rowIndex, key, value });
    this.editingCell = null;
  }
}

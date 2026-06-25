import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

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
}

export interface IzCellChangeEvent {
  rowIndex: number;
  key: string;
  value: unknown;
}

@Component({
  selector: 'iz-editable-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-editable-table.component.html',
  styleUrl: './iz-editable-table.component.css',
})
export class IzEditableTableComponent {
  /** Column definitions. A column can be marked readonly to prevent editing. */
  @Input() columns: IzTableColumn[] = [];

  /** Row data objects. Mutated locally before emitting. */
  @Input() rows: Record<string, unknown>[] = [];

  /** Emits whenever a cell value is committed. */
  @Output() readonly cellChange = new EventEmitter<IzCellChangeEvent>();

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
    this.rows[rowIndex][key] = value;
    this.cellChange.emit({ rowIndex, key, value });
    this.editingCell = null;
  }
}

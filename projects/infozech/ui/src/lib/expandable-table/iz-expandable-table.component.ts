import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input
} from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Expandable Table component — each row has a toggle to reveal a detail panel beneath it.
 *
 * Figma: node 9009:16921 | Selector: iz-expandable-table
 *
 * @example
 * <iz-expandable-table [columns]="cols" [rows]="data" expandedKey="id" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'iz-expandable-table',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-expandable-table.component.html',
  styleUrl: './iz-expandable-table.component.css',
})
export class IzExpandableTableComponent {
  /** Column definitions. */
  readonly columns = input<IzTableColumn[]>([]);

  /** Row data objects. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** The property key used as a unique row identifier. */
  readonly expandedKey = input('id');

  /** Whether the table shows striped rows. */
  readonly striped = input(false, { transform: booleanAttribute });

  protected expandedIds = new Set<string | number>();

  protected toggle(row: Record<string, unknown>): void {
    const id = row[this.expandedKey()] as string | number;
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
  }

  protected isExpanded(row: Record<string, unknown>): boolean {
    return this.expandedIds.has(row[this.expandedKey()] as string | number);
  }

  protected detailText(row: Record<string, unknown>): string {
    return row['details'] != null ? String(row['details']) : 'Row details';
  }
}

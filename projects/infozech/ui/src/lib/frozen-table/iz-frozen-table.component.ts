import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';

/**
 * Frozen Table component — the first N columns remain sticky while the rest scroll horizontally.
 *
 * Figma: node 9009:16923 | Selector: iz-frozen-table
 *
 * @example
 * <iz-frozen-table [columns]="cols" [rows]="data" [frozenColumns]="2" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'iz-frozen-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-frozen-table.component.html',
  styleUrl: './iz-frozen-table.component.css',
})
export class IzFrozenTableComponent {
  /** Column definitions in display order. */
  readonly columns = input<IzTableColumn[]>([]);

  /** Row data objects keyed by column key. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** Number of columns from the left to freeze (sticky). */
  readonly frozenColumns = input(1);

  protected isFrozen(index: number): boolean {
    return index < this.frozenColumns();
  }

  /** Compute cumulative left offset for each frozen column so they stack correctly. */
  protected stickyLeft(index: number): string {
    if (!this.isFrozen(index)) return '';
    let offset = 0;
    for (let i = 0; i < index; i++) {
      const w = this.columns()[i]?.width;
      offset += w ? parseInt(w, 10) : 150;
    }
    return offset + 'px';
  }
}

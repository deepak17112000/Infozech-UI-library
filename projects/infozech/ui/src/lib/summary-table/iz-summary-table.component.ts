import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input
} from '@angular/core';

/**
 * Summary Table component — renders a table with an optional tfoot summary row that
 * computes sum, average, or count for numeric columns.
 *
 * Figma: node 9009:16928 | Selector: iz-summary-table
 *
 * @example
 * <iz-summary-table [columns]="cols" [rows]="data" [showSummary]="true" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface IzSummaryColumn extends IzTableColumn {
  summaryType?: 'sum' | 'avg' | 'count' | 'custom';
  summaryLabel?: string;
}

@Component({
  selector: 'iz-summary-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-summary-table.component.html',
  styleUrl: './iz-summary-table.component.css',
})
export class IzSummaryTableComponent {
  /** Column definitions with optional summary configuration. */
  readonly columns = input<IzSummaryColumn[]>([]);

  /** Row data objects. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** Shows the summary footer row when true. */
  readonly showSummary = input(true, { transform: booleanAttribute });

  get summaryRow(): Record<string, unknown> {
    const result: Record<string, unknown> = {};
    for (const col of this.columns()) {
      if (!col.summaryType) {
        result[col.key] = col.summaryLabel ?? '';
        continue;
      }
      if (col.summaryType === 'count') {
        result[col.key] = this.rows().length;
        continue;
      }
      if (col.summaryType === 'custom') {
        result[col.key] = col.summaryLabel ?? '';
        continue;
      }
      const nums = this.rows()
        .map((r) => Number(r[col.key]))
        .filter((n) => !isNaN(n));
      if (col.summaryType === 'sum') {
        result[col.key] = nums.reduce((a, b) => a + b, 0);
      } else if (col.summaryType === 'avg') {
        result[col.key] =
          nums.length > 0
            ? parseFloat((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2))
            : 0;
      }
    }
    return result;
  }
}

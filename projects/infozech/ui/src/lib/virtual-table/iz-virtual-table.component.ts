import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';

/**
 * Virtual Table component — renders only the visible rows for high-performance display of large datasets.
 * Uses fixed row height and manual scroll virtualization (no CDK dependency).
 *
 * Figma: node 9009:16925 | Selector: iz-virtual-table
 *
 * @example
 * <iz-virtual-table [columns]="cols" [rows]="bigData" [rowHeight]="40" [visibleRows]="10" />
 */

export interface IzTableColumn {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'iz-virtual-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-virtual-table.component.html',
  styleUrl: './iz-virtual-table.component.css',
})
export class IzVirtualTableComponent {
  /** Column definitions. */
  readonly columns = input<IzTableColumn[]>([]);

  /** Full dataset — only the visible slice is rendered to the DOM. */
  readonly rows = input<Record<string, unknown>[]>([]);

  /** Fixed height in pixels for each data row. */
  readonly rowHeight = input(40);

  /** Number of rows simultaneously visible in the viewport. */
  readonly visibleRows = input(10);

  protected scrollTop = 0;

  protected onScroll(event: Event): void {
    this.scrollTop = (event.target as HTMLElement).scrollTop;
  }

  get startIndex(): number {
    return Math.floor(this.scrollTop / this.rowHeight());
  }

  get endIndex(): number {
    return Math.min(this.rows().length, this.startIndex + this.visibleRows() + 1);
  }

  get visibleData(): Record<string, unknown>[] {
    return this.rows().slice(this.startIndex, this.endIndex);
  }

  get totalHeight(): string {
    return this.rows().length * this.rowHeight() + 'px';
  }

  get offsetTop(): string {
    return this.startIndex * this.rowHeight() + 'px';
  }

  get viewportHeight(): string {
    return this.visibleRows() * this.rowHeight() + 'px';
  }
}

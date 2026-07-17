import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnChanges,
  input
} from '@angular/core';

/**
 * Resizable Table component — column widths can be adjusted by dragging resize handles on each header.
 *
 * Figma: node 9009:16926 | Selector: iz-resizable-table
 *
 * @example
 * <iz-resizable-table [columns]="cols" [rows]="data" />
 */

export interface IzResizableColumn {
  key: string;
  label: string;
  width: number;
  align?: 'left' | 'center' | 'right';
}

interface ResizingState {
  index: number;
  startX: number;
  startWidth: number;
}

@Component({
  selector: 'iz-resizable-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-resizable-table.component.html',
  styleUrl: './iz-resizable-table.component.css',
})
export class IzResizableTableComponent implements OnChanges {
  /** Column definitions with initial pixel widths. */
  readonly columns = input<IzResizableColumn[]>([]);

  /** Row data objects keyed by column key. */
  readonly rows = input<Record<string, unknown>[]>([]);

  protected colWidths: number[] = [];
  protected resizing: ResizingState | null = null;

  ngOnChanges(): void {
    const columns = this.columns();
    if (this.colWidths.length !== columns.length) {
      this.colWidths = columns.map((c) => c.width);
    }
  }

  protected startResize(event: MouseEvent, index: number): void {
    event.preventDefault();
    this.resizing = {
      index,
      startX: event.clientX,
      startWidth: this.colWidths[index],
    };
  }

  @HostListener('document:mousemove', ['$event'])
  protected onMouseMove(event: MouseEvent): void {
    if (!this.resizing) return;
    const delta = event.clientX - this.resizing.startX;
    const newWidth = Math.max(60, this.resizing.startWidth + delta);
    this.colWidths = this.colWidths.map((w, i) =>
      i === this.resizing!.index ? newWidth : w,
    );
  }

  @HostListener('document:mouseup')
  protected onMouseUp(): void {
    this.resizing = null;
  }
}

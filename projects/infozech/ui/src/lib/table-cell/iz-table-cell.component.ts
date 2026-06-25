import {
  ChangeDetectionStrategy,
  Component,
  Input,
  Output,
  EventEmitter,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * TableCell component — individual table cell with type-appropriate rendering.
 *
 * Figma: node 9177:10191 | Selector: iz-table-cell
 *
 * @example
 * <iz-table-cell type="text" value="John Doe" />
 * <iz-table-cell type="number" value="42" align="right" />
 * <iz-table-cell type="badge" value="Active" />
 * <iz-table-cell type="text" value="Name" [sortable]="true" (sort)="onSort()" />
 */

export type IzTableCellType  = 'text' | 'number' | 'date' | 'badge' | 'actions' | 'checkbox';
export type IzTableCellAlign = 'left' | 'center' | 'right';

@Component({
  selector: 'iz-table-cell',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="hostClasses">
      @if (type === 'checkbox') {
        <input
          class="iz-table-cell__checkbox"
          type="checkbox"
          [checked]="!!value"
          [attr.aria-label]="'Row checkbox'"
          (change)="sort.emit()"
        />
      } @else if (type === 'badge') {
        <span class="iz-table-cell__badge">{{ displayValue }}</span>
      } @else if (type === 'actions') {
        <div class="iz-table-cell__actions">
          <ng-content />
        </div>
      } @else {
        <span class="iz-table-cell__text">{{ displayValue }}</span>
      }

      @if (sortable && type !== 'checkbox' && type !== 'actions') {
        <button
          class="iz-table-cell__sort-btn"
          type="button"
          aria-label="Sort column"
          (click)="sort.emit()"
        >
          <span class="iz-table-cell__sort-icon" aria-hidden="true">⇅</span>
        </button>
      }
    </div>
  `,
  styleUrl: './iz-table-cell.component.css',
})
export class IzTableCellComponent {
  /** Determines how the cell value is rendered. */
  @Input() type: IzTableCellType = 'text';

  /** Horizontal alignment of the cell content. */
  @Input() align: IzTableCellAlign = 'left';

  /** Whether this cell is a sortable header cell. */
  @Input({ transform: booleanAttribute }) sortable = false;

  /** The raw value to display. Formatting is type-dependent. */
  @Input() value: string | number | boolean = '';

  /** Emits when the sort button is clicked. */
  @Output() readonly sort = new EventEmitter<void>();

  protected get hostClasses(): string {
    return [
      'iz-table-cell',
      `iz-table-cell--${this.type}`,
      `iz-table-cell--align-${this.align}`,
      this.sortable ? 'iz-table-cell--sortable' : '',
    ].filter(Boolean).join(' ');
  }

  protected get displayValue(): string {
    if (this.value === null || this.value === undefined) return '';
    if (this.type === 'date') {
      const parsed = new Date(String(this.value));
      return isNaN(parsed.getTime()) ? String(this.value) : parsed.toLocaleDateString();
    }
    if (this.type === 'number') {
      const num = Number(this.value);
      return isNaN(num) ? String(this.value) : num.toLocaleString();
    }
    return String(this.value);
  }
}

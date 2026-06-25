import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface IzFilterOption {
  label: string;
  value: string;
}

export interface IzFilter {
  id: string;
  label: string;
  type: 'text' | 'select' | 'date';
  options?: IzFilterOption[];
  value: string;
}

/**
 * Filters component providing a horizontal bar of text, select, and date
 * filter fields with an optional reset button.
 *
 * Figma node: 9180:14574
 *
 * @example
 * <iz-filters [filters]="myFilters" (filterChange)="onFilter($event)" (reset)="onReset()"></iz-filters>
 */
@Component({
  selector: 'iz-filters',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-filters.component.html',
  styleUrls: ['./iz-filters.component.css'],
})
export class IzFiltersComponent {
  /**
   * Array of filter field definitions.
   */
  @Input() filters: IzFilter[] = [];

  /**
   * When true, a Reset button is shown at the end of the filter bar.
   */
  @Input({ transform: booleanAttribute }) showReset: boolean = true;

  /**
   * Emitted with the updated filters array after any field change.
   */
  @Output() filterChange = new EventEmitter<IzFilter[]>();

  /**
   * Emitted when the Reset button is clicked.
   */
  @Output() reset = new EventEmitter<void>();

  onFilterChange(filter: IzFilter, event: Event): void {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    const updated = this.filters.map((f) =>
      f.id === filter.id ? { ...f, value: target.value } : f
    );
    this.filterChange.emit(updated);
  }
}

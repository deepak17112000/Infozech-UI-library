import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';
import { IzBadgeComponent, IzBadgeVariant } from '../badge/iz-badge.component';
import { IzTagComponent } from '../tag/iz-tag.component';

/**
 * TableCell component — individual table cell with type-appropriate rendering.
 *
 * Figma: node 9177:10191 ("Table cells" set). Covers the Figma cell types by reusing existing
 * primitives: `status` → `iz-badge` (status/severity badges, colour via `badgeVariant`),
 * `tag` → `iz-tag`, `avatar` → round initials avatar + label ("Avatar with Label" instance).
 *
 * @example
 * <iz-table-cell type="text" value="John Doe" />
 * <iz-table-cell type="status" value="Resolved" badgeVariant="success" />
 * <iz-table-cell type="severity" value="Critical" badgeVariant="error" />
 * <iz-table-cell type="tag" value="Network" />
 * <iz-table-cell type="avatar" value="Olivia Rhyne" />
 * <iz-table-cell type="status-icon" value="Done" badgeVariant="success" />
 * <iz-table-cell type="text" value="Name" [sortable]="true" (sort)="onSort()" />
 */

export type IzTableCellType  =
  'text' | 'number' | 'date' | 'badge' | 'actions' | 'checkbox' | 'status' | 'severity' | 'tag' | 'avatar' | 'status-icon';
export type IzTableCellAlign = 'left' | 'center' | 'right';

@Component({
  selector: 'iz-table-cell',
  standalone: true,
  imports: [CommonModule, IzIconComponent, IzBadgeComponent, IzTagComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="hostClasses">
      @if (type() === 'checkbox') {
        <input
          class="iz-table-cell__checkbox"
          type="checkbox"
          [checked]="!!value()"
          [attr.aria-label]="'Row checkbox'"
          (change)="sort.emit()"
        />
      } @else if (type() === 'badge') {
        <span class="iz-table-cell__badge">{{ displayValue }}</span>
      } @else if (type() === 'status' || type() === 'severity') {
        <iz-badge [variant]="badgeVariant()" appearance="light" size="sm">{{ displayValue }}</iz-badge>
      } @else if (type() === 'status-icon') {
        <span
          [class]="'iz-table-cell__status-dot iz-table-cell__status-dot--' + badgeVariant()"
          role="img"
          [attr.aria-label]="displayValue"
        >
          @if (badgeVariant() === 'success') {
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <circle cx="10" cy="10" r="10" fill="currentColor" />
              <path d="M5.8 10.3 8.6 13l5.6-5.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          } @else {
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <circle cx="10" cy="10" r="10" fill="currentColor" />
              <path d="M10 5v5.5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" />
              <circle cx="10" cy="14.2" r="1.05" fill="#fff" />
            </svg>
          }
        </span>
      } @else if (type() === 'tag') {
        <iz-tag size="sm">{{ displayValue }}</iz-tag>
      } @else if (type() === 'avatar') {
        <span class="iz-table-cell__avatar" aria-hidden="true">{{ avatarInitials }}</span>
        <span class="iz-table-cell__text">{{ displayValue }}</span>
      } @else if (type() === 'actions') {
        <div class="iz-table-cell__actions">
          <ng-content />
        </div>
      } @else {
        <span class="iz-table-cell__text">{{ displayValue }}</span>
      }

      @if (sortable() && type() !== 'checkbox' && type() !== 'actions') {
        <button
          class="iz-table-cell__sort-btn"
          type="button"
          aria-label="Sort column"
          (click)="sort.emit()"
        >
          <span class="iz-table-cell__sort-icon" aria-hidden="true"><iz-icon name="chevrons-up-down" [size]="14" /></span>
        </button>
      }
    </div>
  `,
  styleUrl: './iz-table-cell.component.css',
})
export class IzTableCellComponent {
  /** Determines how the cell value is rendered. */
  readonly type = input<IzTableCellType>('text');

  /** Horizontal alignment of the cell content. */
  readonly align = input<IzTableCellAlign>('left');

  /** Whether this cell is a sortable header cell. */
  readonly sortable = input(false, { transform: booleanAttribute });

  /** The raw value to display. Formatting is type-dependent. */
  readonly value = input<string | number | boolean>('');

  /** Badge colour for `status` / `severity` cells (reuses `iz-badge`). */
  readonly badgeVariant = input<IzBadgeVariant>('default');

  /** Emits when the sort button is clicked. */
  readonly sort = output<void>();

  protected get hostClasses(): string {
    return [
      'iz-table-cell',
      `iz-table-cell--${this.type()}`,
      `iz-table-cell--align-${this.align()}`,
      this.sortable() ? 'iz-table-cell--sortable' : '',
    ].filter(Boolean).join(' ');
  }

  /** Initials for the avatar cell, derived from the value (e.g. "Olivia Rhyne" → "OR"). */
  protected get avatarInitials(): string {
    return String(this.value())
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
  }

  protected get displayValue(): string {
    const value = this.value();
    if (value === null || value === undefined) return '';
    const type = this.type();
    if (type === 'date') {
      const parsed = new Date(String(value));
      return isNaN(parsed.getTime()) ? String(value) : parsed.toLocaleDateString();
    }
    if (type === 'number') {
      const num = Number(value);
      return isNaN(num) ? String(value) : num.toLocaleString();
    }
    return String(value);
  }
}

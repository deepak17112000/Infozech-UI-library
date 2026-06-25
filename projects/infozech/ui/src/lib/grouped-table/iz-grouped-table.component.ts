import {
  ChangeDetectionStrategy,
  Component,
  Input,
  booleanAttribute,
  computed,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Grouped Table component — groups rows by a specified column key.
 *
 * Figma: node 9009:16927 | Selector: iz-grouped-table
 * Renders collapsible group header rows. Each group can be toggled open/closed.
 *
 * @example
 * <iz-grouped-table [columns]="cols" [rows]="data" groupBy="department" />
 */

export interface IzGroupedTableColumn {
  key: string;
  label: string;
  type?: string;
  width?: string;
}

export interface IzGroupedTableRow {
  [key: string]: unknown;
}

export interface IzTableGroup {
  key: string;
  rows: IzGroupedTableRow[];
  collapsed: boolean;
}

@Component({
  selector: 'iz-grouped-table',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-grouped-table-wrapper" role="region" aria-label="Grouped table">
      @if (loading) {
        <div class="iz-grouped-table__loading" aria-live="polite" aria-busy="true">
          <span class="iz-grouped-table__spinner" aria-hidden="true"></span>
          <span class="iz-grouped-table__loading-text">Loading…</span>
        </div>
      }

      <div class="iz-grouped-table__scroll">
        <table class="iz-grouped-table" [attr.aria-busy]="loading">
          <thead class="iz-grouped-table__head">
            <tr>
              @if (groupCollapsible) {
                <th class="iz-grouped-table__th iz-grouped-table__th--toggle" aria-hidden="true"></th>
              }
              @for (col of columns; track col.key) {
                <th
                  class="iz-grouped-table__th"
                  scope="col"
                  [style.width]="col.width ?? 'auto'"
                >
                  {{ col.label }}
                </th>
              }
            </tr>
          </thead>

          <tbody class="iz-grouped-table__body">
            @for (group of groups(); track group.key) {
              <!-- Group header row -->
              <tr
                class="iz-grouped-table__group-row"
                [class.iz-grouped-table__group-row--collapsed]="group.collapsed"
                [attr.aria-expanded]="groupCollapsible ? !group.collapsed : null"
              >
                @if (groupCollapsible) {
                  <td class="iz-grouped-table__td iz-grouped-table__td--toggle">
                    <button
                      class="iz-grouped-table__toggle-btn"
                      type="button"
                      [attr.aria-label]="(group.collapsed ? 'Expand' : 'Collapse') + ' group ' + group.key"
                      (click)="toggleGroup(group.key)"
                    >
                      <span
                        class="iz-grouped-table__toggle-icon"
                        [class.iz-grouped-table__toggle-icon--collapsed]="group.collapsed"
                        aria-hidden="true"
                      >▾</span>
                    </button>
                  </td>
                }
                <td
                  class="iz-grouped-table__td iz-grouped-table__group-label"
                  [attr.colspan]="groupCollapsible ? columns.length : columns.length"
                >
                  {{ group.key }}
                  <span class="iz-grouped-table__group-count">({{ group.rows.length }})</span>
                </td>
              </tr>

              <!-- Data rows -->
              @if (!group.collapsed) {
                @for (row of group.rows; track $index) {
                  <tr class="iz-grouped-table__row">
                    @if (groupCollapsible) {
                      <td class="iz-grouped-table__td"></td>
                    }
                    @for (col of columns; track col.key) {
                      <td
                        class="iz-grouped-table__td"
                        [class.iz-grouped-table__td--numeric]="col.type === 'number'"
                      >
                        {{ row[col.key] ?? '—' }}
                      </td>
                    }
                  </tr>
                }
              }
            }

            @if (!loading && groups().length === 0) {
              <tr>
                <td
                  class="iz-grouped-table__empty"
                  [attr.colspan]="groupCollapsible ? columns.length + 1 : columns.length"
                >
                  No data available
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styleUrl: './iz-grouped-table.component.css',
})
export class IzGroupedTableComponent {
  /** Column definitions. */
  @Input() columns: IzGroupedTableColumn[] = [];

  /** Row data records. */
  @Input()
  set rows(value: Record<string, unknown>[]) {
    this._rows.set(value);
  }
  get rows(): Record<string, unknown>[] {
    return this._rows();
  }

  /** Shows loading overlay when true. */
  @Input({ transform: booleanAttribute }) loading = false;

  /** The column key to group rows by. */
  @Input()
  set groupBy(value: string) {
    this._groupBy.set(value);
  }
  get groupBy(): string {
    return this._groupBy();
  }

  /** Allows groups to be collapsed/expanded. */
  @Input({ transform: booleanAttribute }) groupCollapsible = true;

  private readonly _rows = signal<Record<string, unknown>[]>([]);
  private readonly _groupBy = signal<string>('');
  private readonly _collapsedGroups = signal<Set<string>>(new Set());

  protected readonly groups = computed<IzTableGroup[]>(() => {
    const rows = this._rows();
    const groupBy = this._groupBy();
    const collapsed = this._collapsedGroups();

    if (!groupBy) {
      return rows.length > 0
        ? [{ key: 'All', rows: rows as IzGroupedTableRow[], collapsed: collapsed.has('All') }]
        : [];
    }

    const map = new Map<string, IzGroupedTableRow[]>();
    for (const row of rows) {
      const key = String(row[groupBy] ?? '(blank)');
      const existing = map.get(key);
      if (existing) {
        existing.push(row as IzGroupedTableRow);
      } else {
        map.set(key, [row as IzGroupedTableRow]);
      }
    }

    return Array.from(map.entries()).map(([key, groupRows]) => ({
      key,
      rows: groupRows,
      collapsed: collapsed.has(key),
    }));
  });

  protected toggleGroup(key: string): void {
    this._collapsedGroups.update((set) => {
      const next = new Set(set);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';
import { IzTextInputComponent } from '../text-input/iz-text-input.component';
import { IzSelectComponent } from '../select/iz-select.component';
import { IzDatePickerComponent } from '../date-picker/iz-date-picker.component';
import { IzButtonComponent } from '../button/iz-button.component';
import { IzTagComponent } from '../tag/iz-tag.component';
import { IzButtonGroupComponent } from '../button-group/iz-button-group.component';
import { IzToggleComponent } from '../toggle/iz-toggle.component';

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
  placeholder?: string;
  /** Which collapsible section the field belongs to. Defaults to 'primary'. */
  section?: 'primary' | 'additional';
}

/** An applied-filter chip shown in the `bar` type. */
export interface IzFilterChip {
  id: string;
  label: string;
  icon?: IzIconName;
}

/** A view-toggle option shown in the `bar` type (grid / list / map …). */
export interface IzFilterView {
  label: string;
  value: string;
  icon?: IzIconName;
}

export type IzFiltersType = 'drawer' | 'bar';

/**
 * Filters — Figma node `9180:14574`, which defines **two types**:
 *
 * - **`drawer`** (Filter Side Panel, 576×1024): a full-height side panel with a titled header
 *   ("Saved Filters" + close), collapsible **Primary** / **Additional** sections of fields, and a
 *   footer (**Save Filter** · **Clear All** · **Apply Filter**). Fields reuse `iz-text-input`,
 *   `iz-select`, `iz-date-picker`; footer reuses `iz-button`.
 * - **`bar`** (Filter Bar, 1344×48): a horizontal bar with a **Filter** trigger, removable applied
 *   chips (`iz-tag`), a view-toggle group (`iz-button-group`) and a Sync toggle (`iz-toggle`).
 *
 * Selector: iz-filters.
 *
 * @example
 * <iz-filters type="drawer" [filters]="filters"
 *   (filterChange)="filters = $event" (apply)="run()" (clearAll)="reset()" (closed)="close()" />
 *
 * <iz-filters type="bar" [chips]="chips" [views]="views" [(viewValue)]="view" [(sync)]="sync"
 *   (filterClick)="openDrawer()" (chipRemove)="remove($event)" />
 */
@Component({
  selector: 'iz-filters',
  standalone: true,
  imports: [
    CommonModule, FormsModule, IzIconComponent, IzTextInputComponent, IzSelectComponent,
    IzDatePickerComponent, IzButtonComponent, IzTagComponent, IzButtonGroupComponent, IzToggleComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-filters.component.html',
  styleUrls: ['./iz-filters.component.css'],
})
export class IzFiltersComponent {
  /** Layout type — 'drawer' (side panel) or 'bar' (horizontal filter bar). */
  readonly type = input<IzFiltersType>('drawer');

  // ── Drawer inputs ──────────────────────────────────────────────
  /** Panel title (drawer). */
  readonly title = input('Filters');
  /** Filter field definitions (drawer). */
  readonly filters = input<IzFilter[]>([]);
  /** Fixed width of the drawer panel. */
  readonly width = input('576px');
  /** Show the header "Saved Filters" control (drawer). */
  readonly showSavedFilters = input(true, { transform: booleanAttribute });
  /** Show the header close button (drawer). */
  readonly showClose = input(true, { transform: booleanAttribute });

  // ── Bar inputs ─────────────────────────────────────────────────
  /** Applied-filter chips (bar). */
  readonly chips = input<IzFilterChip[]>([]);
  /** Label for the bar's Filter trigger. */
  readonly filterLabel = input('Filter');
  /** View-toggle options (bar). */
  readonly views = input<IzFilterView[]>([]);
  /** Selected view value (bar) — two-way bindable. */
  readonly viewValue = model('');
  /** Show the Sync toggle (bar). */
  readonly showSync = input(false, { transform: booleanAttribute });
  /** Sync toggle label (bar). */
  readonly syncLabel = input('Sync');
  /** Sync state (bar) — two-way bindable. */
  readonly sync = model(false);

  // ── Outputs ────────────────────────────────────────────────────
  readonly filterChange = output<IzFilter[]>();
  readonly save = output<IzFilter[]>();
  readonly clearAll = output<IzFilter[]>();
  readonly apply = output<IzFilter[]>();
  readonly savedFiltersClick = output<void>();
  readonly closed = output<void>();
  /** Emitted with a chip id when its ✕ is clicked (bar). */
  readonly chipRemove = output<string>();
  /** Emitted when the bar's Filter trigger is clicked (bar). */
  readonly filterClick = output<void>();

  protected readonly primaryOpen = signal(true);
  protected readonly additionalOpen = signal(true);

  protected readonly primaryFilters = computed(() =>
    this.filters().filter((f) => (f.section ?? 'primary') === 'primary'),
  );
  protected readonly additionalFilters = computed(() =>
    this.filters().filter((f) => f.section === 'additional'),
  );

  protected togglePrimary(): void {
    this.primaryOpen.update((v) => !v);
  }
  protected toggleAdditional(): void {
    this.additionalOpen.update((v) => !v);
  }

  /** Update one field's value and emit the new filters array. */
  protected onVal(filter: IzFilter, value: string): void {
    this.filterChange.emit(
      this.filters().map((f) => (f.id === filter.id ? { ...f, value } : f)),
    );
  }

  protected onSave(): void {
    this.save.emit(this.filters());
  }

  protected onClearAll(): void {
    const cleared = this.filters().map((f) => ({ ...f, value: '' }));
    this.filterChange.emit(cleared);
    this.clearAll.emit(cleared);
  }

  protected onApply(): void {
    this.apply.emit(this.filters());
  }
}

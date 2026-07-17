import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Date Picker — a text field that opens a calendar panel for selecting a date.
 *
 * Figma: node 9009:16876 ("Date-Time Picker"). The panel matches the Figma
 * frame: a header row (`« ‹ Month Year › »`), a 7-column weekday grid with six
 * date rows (selected day rendered as a filled brand circle, other-month days
 * dimmed), and a footer with a primary **Done** button. `time`-only mode falls
 * back to a native time field (the Figma time-drum is a separate follow-up).
 *
 * Selector: iz-date-picker. Implements ControlValueAccessor; the model value is
 * an ISO date string (`YYYY-MM-DD`) for `date`/`datetime`, or `HH:mm` for `time`.
 *
 * @example
 * <iz-date-picker label="Start Date" placeholder="Select date" [(ngModel)]="date" />
 * <iz-date-picker label="Helios deadline" [min]="today" format="DD/MM/YYYY" [(ngModel)]="d" />
 */

export type IzDatePickerMode = 'date' | 'datetime' | 'time';

interface IzDayCell {
  date: Date;
  day: number;
  otherMonth: boolean;
  today: boolean;
  disabled: boolean;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

@Component({
  selector: 'iz-date-picker',
  standalone: true,
  imports: [FormsModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IzDatePickerComponent),
      multi: true,
    },
  ],
  template: `
    @if (label()) {
      <label class="iz-date-picker__label" [for]="inputId">{{ label() }}</label>
    }

    @if (mode() === 'time') {
      <!-- Native fallback for time-only selection -->
      <div
        class="iz-date-picker__control"
        [class.iz-date-picker__control--disabled]="disabled()"
        [class.iz-date-picker__control--error]="hasError"
      >
        <input
          [id]="inputId"
          class="iz-date-picker__input"
          type="time"
          [placeholder]="placeholder()"
          [disabled]="disabled() || null"
          [value]="innerValue"
          [attr.aria-describedby]="hintId"
          [attr.aria-invalid]="hasError"
          (input)="onNativeInput($event)"
          (blur)="onTouched()"
        />
        <span class="iz-date-picker__icon" aria-hidden="true">
          <iz-icon name="clock" [size]="18" />
        </span>
      </div>
    } @else {
      <div
        class="iz-date-picker__control"
        [class.iz-date-picker__control--disabled]="disabled()"
        [class.iz-date-picker__control--error]="hasError"
        [class.iz-date-picker__control--open]="open()"
        role="button"
        tabindex="0"
        [id]="inputId"
        aria-haspopup="dialog"
        [attr.aria-expanded]="open()"
        [attr.aria-describedby]="hintId"
        [attr.aria-invalid]="hasError"
        (click)="toggle()"
        (keydown.enter)="toggle()"
        (keydown.space)="toggle(); $event.preventDefault()"
      >
        <span class="iz-date-picker__value" [class.iz-date-picker__value--placeholder]="!displayValue">
          {{ displayValue || placeholder() || 'Select date' }}
        </span>
        <span class="iz-date-picker__icon" aria-hidden="true">
          <iz-icon name="calendar" [size]="18" />
        </span>
      </div>

      @if (open()) {
        <div class="iz-date-picker__panel" role="dialog" aria-label="Choose date">
          <div class="iz-date-picker__header">
            <button class="iz-date-picker__nav" type="button" aria-label="Previous year" (click)="shiftYear(-1)">
              <iz-icon name="chevrons-left" [size]="16" />
            </button>
            <button class="iz-date-picker__nav" type="button" aria-label="Previous month" (click)="shiftMonth(-1)">
              <iz-icon name="chevron-left" [size]="16" />
            </button>
            <span class="iz-date-picker__title">{{ monthTitle() }}</span>
            <button class="iz-date-picker__nav" type="button" aria-label="Next month" (click)="shiftMonth(1)">
              <iz-icon name="chevron-right" [size]="16" />
            </button>
            <button class="iz-date-picker__nav" type="button" aria-label="Next year" (click)="shiftYear(1)">
              <iz-icon name="chevrons-right" [size]="16" />
            </button>
          </div>

          <div class="iz-date-picker__weekdays" aria-hidden="true">
            @for (w of weekdays; track $index) {
              <span class="iz-date-picker__weekday">{{ w }}</span>
            }
          </div>

          <div class="iz-date-picker__grid" role="grid">
            @for (cell of grid(); track cell.date.getTime()) {
              <button
                class="iz-date-picker__day"
                type="button"
                role="gridcell"
                [class.iz-date-picker__day--other]="cell.otherMonth"
                [class.iz-date-picker__day--today]="cell.today"
                [class.iz-date-picker__day--selected]="isSelected(cell.date)"
                [disabled]="cell.disabled || null"
                [attr.aria-selected]="isSelected(cell.date)"
                (click)="selectDay(cell)"
              >
                {{ cell.day }}
              </button>
            }
          </div>

          <div class="iz-date-picker__footer">
            <button class="iz-date-picker__done" type="button" (click)="confirm()">Done</button>
          </div>
        </div>
      }
    }

    @if (hint() && !hasError) {
      <span class="iz-date-picker__hint" [id]="hintId">{{ hint() }}</span>
    }
    @if (hasError && errorMessage()) {
      <span class="iz-date-picker__error" [id]="hintId" role="alert">
        <iz-icon name="alert-circle" [size]="14" />
        {{ errorMessage() }}
      </span>
    }
  `,
  styleUrl: './iz-date-picker.component.css',
})
export class IzDatePickerComponent implements ControlValueAccessor {
  /** Label displayed above the control. */
  readonly label = input('');
  /** Placeholder shown when no date is selected. */
  readonly placeholder = input('');
  /** Earliest selectable date (inclusive). */
  readonly min = input<Date | null>(null);
  /** Latest selectable date (inclusive). */
  readonly max = input<Date | null>(null);
  /** Disables the control. */
  readonly disabled = model(false);
  /** Selection mode — 'date', 'datetime', or 'time'. */
  readonly mode = input<IzDatePickerMode>('date');
  /** Display format for the field. Supports DD, MM, YYYY. Default DD/MM/YYYY. */
  readonly format = input('DD/MM/YYYY');
  /** Hint text shown below the control (hidden while an error is shown). */
  readonly hint = input('');
  /** Error message (also triggers the error state). */
  readonly errorMessage = input('');

  private static idCounter = 0;
  protected readonly inputId = `iz-date-picker-${++IzDatePickerComponent.idCounter}`;
  protected readonly hintId = `${this.inputId}-hint`;
  protected readonly weekdays = WEEKDAY_LABELS;

  /** Native fallback value (time mode). */
  protected innerValue = '';

  /** Committed selected date (date/datetime mode). */
  private readonly selected = signal<Date | null>(null);
  /** Draft selection inside the open panel (committed on Done). */
  private readonly draft = signal<Date | null>(null);
  /** First day of the month currently shown in the panel. */
  private readonly viewMonth = signal<Date>(this.startOfMonth(new Date()));
  /** Panel open state. */
  protected readonly open = signal(false);

  private readonly cdr = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected get hasError(): boolean {
    return !!this.errorMessage();
  }

  protected get displayValue(): string {
    const d = this.selected();
    return d ? this.formatDate(d) : '';
  }

  protected readonly monthTitle = computed(() => {
    const v = this.viewMonth();
    return `${MONTH_NAMES[v.getMonth()]} ${v.getFullYear()}`;
  });

  /** 42-cell (6×7) grid for the displayed month, Sunday-first. */
  protected readonly grid = computed<IzDayCell[]>(() => {
    const view = this.viewMonth();
    const year = view.getFullYear();
    const month = view.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay(); // 0 = Sunday
    const start = new Date(year, month, 1 - firstWeekday);
    const today = this.stripTime(new Date());
    const min = this.min() ? this.stripTime(this.min() as Date) : null;
    const max = this.max() ? this.stripTime(this.max() as Date) : null;

    const cells: IzDayCell[] = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const t = date.getTime();
      cells.push({
        date,
        day: date.getDate(),
        otherMonth: date.getMonth() !== month,
        today: t === today.getTime(),
        disabled: (min !== null && t < min.getTime()) || (max !== null && t > max.getTime()),
      });
    }
    return cells;
  });

  // ── Panel interaction ───────────────────────────────────────────────
  protected toggle(): void {
    if (this.disabled()) return;
    this.open() ? this.close() : this.openPanel();
  }

  private openPanel(): void {
    const base = this.selected() ?? new Date();
    this.draft.set(this.selected());
    this.viewMonth.set(this.startOfMonth(base));
    this.open.set(true);
  }

  protected close(): void {
    this.open.set(false);
    this.onTouched();
  }

  protected shiftMonth(delta: number): void {
    const v = this.viewMonth();
    this.viewMonth.set(new Date(v.getFullYear(), v.getMonth() + delta, 1));
  }

  protected shiftYear(delta: number): void {
    const v = this.viewMonth();
    this.viewMonth.set(new Date(v.getFullYear() + delta, v.getMonth(), 1));
  }

  protected selectDay(cell: IzDayCell): void {
    if (cell.disabled) return;
    this.draft.set(cell.date);
    if (cell.otherMonth) this.viewMonth.set(this.startOfMonth(cell.date));
  }

  protected isSelected(date: Date): boolean {
    const d = this.draft();
    return !!d && this.stripTime(d).getTime() === this.stripTime(date).getTime();
  }

  protected confirm(): void {
    const d = this.draft();
    if (d) {
      this.selected.set(d);
      this.onChange(this.toIso(d));
    }
    this.close();
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open()) this.close();
  }

  // ── Formatting helpers ──────────────────────────────────────────────
  private startOfMonth(d: Date): Date {
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }

  private stripTime(d: Date): Date {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  private toIso(d: Date): string {
    return `${d.getFullYear()}-${this.pad(d.getMonth() + 1)}-${this.pad(d.getDate())}`;
  }

  private pad(n: number): string {
    return n < 10 ? `0${n}` : `${n}`;
  }

  protected formatDate(d: Date): string {
    return this.format()
      .replace('YYYY', `${d.getFullYear()}`)
      .replace('DD', this.pad(d.getDate()))
      .replace('MM', this.pad(d.getMonth() + 1));
  }

  // ── ControlValueAccessor ────────────────────────────────────────────
  protected onChange: (value: string) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  writeValue(value: string | null): void {
    if (this.mode() === 'time') {
      this.innerValue = value ?? '';
    } else if (value) {
      const parsed = new Date(value);
      this.selected.set(isNaN(parsed.getTime()) ? null : this.stripTime(parsed));
    } else {
      this.selected.set(null);
    }
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
    this.cdr.markForCheck();
  }

  protected onNativeInput(event: Event): void {
    this.innerValue = (event.target as HTMLInputElement).value;
    this.onChange(this.innerValue);
  }
}

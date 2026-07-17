import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  effect,
  inject,
  input,
  model,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Calendar component — month/week/day grid with event highlighting.
 *
 * Figma: node 9009:16912 | Selector: iz-calendar
 *
 * @example
 * <iz-calendar [value]="selectedDate" (dateSelect)="onDate($event)" />
 */

export type CalendarMode = 'month' | 'week' | 'day';

export interface CalendarEvent {
  date: Date;
  label: string;
  color?: string;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isDisabled: boolean;
  events: CalendarEvent[];
}

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

@Component({
  selector: 'iz-calendar',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-calendar" [class]="'iz-calendar--' + mode()" role="application" [attr.aria-label]="'Calendar'">

      <!-- Header -->
      <div class="iz-calendar__header">
        <div class="iz-calendar__nav">
          <button class="iz-calendar__nav-btn" type="button" aria-label="Previous" (click)="navigatePrev()">
            <iz-icon name="chevron-left" [size]="16" />
          </button>
          <span class="iz-calendar__title">{{ headerTitle }}</span>
          <button class="iz-calendar__nav-btn" type="button" aria-label="Next" (click)="navigateNext()">
            <iz-icon name="chevron-right" [size]="16" />
          </button>
        </div>

        <div class="iz-calendar__mode-switcher">
          @for (m of modes; track m) {
            <button
              class="iz-calendar__mode-btn"
              [class.iz-calendar__mode-btn--active]="mode() === m"
              type="button"
              (click)="setMode(m)"
            >{{ m | titlecase }}</button>
          }
        </div>
      </div>

      <!-- Month view -->
      @if (mode() === 'month') {
        <div class="iz-calendar__grid">
          @for (day of weekDays; track day) {
            <div class="iz-calendar__weekday" aria-hidden="true">{{ day }}</div>
          }
          @for (cell of monthCells; track cell.date.toISOString()) {
            <button
              class="iz-calendar__day"
              [class.iz-calendar__day--other-month]="!cell.isCurrentMonth"
              [class.iz-calendar__day--today]="cell.isToday"
              [class.iz-calendar__day--selected]="cell.isSelected"
              [class.iz-calendar__day--disabled]="cell.isDisabled"
              type="button"
              [attr.aria-label]="cell.date.toDateString()"
              [attr.aria-pressed]="cell.isSelected"
              [attr.aria-disabled]="cell.isDisabled || null"
              [disabled]="cell.isDisabled || null"
              (click)="selectDate(cell.date)"
            >
              <span class="iz-calendar__day-number">{{ cell.date.getDate() }}</span>
              @if (cell.events.length > 0) {
                <div class="iz-calendar__day-events">
                  @for (ev of cell.events.slice(0, 3); track ev.label) {
                    <span
                      class="iz-calendar__event-dot"
                      [style.background-color]="ev.color || null"
                      [attr.title]="ev.label"
                    ></span>
                  }
                </div>
              }
            </button>
          }
        </div>
      }

      <!-- Week view -->
      @if (mode() === 'week') {
        <div class="iz-calendar__week-grid">
          <div class="iz-calendar__week-header">
            <div class="iz-calendar__time-gutter"></div>
            @for (day of weekCells; track day.date.toISOString()) {
              <div
                class="iz-calendar__week-col-header"
                [class.iz-calendar__week-col-header--today]="day.isToday"
                [class.iz-calendar__week-col-header--selected]="day.isSelected"
              >
                <span class="iz-calendar__week-day-name">{{ weekDays[day.date.getDay()] }}</span>
                <button
                  class="iz-calendar__week-day-number"
                  type="button"
                  [attr.aria-label]="day.date.toDateString()"
                  (click)="selectDate(day.date)"
                >{{ day.date.getDate() }}</button>
              </div>
            }
          </div>
          <div class="iz-calendar__week-body">
            <div class="iz-calendar__time-col">
              @for (hour of hours; track hour) {
                <div class="iz-calendar__time-label">
                  {{ hour === 0 ? '' : formatHour(hour) }}
                </div>
              }
            </div>
            @for (day of weekCells; track day.date.toISOString()) {
              <div class="iz-calendar__week-day-col">
                @for (hour of hours; track hour) {
                  <div class="iz-calendar__week-slot"></div>
                }
                @for (ev of getEventsForDate(day.date); track ev.label) {
                  <div class="iz-calendar__week-event" [style.background-color]="ev.color || null">
                    {{ ev.label }}
                  </div>
                }
              </div>
            }
          </div>
        </div>
      }

      <!-- Day view -->
      @if (mode() === 'day') {
        <div class="iz-calendar__day-view">
          @for (hour of hours; track hour) {
            <div class="iz-calendar__day-row">
              <div class="iz-calendar__time-label">{{ hour === 0 ? '' : formatHour(hour) }}</div>
              <div class="iz-calendar__day-slot">
                @for (ev of getEventsForHour(viewDate, hour); track ev.label) {
                  <div class="iz-calendar__day-event" [style.background-color]="ev.color || null">
                    {{ ev.label }}
                  </div>
                }
              </div>
            </div>
          }
        </div>
      }

    </div>
  `,
  styleUrl: './iz-calendar.component.css',
})
export class IzCalendarComponent {
  private readonly cdr = inject(ChangeDetectorRef);

  /** Currently selected date. */
  readonly value = model<Date | null>(null);

  /** View mode. */
  readonly mode = model<CalendarMode>('month');

  /** Events to display on the calendar. */
  readonly events = input<CalendarEvent[]>([]);

  /** Minimum selectable date. */
  readonly min = input<Date | null>(null);

  /** Maximum selectable date. */
  readonly max = input<Date | null>(null);

  /** Emits when a date cell is selected. */
  readonly dateSelect = output<Date>();

  /** Emits when a date range is selected (reserved for future range mode). */
  readonly rangeSelect = output<{
    start: Date;
    end: Date;
}>();

  protected readonly weekDays = WEEK_DAYS;
  protected readonly monthNames = MONTH_NAMES;
  protected readonly modes: CalendarMode[] = ['month', 'week', 'day'];
  protected readonly hours = HOURS;

  protected viewDate = new Date();
  protected monthCells: CalendarDay[] = [];
  protected weekCells: CalendarDay[] = [];

  /**
   * Rebuild the day grids whenever a relevant input changes. Signal inputs do
   * not trigger `ngOnChanges`, so this effect replaces that lifecycle hook and
   * also performs the initial build.
   */
  private readonly _buildCellsEffect = effect(() => {
    const value = this.value();
    // Track the inputs that affect cell rendering.
    this.events();
    this.min();
    this.max();
    this.mode();
    if (value) {
      this.viewDate = new Date(value);
    }
    this.buildCells();
    this.cdr.markForCheck();
  });

  protected get headerTitle(): string {
    const mode = this.mode();
    if (mode === 'month') {
      return `${MONTH_NAMES[this.viewDate.getMonth()]} ${this.viewDate.getFullYear()}`;
    }
    if (mode === 'week') {
      const start = this.getWeekStart(this.viewDate);
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      return `${this.formatShortDate(start)} – ${this.formatShortDate(end)}`;
    }
    return this.viewDate.toDateString();
  }

  protected setMode(m: CalendarMode): void {
    this.mode.set(m);
    this.buildCells();
    this.cdr.markForCheck();
  }

  protected navigatePrev(): void {
    const mode = this.mode();
    if (mode === 'month') {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1, 1);
    } else if (mode === 'week') {
      const d = new Date(this.viewDate);
      d.setDate(d.getDate() - 7);
      this.viewDate = d;
    } else {
      const d = new Date(this.viewDate);
      d.setDate(d.getDate() - 1);
      this.viewDate = d;
    }
    this.buildCells();
    this.cdr.markForCheck();
  }

  protected navigateNext(): void {
    const mode = this.mode();
    if (mode === 'month') {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1, 1);
    } else if (mode === 'week') {
      const d = new Date(this.viewDate);
      d.setDate(d.getDate() + 7);
      this.viewDate = d;
    } else {
      const d = new Date(this.viewDate);
      d.setDate(d.getDate() + 1);
      this.viewDate = d;
    }
    this.buildCells();
    this.cdr.markForCheck();
  }

  protected selectDate(date: Date): void {
    if (this.isDateDisabled(date)) return;
    this.value.set(date);
    this.buildCells();
    this.dateSelect.emit(new Date(date));
    this.cdr.markForCheck();
  }

  protected getEventsForDate(date: Date): CalendarEvent[] {
    return this.events().filter((ev) => this.isSameDay(ev.date, date));
  }

  protected getEventsForHour(date: Date, hour: number): CalendarEvent[] {
    return this.events().filter(
      (ev) => this.isSameDay(ev.date, date) && ev.date.getHours() === hour,
    );
  }

  protected formatHour(hour: number): string {
    const period = hour < 12 ? 'AM' : 'PM';
    const h = hour % 12 === 0 ? 12 : hour % 12;
    return `${h} ${period}`;
  }

  private buildCells(): void {
    this.monthCells = this.buildMonthCells();
    this.weekCells = this.buildWeekCells();
  }

  private buildMonthCells(): CalendarDay[] {
    const year = this.viewDate.getFullYear();
    const month = this.viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const today = new Date();

    const cells: CalendarDay[] = [];

    // Padding before month
    for (let i = 0; i < firstDay.getDay(); i++) {
      const d = new Date(year, month, 1 - (firstDay.getDay() - i));
      cells.push(this.makeCell(d, false, today));
    }

    // Days in month
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(year, month, d);
      cells.push(this.makeCell(date, true, today));
    }

    // Padding after month
    const remaining = 42 - cells.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(year, month + 1, i);
      cells.push(this.makeCell(d, false, today));
    }

    return cells;
  }

  private buildWeekCells(): CalendarDay[] {
    const start = this.getWeekStart(this.viewDate);
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      return this.makeCell(d, true, today);
    });
  }

  private makeCell(date: Date, isCurrentMonth: boolean, today: Date): CalendarDay {
    const value = this.value();
    return {
      date,
      isCurrentMonth,
      isToday: this.isSameDay(date, today),
      isSelected: value ? this.isSameDay(date, value) : false,
      isDisabled: this.isDateDisabled(date),
      events: this.getEventsForDate(date),
    };
  }

  private isDateDisabled(date: Date): boolean {
    const min = this.min();
    if (min && date < this.startOfDay(min)) return true;
    const max = this.max();
    if (max && date > this.startOfDay(max)) return true;
    return false;
  }

  private isSameDay(a: Date, b: Date): boolean {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  private startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private getWeekStart(date: Date): Date {
    const d = new Date(date);
    d.setDate(d.getDate() - d.getDay());
    return d;
  }

  private formatShortDate(date: Date): string {
    return `${MONTH_NAMES[date.getMonth()].slice(0, 3)} ${date.getDate()}`;
  }
}

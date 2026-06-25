import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  forwardRef,
  inject,
  Input,
  OnDestroy,
  booleanAttribute,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

/**
 * Date Picker component — wraps a native <input> for date/datetime/time selection.
 *
 * Figma: node 9009:16876 | Selector: iz-date-picker
 * Implements ControlValueAccessor for reactive/template-driven form integration.
 *
 * @example
 * <iz-date-picker label="Start Date" placeholder="Select date" [(ngModel)]="date" />
 * <iz-date-picker label="Event Time" mode="datetime" [min]="minDate" [max]="maxDate" />
 */

export type IzDatePickerMode = 'date' | 'datetime' | 'time';

@Component({
  selector: 'iz-date-picker',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IzDatePickerComponent),
      multi: true,
    },
  ],
  template: `
    @if (label) {
      <label class="iz-date-picker__label" [for]="inputId">
        {{ label }}
      </label>
    }

    <div
      class="iz-date-picker__control"
      [class.iz-date-picker__control--disabled]="disabled"
      [class.iz-date-picker__control--error]="hasError"
    >
      <input
        [id]="inputId"
        class="iz-date-picker__input"
        [type]="nativeInputType"
        [placeholder]="placeholder"
        [disabled]="disabled || null"
        [attr.min]="minFormatted"
        [attr.max]="maxFormatted"
        [value]="innerValue"
        [attr.aria-describedby]="hintId"
        [attr.aria-invalid]="hasError"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />
      <span class="iz-date-picker__icon" aria-hidden="true">
        @if (mode === 'time') {
          <i class="iz-icon">schedule</i>
        } @else {
          <i class="iz-icon">calendar_today</i>
        }
      </span>
    </div>

    @if (hint && !hasError) {
      <span class="iz-date-picker__hint" [id]="hintId">{{ hint }}</span>
    }

    @if (hasError && errorMessage) {
      <span class="iz-date-picker__error" [id]="hintId" role="alert">
        <i class="iz-icon iz-date-picker__error-icon" aria-hidden="true">error</i>
        {{ errorMessage }}
      </span>
    }
  `,
  styleUrl: './iz-date-picker.component.css',
})
export class IzDatePickerComponent implements ControlValueAccessor, OnDestroy {
  /** Label displayed above the input. */
  @Input() label = '';

  /** Placeholder text for the native input. */
  @Input() placeholder = '';

  /** Earliest selectable date/time. */
  @Input() min: Date | null = null;

  /** Latest selectable date/time. */
  @Input() max: Date | null = null;

  /** Disables the control. */
  @Input({ transform: booleanAttribute }) disabled = false;

  /** Input mode — 'date', 'datetime', or 'time'. */
  @Input() mode: IzDatePickerMode = 'date';

  /** Hint text shown below the control (hidden when error is shown). */
  @Input() hint = '';

  /** Error message to display (also triggers error state). */
  @Input() errorMessage = '';

  private static idCounter = 0;
  protected readonly inputId = `iz-date-picker-${++IzDatePickerComponent.idCounter}`;
  protected readonly hintId  = `${this.inputId}-hint`;

  protected innerValue = '';

  private readonly cdr = inject(ChangeDetectorRef);

  protected get hasError(): boolean {
    return !!this.errorMessage;
  }

  protected get nativeInputType(): string {
    return this.mode === 'datetime' ? 'datetime-local' : this.mode;
  }

  protected get minFormatted(): string | null {
    return this.min ? this.formatDate(this.min) : null;
  }

  protected get maxFormatted(): string | null {
    return this.max ? this.formatDate(this.max) : null;
  }

  private formatDate(date: Date): string {
    if (this.mode === 'time') {
      return date.toTimeString().slice(0, 5);
    }
    if (this.mode === 'datetime') {
      return date.toISOString().slice(0, 16);
    }
    return date.toISOString().slice(0, 10);
  }

  // ── ControlValueAccessor ───────────────────────────────────────────
  protected onChange: (value: string) => void = () => undefined;
  protected onTouched: () => void             = () => undefined;

  writeValue(value: string | null): void {
    this.innerValue = value ?? '';
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.innerValue = target.value;
    this.onChange(this.innerValue);
  }

  ngOnDestroy(): void { /* cleanup placeholder for future subscriptions */ }
}

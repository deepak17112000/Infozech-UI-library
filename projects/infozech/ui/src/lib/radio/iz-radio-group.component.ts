import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface RadioOption {
  label: string;
  value: string;
}

@Component({
  selector: 'iz-radio-group',
  standalone: true,
  template: `
    <div
      class="iz-radio-group"
      [class.iz-radio-group--disabled]="disabled"
      role="radiogroup"
    >
      @for (option of options; track option.value) {
        <label
          class="iz-radio-option"
          [class.iz-radio-option--selected]="value === option.value"
          [class.iz-radio-option--disabled]="disabled"
          (click)="select(option.value)"
        >
          <span
            class="iz-radio-button"
            role="radio"
            [attr.aria-checked]="value === option.value"
            [attr.aria-disabled]="disabled"
            tabindex="0"
            (keydown.space)="select(option.value)"
          >
            @if (value === option.value) {
              <span class="iz-radio-dot"></span>
            }
          </span>
          <span class="iz-radio-label">{{ option.label }}</span>
        </label>
      }
    </div>
  `,
  styleUrls: ['./iz-radio-group.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IzRadioGroupComponent),
      multi: true,
    },
  ],
})
export class IzRadioGroupComponent implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() options: RadioOption[] = [];
  @Input() value = '';
  @Input() name = '';
  @Input({ transform: booleanAttribute }) disabled = false;

  readonly valueChange = new EventEmitter<string>();

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  select(optionValue: string): void {
    if (this.disabled) return;
    this.value = optionValue;
    this.valueChange.emit(this.value);
    this.onChange(this.value);
    this.onTouched();
    this.cdr.markForCheck();
  }

  writeValue(value: string): void {
    this.value = value ?? '';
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
}

import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  forwardRef,
  inject,
  input,
  model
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
      [class.iz-radio-group--disabled]="disabled()"
      role="radiogroup"
    >
      @for (option of options(); track option.value) {
        <label
          class="iz-radio-option"
          [class.iz-radio-option--selected]="value() === option.value"
          [class.iz-radio-option--disabled]="disabled()"
          (click)="select(option.value)"
        >
          <span
            class="iz-radio-button"
            role="radio"
            [attr.aria-checked]="value() === option.value"
            [attr.aria-disabled]="disabled()"
            tabindex="0"
            (keydown.space)="select(option.value)"
          >
            @if (value() === option.value) {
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

  readonly options = input<RadioOption[]>([]);
  readonly value = model('');
  readonly name = input('');
  readonly disabled = model(false);

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  select(optionValue: string): void {
    if (this.disabled()) return;
    this.value.set(optionValue);
    const value = this.value();
    this.onChange(value);
    this.onTouched();
    this.cdr.markForCheck();
  }

  writeValue(value: string): void {
    this.value.set(value ?? '');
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
}

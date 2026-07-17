import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject, booleanAttribute,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'iz-number-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzNumberInputComponent), multi: true }],
  template: `
    <div class="iz-field" [class.iz-field--error]="state() === 'error'" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label" [for]="inputId">
          {{ label() }}
          @if (required()) { <span class="iz-field__required" aria-hidden="true">*</span> }
        </label>
      }
      <div class="iz-num__wrap">
        <button class="iz-num__btn" type="button" aria-label="Decrease" [disabled]="disabled() || value <= min()" (click)="step(-1)">−</button>
        <input
          class="iz-num__input"
          [id]="inputId"
          type="number"
          [min]="min()"
          [max]="max()"
          [step]="stepSize()"
          [disabled]="disabled()"
          [attr.aria-required]="required() || null"
          [attr.aria-invalid]="state() === 'error' || null"
          [value]="value"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />
        <button class="iz-num__btn" type="button" aria-label="Increase" [disabled]="disabled() || value >= max()" (click)="step(1)">+</button>
      </div>
      @if (state() === 'error' && errorMessage()) {
        <span class="iz-field__hint iz-field__hint--error" role="alert">{{ errorMessage() }}</span>
      } @else if (hint()) {
        <span class="iz-field__hint">{{ hint() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-number-input.component.css',
})
export class IzNumberInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly state = input<'default' | 'error'>('default');
  readonly min = input(-Infinity);
  readonly max = input(Infinity);
  readonly stepSize = input(1);
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = model(false);

  protected value = 0;
  protected readonly inputId = `iz-num-${Math.random().toString(36).slice(2, 7)}`;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(event: Event): void {
    const v = parseFloat((event.target as HTMLInputElement).value);
    if (!isNaN(v)) { this.value = v; this.onChange(v); }
  }

  protected step(dir: 1 | -1): void {
    const next = this.value + dir * this.stepSize();
    const clamped = Math.max(this.min(), Math.min(this.max(), next));
    this.value = clamped;
    this.onChange(clamped);
    this.cdr.markForCheck();
  }

  writeValue(v: number): void { this.value = v ?? 0; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

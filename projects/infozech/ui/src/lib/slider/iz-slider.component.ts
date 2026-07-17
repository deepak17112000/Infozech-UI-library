import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject, booleanAttribute,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'iz-slider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzSliderComponent), multi: true }],
  template: `
    <div class="iz-slider-wrap" [class.iz-slider-wrap--disabled]="disabled()">
      @if (label()) {
        <div class="iz-slider__header">
          <label class="iz-slider__label" [for]="inputId">{{ label() }}</label>
          @if (showValue()) { <span class="iz-slider__value">{{ value }}</span> }
        </div>
      }
      <div class="iz-slider__track-wrap" [class.iz-slider__track-wrap--tip]="showTooltip()">
        @if (showTooltip()) {
          <span class="iz-slider__tooltip" [style.left]="pct + '%'" aria-hidden="true">{{ value }}</span>
        }
        <input
          class="iz-slider__input"
          type="range"
          [id]="inputId"
          [min]="min()"
          [max]="max()"
          [step]="step()"
          [disabled]="disabled()"
          [value]="value"
          [style.--iz-slider-pct]="pct + '%'"
          [attr.aria-valuemin]="min()"
          [attr.aria-valuemax]="max()"
          [attr.aria-valuenow]="value"
          [attr.aria-label]="label() || 'Slider'"
          (input)="onInput($event)"
          (change)="onTouched()"
        />
      </div>
      @if (showMinMax()) {
        <div class="iz-slider__minmax">
          <span>{{ min() }}</span>
          <span>{{ max() }}</span>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-slider.component.css',
})
export class IzSliderComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input(1);
  readonly disabled = model(false);
  readonly showValue = input(true, { transform: booleanAttribute });
  readonly showMinMax = input(false, { transform: booleanAttribute });
  /** Show the value in a tooltip pill above the thumb (Figma "value label"). */
  readonly showTooltip = input(false, { transform: booleanAttribute });

  protected value = 0;
  protected readonly inputId = `iz-slider-${Math.random().toString(36).slice(2, 7)}`;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected get pct(): number {
    return ((this.value - this.min()) / (this.max() - this.min())) * 100;
  }

  protected onInput(event: Event): void {
    const v = parseFloat((event.target as HTMLInputElement).value);
    this.value = v;
    this.onChange(v);
  }

  writeValue(v: number): void { this.value = v ?? this.min(); this.cdr.markForCheck(); }
  registerOnChange(fn: (v: number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

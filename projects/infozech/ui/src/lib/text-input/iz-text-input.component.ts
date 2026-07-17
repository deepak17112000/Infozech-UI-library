import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject, booleanAttribute,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, ReactiveFormsModule } from '@angular/forms';

export type IzInputSize = 'sm' | 'md' | 'lg';
export type IzInputState = 'default' | 'error' | 'success' | 'warning';

@Component({
  selector: 'iz-text-input',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzTextInputComponent), multi: true }],
  template: `
    <div class="iz-field" [class]="'iz-field--' + state()" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label" [for]="inputId">
          {{ label() }}
          @if (required()) { <span class="iz-field__required" aria-hidden="true">*</span> }
        </label>
      }
      <div class="iz-field__input-wrap" [class]="'iz-field__input-wrap--' + size()">
        @if (prefixIcon()) {
          <span class="iz-field__icon iz-field__icon--prefix" aria-hidden="true">{{ prefixIcon() }}</span>
        }
        <input
          class="iz-field__input"
          [id]="inputId"
          [type]="type()"
          [placeholder]="placeholder()"
          [disabled]="disabled()"
          [readonly]="readonly()"
          [attr.aria-required]="required() || null"
          [attr.aria-describedby]="hint() || errorMessage() ? inputId + '-hint' : null"
          [attr.aria-invalid]="state() === 'error' || null"
          [value]="value"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />
        @if (suffixIcon()) {
          <span class="iz-field__icon iz-field__icon--suffix" aria-hidden="true">{{ suffixIcon() }}</span>
        }
      </div>
      @if (state() === 'error' && errorMessage()) {
        <span class="iz-field__hint iz-field__hint--error" [id]="inputId + '-hint'" role="alert">{{ errorMessage() }}</span>
      } @else if (hint()) {
        <span class="iz-field__hint" [id]="inputId + '-hint'">{{ hint() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-text-input.component.css',
})
export class IzTextInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly type = input('text');
  readonly size = input<IzInputSize>('md');
  readonly state = input<IzInputState>('default');
  readonly prefixIcon = input('');
  readonly suffixIcon = input('');
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = model(false);
  readonly readonly = input(false, { transform: booleanAttribute });

  protected value = '';
  protected readonly inputId = `iz-text-${Math.random().toString(36).slice(2, 7)}`;

  private readonly cdr = inject(ChangeDetectorRef);

  protected onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.value = v;
    this.onChange(v);
  }

  writeValue(v: string): void { this.value = v ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled.set(isDisabled); this.cdr.markForCheck(); }
}

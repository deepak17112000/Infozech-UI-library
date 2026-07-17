import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject, booleanAttribute,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

export type IzTextareaResize = 'none' | 'vertical' | 'horizontal' | 'both';

@Component({
  selector: 'iz-textarea',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzTextareaComponent), multi: true }],
  template: `
    <div class="iz-field" [class.iz-field--error]="state() === 'error'" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label" [for]="inputId">
          {{ label() }}
          @if (required()) { <span class="iz-field__required" aria-hidden="true">*</span> }
        </label>
      }
      <textarea
        class="iz-textarea"
        [id]="inputId"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [readonly]="readonly()"
        [rows]="rows()"
        [style.resize]="resize()"
        [attr.maxlength]="maxLength() || null"
        [attr.aria-required]="required() || null"
        [attr.aria-describedby]="hint() || errorMessage() ? inputId + '-hint' : null"
        [attr.aria-invalid]="state() === 'error' || null"
        (input)="onInput($event)"
        (blur)="onTouched()"
      >{{ value }}</textarea>
      <div class="iz-textarea__footer">
        @if (state() === 'error' && errorMessage()) {
          <span class="iz-field__hint iz-field__hint--error" [id]="inputId + '-hint'" role="alert">{{ errorMessage() }}</span>
        } @else if (hint()) {
          <span class="iz-field__hint" [id]="inputId + '-hint'">{{ hint() }}</span>
        } @else {
          <span></span>
        }
        @if (maxLength()) {
          <span class="iz-textarea__counter">{{ value.length }}/{{ maxLength() }}</span>
        }
      </div>
    </div>
  `,
  styleUrl: './iz-textarea.component.css',
})
export class IzTextareaComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly state = input<'default' | 'error'>('default');
  readonly resize = input<IzTextareaResize>('vertical');
  readonly rows = input(4);
  readonly maxLength = input(0);
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = model(false);
  readonly readonly = input(false, { transform: booleanAttribute });

  protected value = '';
  protected readonly inputId = `iz-ta-${Math.random().toString(36).slice(2, 7)}`;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(event: Event): void {
    const v = (event.target as HTMLTextAreaElement).value;
    this.value = v;
    this.onChange(v);
  }

  writeValue(v: string): void { this.value = v ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

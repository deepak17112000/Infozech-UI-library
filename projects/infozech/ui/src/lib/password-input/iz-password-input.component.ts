import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject, booleanAttribute,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { IzIconComponent } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-password-input',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzPasswordInputComponent), multi: true }],
  template: `
    <div class="iz-field" [class.iz-field--error]="state() === 'error'" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label" [for]="inputId">
          {{ label() }}
          @if (required()) { <span class="iz-field__required" aria-hidden="true">*</span> }
        </label>
      }
      <div class="iz-field__input-wrap">
        <input
          class="iz-field__input"
          [id]="inputId"
          [type]="show ? 'text' : 'password'"
          [placeholder]="placeholder()"
          [disabled]="disabled()"
          [attr.aria-required]="required() || null"
          [attr.aria-invalid]="state() === 'error' || null"
          [attr.aria-describedby]="hint() || errorMessage() ? inputId + '-hint' : null"
          [value]="value"
          (input)="onInput($event)"
          (blur)="onTouched()"
        />
        <button
          class="iz-field__toggle-btn"
          type="button"
          [attr.aria-label]="show ? 'Hide password' : 'Show password'"
          (click)="show = !show"
        >
          <iz-icon [name]="show ? 'eye-off' : 'eye'" [size]="18" />
        </button>
      </div>
      @if (state() === 'error' && errorMessage()) {
        <span class="iz-field__hint iz-field__hint--error" [id]="inputId + '-hint'" role="alert">{{ errorMessage() }}</span>
      } @else if (hint()) {
        <span class="iz-field__hint" [id]="inputId + '-hint'">{{ hint() }}</span>
      }
      @if (showStrength() && value) {
        <div class="iz-pwd-strength" [attr.aria-label]="'Password strength: ' + strengthLabel">
          @for (i of [0,1,2,3]; track i) {
            <div class="iz-pwd-strength__bar" [class]="strengthClass(i)"></div>
          }
          <span class="iz-pwd-strength__label">{{ strengthLabel }}</span>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-password-input.component.css',
})
export class IzPasswordInputComponent implements ControlValueAccessor {
  readonly label = input('Password');
  readonly placeholder = input('');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly state = input<'default' | 'error'>('default');
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = model(false);
  readonly showStrength = input(false, { transform: booleanAttribute });

  protected value = '';
  protected show = false;
  protected readonly inputId = `iz-pwd-${Math.random().toString(36).slice(2, 7)}`;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected get strengthScore(): number {
    const v = this.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    return score;
  }

  protected get strengthLabel(): string {
    return ['Weak', 'Fair', 'Good', 'Strong'][this.strengthScore - 1] ?? 'Weak';
  }

  protected strengthClass(index: number): string {
    const s = this.strengthScore;
    const map = ['weak', 'fair', 'good', 'strong'];
    return index < s ? `iz-pwd-strength__bar--${map[s - 1]}` : '';
  }

  protected onInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.value = v;
    this.onChange(v);
  }

  writeValue(v: string): void { this.value = v ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

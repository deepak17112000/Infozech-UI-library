import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject, HostListener, booleanAttribute,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { IzIconComponent } from '../icon/iz-icon.component';

export interface IzSelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

@Component({
  selector: 'iz-select',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzSelectComponent), multi: true }],
  host: { '(document:click)': 'onDocClick($event)' },
  template: `
    <div class="iz-field" [class.iz-field--error]="state() === 'error'" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label" [for]="inputId">
          {{ label() }}
          @if (required()) { <span class="iz-field__required" aria-hidden="true">*</span> }
        </label>
      }
      <div
        class="iz-select"
        [class.iz-select--open]="open"
        [attr.id]="inputId"
        [attr.tabindex]="disabled() ? -1 : 0"
        [attr.aria-haspopup]="'listbox'"
        [attr.aria-expanded]="open"
        [attr.aria-required]="required() || null"
        [attr.aria-invalid]="state() === 'error' || null"
        role="combobox"
        (click)="toggle()"
        (keydown.space)="$event.preventDefault(); toggle()"
        (keydown.enter)="$event.preventDefault(); toggle()"
        (keydown.escape)="open = false"
      >
        <span class="iz-select__value" [class.iz-select__placeholder]="!selectedLabel">
          {{ selectedLabel || placeholder() }}
        </span>
        <span class="iz-select__arrow" aria-hidden="true"><iz-icon name="chevron-down" [size]="16" /></span>
      </div>
      @if (open) {
        <ul class="iz-select__dropdown" role="listbox" [attr.aria-label]="label() || 'Options'">
          @for (opt of options(); track opt.value) {
            <li
              class="iz-select__option"
              [class.iz-select__option--selected]="opt.value === value"
              [class.iz-select__option--disabled]="opt.disabled"
              role="option"
              [attr.aria-selected]="opt.value === value"
              [attr.aria-disabled]="opt.disabled || null"
              (click)="select(opt)"
            >
              {{ opt.label }}
            </li>
          }
        </ul>
      }
      @if (state() === 'error' && errorMessage()) {
        <span class="iz-field__hint iz-field__hint--error" role="alert">{{ errorMessage() }}</span>
      } @else if (hint()) {
        <span class="iz-field__hint">{{ hint() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-select.component.css',
})
export class IzSelectComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('Select an option');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly options = input<IzSelectOption[]>([]);
  readonly state = input<'default' | 'error'>('default');
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = model(false);

  protected value: string | number = '';
  protected open = false;
  protected readonly inputId = `iz-sel-${Math.random().toString(36).slice(2, 7)}`;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: string | number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected get selectedLabel(): string {
    return this.options().find(o => o.value === this.value)?.label ?? '';
  }

  protected toggle(): void {
    if (!this.disabled()) { this.open = !this.open; }
  }

  protected select(opt: IzSelectOption): void {
    if (opt.disabled) return;
    this.value = opt.value;
    this.open = false;
    this.onChange(opt.value);
    this.onTouched();
    this.cdr.markForCheck();
  }

  protected onDocClick(event: MouseEvent): void {
    const host = (event.target as HTMLElement).closest('iz-select');
    if (!host) { this.open = false; this.cdr.markForCheck(); }
  }

  writeValue(v: string | number): void { this.value = v ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string | number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

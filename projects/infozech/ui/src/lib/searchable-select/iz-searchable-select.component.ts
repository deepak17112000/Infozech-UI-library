import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import type { IzSelectOption } from '../select/iz-select.component';
import { IzIconComponent } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-searchable-select',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzSearchableSelectComponent), multi: true }],
  host: { '(document:click)': 'onDocClick($event)' },
  template: `
    <div class="iz-field" [class.iz-field--error]="state() === 'error'" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label" [for]="inputId">{{ label() }}</label>
      }
      <div class="iz-select" [class.iz-select--open]="open">
        <input
          class="iz-select__search"
          [id]="inputId"
          [placeholder]="open ? 'Type to search...' : (selectedLabel || placeholder())"
          [disabled]="disabled()"
          [value]="open ? query : ''"
          [attr.aria-haspopup]="'listbox'"
          [attr.aria-expanded]="open"
          [attr.aria-autocomplete]="'list'"
          (focus)="open = true"
          (input)="onQuery($event)"
          (keydown.escape)="close()"
        />
        <span class="iz-select__arrow" aria-hidden="true"><iz-icon name="chevron-down" [size]="16" /></span>
      </div>
      @if (open) {
        <ul class="iz-select__dropdown" role="listbox">
          @for (opt of filtered; track opt.value) {
            <li
              class="iz-select__option"
              [class.iz-select__option--selected]="opt.value === value"
              [class.iz-select__option--disabled]="opt.disabled"
              role="option"
              [attr.aria-selected]="opt.value === value"
              (click)="select(opt)"
            >{{ opt.label }}</li>
          }
          @if (filtered.length === 0) {
            <li class="iz-select__empty">No results</li>
          }
        </ul>
      }
      @if (state() === 'error' && errorMessage()) {
        <span class="iz-field__hint iz-field__hint--error" role="alert">{{ errorMessage() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-searchable-select.component.css',
})
export class IzSearchableSelectComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('Select...');
  readonly errorMessage = input('');
  readonly options = input<IzSelectOption[]>([]);
  readonly state = input<'default' | 'error'>('default');
  readonly disabled = model(false);

  protected value: string | number = '';
  protected open = false;
  protected query = '';
  protected readonly inputId = `iz-ss-${Math.random().toString(36).slice(2, 7)}`;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: string | number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected get selectedLabel(): string {
    return this.options().find(o => o.value === this.value)?.label ?? '';
  }

  protected get filtered(): IzSelectOption[] {
    const q = this.query.toLowerCase();
    return q ? this.options().filter(o => o.label.toLowerCase().includes(q)) : this.options();
  }

  protected onQuery(event: Event): void {
    this.query = (event.target as HTMLInputElement).value;
    this.cdr.markForCheck();
  }

  protected select(opt: IzSelectOption): void {
    if (opt.disabled) return;
    this.value = opt.value;
    this.close();
    this.onChange(opt.value);
    this.onTouched();
  }

  protected close(): void { this.open = false; this.query = ''; this.cdr.markForCheck(); }

  protected onDocClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement).closest('iz-searchable-select')) { this.close(); }
  }

  writeValue(v: string | number): void { this.value = v ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string | number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

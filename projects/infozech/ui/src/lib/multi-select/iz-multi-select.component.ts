import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, forwardRef,
  inject,
  input, model
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import type { IzSelectOption } from '../select/iz-select.component';
import { IzIconComponent } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-multi-select',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzMultiSelectComponent), multi: true }],
  host: { '(document:click)': 'onDocClick($event)' },
  template: `
    <div class="iz-field" [class.iz-field--error]="state() === 'error'" [class.iz-field--disabled]="disabled()">
      @if (label()) {
        <label class="iz-field__label">{{ label() }}</label>
      }
      <div class="iz-multi" [class.iz-multi--open]="open" (click)="open = !open">
        <div class="iz-multi__tags">
          @if (selected.length === 0) {
            <span class="iz-multi__placeholder">{{ placeholder() }}</span>
          }
          @for (v of selected; track v) {
            <span class="iz-multi__tag">
              {{ labelOf(v) }}
              <button class="iz-multi__tag-remove" type="button" [attr.aria-label]="'Remove ' + labelOf(v)" (click)="$event.stopPropagation(); deselect(v)"><iz-icon name="close" [size]="12" /></button>
            </span>
          }
        </div>
        <span class="iz-multi__arrow" aria-hidden="true"><iz-icon name="chevron-down" [size]="16" /></span>
      </div>
      @if (open) {
        <ul class="iz-select__dropdown" role="listbox" aria-multiselectable="true">
          @for (opt of options(); track opt.value) {
            <li
              class="iz-select__option"
              [class.iz-select__option--selected]="isSelected(opt.value)"
              [class.iz-select__option--disabled]="opt.disabled"
              role="option"
              [attr.aria-selected]="isSelected(opt.value)"
              [attr.aria-disabled]="opt.disabled || null"
              (click)="$event.stopPropagation(); toggle(opt)"
            >
              <span class="iz-multi__check" aria-hidden="true">@if (isSelected(opt.value)) { <iz-icon name="check" [size]="14" /> }</span>
              {{ opt.label }}
            </li>
          }
        </ul>
      }
      @if (state() === 'error' && errorMessage()) {
        <span class="iz-field__hint iz-field__hint--error" role="alert">{{ errorMessage() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-multi-select.component.css',
})
export class IzMultiSelectComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('Select options');
  readonly errorMessage = input('');
  readonly options = input<IzSelectOption[]>([]);
  readonly state = input<'default' | 'error'>('default');
  readonly disabled = model(false);

  protected selected: Array<string | number> = [];
  protected open = false;
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: Array<string | number>) => void = () => {};
  protected onTouched: () => void = () => {};

  protected isSelected(v: string | number): boolean { return this.selected.includes(v); }

  protected labelOf(v: string | number): string {
    return this.options().find(o => o.value === v)?.label ?? String(v);
  }

  protected toggle(opt: IzSelectOption): void {
    if (opt.disabled) return;
    if (this.isSelected(opt.value)) {
      this.selected = this.selected.filter(s => s !== opt.value);
    } else {
      this.selected = [...this.selected, opt.value];
    }
    this.onChange(this.selected);
    this.cdr.markForCheck();
  }

  protected deselect(v: string | number): void {
    this.selected = this.selected.filter(s => s !== v);
    this.onChange(this.selected);
    this.cdr.markForCheck();
  }

  protected onDocClick(event: MouseEvent): void {
    if (!(event.target as HTMLElement).closest('iz-multi-select')) {
      this.open = false; this.onTouched(); this.cdr.markForCheck();
    }
  }

  writeValue(v: Array<string | number>): void { this.selected = v ?? []; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: Array<string | number>) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

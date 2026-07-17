import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component,
  forwardRef, inject,
  input, model,
  output
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { IzIconComponent } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-search-input',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzSearchInputComponent), multi: true }],
  template: `
    <div class="iz-search" [class.iz-search--disabled]="disabled()" [class]="'iz-search--' + size()">
      <span class="iz-search__icon" aria-hidden="true"><iz-icon name="search" [size]="16" /></span>
      <input
        class="iz-search__input"
        type="search"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [value]="value"
        [attr.aria-label]="ariaLabel()"
        (input)="onInput($event)"
        (search)="onSearch()"
        (keydown.enter)="onSearch()"
        (blur)="onTouched()"
      />
      @if (value && !disabled()) {
        <button class="iz-search__clear" type="button" aria-label="Clear search" (click)="clear()"><iz-icon name="close" [size]="14" /></button>
      }
    </div>
  `,
  styleUrl: './iz-search-input.component.css',
})
export class IzSearchInputComponent implements ControlValueAccessor {
  readonly placeholder = input('Search...');
  readonly ariaLabel = input('Search');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly disabled = model(false);

  readonly search = output<string>();

  protected value = '';
  private readonly cdr = inject(ChangeDetectorRef);
  protected onChange: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.value = v;
    this.onChange(v);
  }

  protected onSearch(): void {
    this.search.emit(this.value);
  }

  protected clear(): void {
    this.value = '';
    this.onChange('');
    this.search.emit('');
    this.cdr.markForCheck();
  }

  writeValue(v: string): void { this.value = v ?? ''; this.cdr.markForCheck(); }
  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.disabled.set(d); this.cdr.markForCheck(); }
}

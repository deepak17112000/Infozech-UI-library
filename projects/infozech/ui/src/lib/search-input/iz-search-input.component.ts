import {
  ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter,
  forwardRef, Input, inject, Output, booleanAttribute,
} from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'iz-search-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => IzSearchInputComponent), multi: true }],
  template: `
    <div class="iz-search" [class.iz-search--disabled]="disabled" [class]="'iz-search--' + size">
      <span class="iz-search__icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.333 12.667A5.333 5.333 0 1 0 7.333 2a5.333 5.333 0 0 0 0 10.667zM14 14l-2.9-2.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <input
        class="iz-search__input"
        type="search"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [value]="value"
        [attr.aria-label]="ariaLabel"
        (input)="onInput($event)"
        (search)="onSearch()"
        (keydown.enter)="onSearch()"
        (blur)="onTouched()"
      />
      @if (value && !disabled) {
        <button class="iz-search__clear" type="button" aria-label="Clear search" (click)="clear()">✕</button>
      }
    </div>
  `,
  styleUrl: './iz-search-input.component.css',
})
export class IzSearchInputComponent implements ControlValueAccessor {
  @Input() placeholder = 'Search...';
  @Input() ariaLabel = 'Search';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly search = new EventEmitter<string>();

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
  setDisabledState(d: boolean): void { this.disabled = d; this.cdr.markForCheck(); }
}

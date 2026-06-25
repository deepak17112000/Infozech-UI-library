import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'iz-checkbox',
  standalone: true,
  template: `
    <label
      class="iz-checkbox-wrapper"
      [class.iz-checkbox--checked]="checked"
      [class.iz-checkbox--indeterminate]="indeterminate"
      [class.iz-checkbox--disabled]="disabled"
      (click)="toggle()"
    >
      <span class="iz-checkbox-box" role="checkbox" [attr.aria-checked]="indeterminate ? 'mixed' : checked" [attr.aria-disabled]="disabled" tabindex="0" (keydown.space)="toggle()">
        @if (indeterminate) {
          <span class="iz-checkbox-icon iz-checkbox-icon--indeterminate">
            <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
              <path d="M1 1H9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </span>
        } @else if (checked) {
          <span class="iz-checkbox-icon iz-checkbox-icon--checked">
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        }
      </span>
      @if (label) {
        <span class="iz-checkbox-label">{{ label }}</span>
      }
    </label>
  `,
  styleUrls: ['./iz-checkbox.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IzCheckboxComponent),
      multi: true,
    },
  ],
})
export class IzCheckboxComponent implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() label = '';
  @Input({ transform: booleanAttribute }) checked = false;
  @Input({ transform: booleanAttribute }) indeterminate = false;
  @Input({ transform: booleanAttribute }) disabled = false;

  readonly checkedChange = new EventEmitter<boolean>();

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  toggle(): void {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.indeterminate = false;
    this.checkedChange.emit(this.checked);
    this.onChange(this.checked);
    this.onTouched();
    this.cdr.markForCheck();
  }

  writeValue(value: boolean): void {
    this.checked = !!value;
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }
}

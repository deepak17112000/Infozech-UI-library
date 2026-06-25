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
  selector: 'iz-toggle',
  standalone: true,
  template: `
    <label
      class="iz-toggle-wrapper"
      [class.iz-toggle--checked]="checked"
      [class.iz-toggle--disabled]="disabled"
      [class.iz-toggle--sm]="size === 'sm'"
      [class.iz-toggle--md]="size === 'md'"
      (click)="toggle()"
    >
      <span
        class="iz-toggle-track"
        role="switch"
        [attr.aria-checked]="checked"
        [attr.aria-disabled]="disabled"
        tabindex="0"
        (keydown.space)="toggle()"
      >
        <span class="iz-toggle-thumb"></span>
      </span>
      @if (label) {
        <span class="iz-toggle-label">{{ label }}</span>
      }
    </label>
  `,
  styleUrls: ['./iz-toggle.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IzToggleComponent),
      multi: true,
    },
  ],
})
export class IzToggleComponent implements ControlValueAccessor {
  private readonly cdr = inject(ChangeDetectorRef);

  @Input() label = '';
  @Input({ transform: booleanAttribute }) checked = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input() size: 'sm' | 'md' = 'md';

  readonly checkedChange = new EventEmitter<boolean>();

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  toggle(): void {
    if (this.disabled) return;
    this.checked = !this.checked;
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

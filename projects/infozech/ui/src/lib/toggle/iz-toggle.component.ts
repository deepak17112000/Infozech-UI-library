import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  forwardRef,
  inject,
  input,
  model
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'iz-toggle',
  standalone: true,
  template: `
    <label
      class="iz-toggle-wrapper"
      [class.iz-toggle--checked]="checked()"
      [class.iz-toggle--disabled]="disabled()"
      [class.iz-toggle--sm]="size() === 'sm'"
      [class.iz-toggle--md]="size() === 'md'"
      (click)="toggle()"
    >
      <span
        class="iz-toggle-track"
        role="switch"
        [attr.aria-checked]="checked()"
        [attr.aria-disabled]="disabled()"
        tabindex="0"
        (keydown.space)="toggle()"
      >
        <span class="iz-toggle-thumb"></span>
      </span>
      @if (label()) {
        <span class="iz-toggle-label">{{ label() }}</span>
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

  readonly label = input('');
  readonly checked = model(false);
  readonly disabled = model(false);
  readonly size = input<'sm' | 'md'>('md');

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  toggle(): void {
    if (this.disabled()) return;
    const checked = !this.checked();
    this.checked.set(checked);
    this.onChange(checked);
    this.onTouched();
    this.cdr.markForCheck();
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
    this.cdr.markForCheck();
  }
}

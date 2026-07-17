import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  effect,
  ElementRef,
  forwardRef,
  inject,
  QueryList,
  ViewChildren,
  input,
  model,
  output
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * OTP Input component — renders N individual boxes for one-time-password entry.
 *
 * Figma: node 9009:16882 | Selector: iz-otp-input
 * Implements ControlValueAccessor. Auto-advances focus, handles paste, backspace.
 *
 * @example
 * <iz-otp-input [length]="6" (completed)="onOtpComplete($event)" />
 * <iz-otp-input [length]="4" type="alphanumeric" [(ngModel)]="code" />
 */

export type IzOtpType = 'numeric' | 'alphanumeric';

@Component({
  selector: 'iz-otp-input',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IzOtpInputComponent),
      multi: true,
    },
  ],
  template: `
    <div
      class="iz-otp"
      [class.iz-otp--disabled]="disabled()"
      role="group"
      aria-label="One-time password input"
    >
      @for (cell of cells; track $index; let i = $index) {
        <input
          #otpCell
          class="iz-otp__cell"
          [class.iz-otp__cell--filled]="cell.length > 0"
          [class.iz-otp__cell--disabled]="disabled()"
          [type]="type() === 'numeric' ? 'tel' : 'text'"
          [attr.inputmode]="type() === 'numeric' ? 'numeric' : 'text'"
          maxlength="1"
          autocomplete="one-time-code"
          [value]="cell"
          [disabled]="disabled() || null"
          [attr.aria-label]="'Digit ' + (i + 1) + ' of ' + length()"
          (keydown)="onKeyDown($event, i)"
          (input)="onCellInput($event, i)"
          (paste)="onPaste($event, i)"
          (focus)="onFocus(i)"
        />
      }
    </div>
  `,
  styleUrl: './iz-otp-input.component.css',
})
export class IzOtpInputComponent implements ControlValueAccessor, AfterViewInit {
  /** Number of OTP digits/characters. */
  readonly length = input(6);

  /** Restrict to numeric only or allow alphanumeric. */
  readonly type = input<IzOtpType>('numeric');

  /** Disables all cells. */
  readonly disabled = model(false);

  /** Emits the full OTP string when all cells are filled. */
  readonly completed = output<string>();

  /** Emits the current (possibly partial) OTP value on every change. */
  readonly valueChange = output<string>();

  @ViewChildren('otpCell') private readonly cellRefs!: QueryList<ElementRef<HTMLInputElement>>;

  protected cells: string[] = [];

  private readonly cdr = inject(ChangeDetectorRef);

  /**
   * Keep the `cells` array sized to `length()`. Signal inputs do not trigger
   * `ngOnChanges`, so this reactive sync replaces the former lifecycle hook and
   * also seeds the initial cells from the default length.
   */
  private readonly _syncCells = effect(() => {
    const newLen = this.length();
    const old = this.cells;
    this.cells = Array.from({ length: newLen }, (_, i) => old[i] ?? '');
    this.cdr.markForCheck();
  });

  // ── ControlValueAccessor ─────────────────────────────────────────────
  protected onChange: (value: string) => void = () => undefined;
  protected onTouched: () => void             = () => undefined;

  writeValue(value: string | null): void {
    const str = (value ?? '').slice(0, this.length());
    this.cells = Array.from({ length: this.length() }, (_, i) => str[i] ?? '');
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
    this.cdr.markForCheck();
  }

  // ── Lifecycle ────────────────────────────────────────────────────────
  ngAfterViewInit(): void {
    // Sync initial DOM values with cells array
    this.syncCellDom();
  }

  // ── Event handlers ───────────────────────────────────────────────────
  protected onCellInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    let char     = input.value.slice(-1); // take last char if somehow >1

    if (!this.isValidChar(char)) {
      char = '';
    }
    char = char.toUpperCase();

    this.cells[index] = char;
    // Keep DOM in sync
    input.value = char;

    this.emit();

    if (char && index < this.length() - 1) {
      this.focusCell(index + 1);
    }
  }

  protected onKeyDown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Backspace') {
      if (this.cells[index]) {
        this.cells[index] = '';
        (event.target as HTMLInputElement).value = '';
        this.emit();
      } else if (index > 0) {
        this.focusCell(index - 1);
        this.cells[index - 1] = '';
        this.getInput(index - 1)!.value = '';
        this.emit();
      }
      event.preventDefault();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      this.focusCell(index - 1);
      event.preventDefault();
    } else if (event.key === 'ArrowRight' && index < this.length() - 1) {
      this.focusCell(index + 1);
      event.preventDefault();
    } else if (event.key === 'Delete') {
      this.cells[index] = '';
      (event.target as HTMLInputElement).value = '';
      this.emit();
      event.preventDefault();
    }
  }

  protected onPaste(event: ClipboardEvent, startIndex: number): void {
    event.preventDefault();
    const pasted = (event.clipboardData?.getData('text') ?? '')
      .replace(/\s/g, '')
      .toUpperCase();

    let offset = 0;
    for (let i = startIndex; i < this.length() && offset < pasted.length; i++) {
      const char = pasted[offset];
      if (this.isValidChar(char)) {
        this.cells[i] = char;
        const inp = this.getInput(i);
        if (inp) inp.value = char;
        offset++;
      }
    }

    this.emit();
    // Focus last filled cell or next empty
    const lastFilled = Math.min(startIndex + offset, this.length() - 1);
    this.focusCell(lastFilled);
    this.cdr.markForCheck();
  }

  protected onFocus(index: number): void {
    // Select text in the cell so user can overwrite easily
    const inp = this.getInput(index);
    inp?.select();
  }

  // ── Helpers ──────────────────────────────────────────────────────────
  private isValidChar(char: string): boolean {
    if (!char) return false;
    if (this.type() === 'numeric') return /^\d$/.test(char);
    return /^[a-zA-Z0-9]$/.test(char);
  }

  private focusCell(index: number): void {
    const inp = this.getInput(index);
    inp?.focus();
  }

  private getInput(index: number): HTMLInputElement | null {
    return this.cellRefs?.toArray()[index]?.nativeElement ?? null;
  }

  private syncCellDom(): void {
    this.cellRefs?.toArray().forEach((ref, i) => {
      ref.nativeElement.value = this.cells[i] ?? '';
    });
  }

  private emit(): void {
    const value = this.cells.join('');
    this.onChange(value);
    this.valueChange.emit(value);
    this.onTouched();

    if (value.length === this.length() && !this.cells.includes('')) {
      this.completed.emit(value);
    }

    this.cdr.markForCheck();
  }
}

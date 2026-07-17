import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * Form Field — the per-field wrapper used inside `iz-form-layout` (Figma node `9009:16884`):
 * a label with an optional **required** marker above the control, the projected control, and a
 * hint or error message below. Set `fullWidth` to span all grid columns (e.g. a bottom Text Area).
 *
 * Selector: iz-form-field.
 *
 * @example
 * <iz-form-field label="Site Type" required hint="Choose the terrain">
 *   <iz-select [options]="siteTypes" />
 * </iz-form-field>
 * <iz-form-field label="Description" fullWidth>
 *   <iz-textarea placeholder="Enter a description…" />
 * </iz-form-field>
 */
@Component({
  selector: 'iz-form-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-form-field" [class.iz-form-field--full]="fullWidth()">
      @if (label()) {
        <label class="iz-form-field__label" [attr.for]="for() || null">
          {{ label() }}
          @if (required()) {
            <span class="iz-form-field__required" aria-hidden="true">*</span>
          }
        </label>
      }
      <div class="iz-form-field__control">
        <ng-content></ng-content>
      </div>
      @if (error()) {
        <span class="iz-form-field__error" role="alert">{{ error() }}</span>
      } @else if (hint()) {
        <span class="iz-form-field__hint">{{ hint() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-form-field.component.css',
})
export class IzFormFieldComponent {
  /** Field label shown above the control. */
  readonly label = input('');
  /** `for` attribute linking the label to a control id (optional). */
  readonly for = input('');
  /** Show the required `*` marker after the label. */
  readonly required = input(false, { transform: booleanAttribute });
  /** Hint text below the control (hidden while an error is shown). */
  readonly hint = input('');
  /** Error message below the control (takes precedence over hint). */
  readonly error = input('');
  /** Span all grid columns (full-width field, e.g. a Text Area). */
  readonly fullWidth = input(false, { transform: booleanAttribute });
}

import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Button component — primary action trigger.
 *
 * Figma: node 9009:16851 | Selector: iz-button
 * Annotation: 400 variants across Primary/Secondary/Tertiary/Tonal types,
 * five sizes, five icon positions, and four states.
 *
 * @example
 * <iz-button type="primary" size="medium" label="Save Changes" />
 * <iz-button type="secondary" size="small" [disabled]="true" label="Cancel" />
 * <iz-button type="primary" iconLeading="add" label="Add Item" />
 */

export type IzButtonType     = 'primary' | 'secondary' | 'tertiary' | 'tonal';
export type IzButtonSize     = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large';
export type IzIconPosition   = 'none' | 'leading' | 'trailing' | 'both' | 'only';

@Component({
  selector: 'iz-button',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [class]="hostClasses"
      [disabled]="disabled || null"
      [attr.aria-disabled]="disabled"
      [attr.aria-label]="iconPosition === 'only' ? label : null"
      [type]="nativeType"
      (click)="onClick($event)"
    >
      @if (iconLeading && iconPosition !== 'trailing' && iconPosition !== 'only') {
        <span class="iz-btn__icon iz-btn__icon--leading" aria-hidden="true">
          <ng-content select="[izIconLeading]" />
          @if (!hasLeadingSlot) { <i class="iz-icon">{{ iconLeading }}</i> }
        </span>
      }

      @if (iconPosition !== 'only') {
        <span class="iz-btn__label">{{ label }}</span>
        <ng-content />
      }

      @if (iconTrailing && iconPosition !== 'leading' && iconPosition !== 'only') {
        <span class="iz-btn__icon iz-btn__icon--trailing" aria-hidden="true">
          <ng-content select="[izIconTrailing]" />
          @if (!hasTrailingSlot) { <i class="iz-icon">{{ iconTrailing }}</i> }
        </span>
      }

      @if (iconPosition === 'only' && iconLeading) {
        <span class="iz-btn__icon" aria-hidden="true">
          <i class="iz-icon">{{ iconLeading }}</i>
        </span>
      }
    </button>
  `,
  styleUrl: './iz-button.component.css',
})
export class IzButtonComponent {
  /** Visual style of the button. */
  @Input() type: IzButtonType = 'primary';

  /** Size of the button. */
  @Input() size: IzButtonSize = 'medium';

  /** Visible label text. Used as aria-label for icon-only buttons. */
  @Input() label = '';

  /** Material icon name shown before the label. */
  @Input() iconLeading = '';

  /** Material icon name shown after the label. */
  @Input() iconTrailing = '';

  /** Controls icon layout. 'only' renders icon with no label text. */
  @Input() iconPosition: IzIconPosition = 'none';

  /** Disables the button and prevents interaction. */
  @Input({ transform: booleanAttribute }) disabled = false;

  /** Whether to show a loading spinner (disables button while true). */
  @Input({ transform: booleanAttribute }) loading = false;

  /** Native button type attribute. */
  @Input() nativeType: 'button' | 'submit' | 'reset' = 'button';

  /** Emits when the button is clicked and not disabled. */
  @Output() readonly clicked = new EventEmitter<MouseEvent>();

  protected hasLeadingSlot  = false;
  protected hasTrailingSlot = false;

  protected get hostClasses(): string {
    return [
      'iz-btn',
      `iz-btn--${this.type}`,
      `iz-btn--${this.size}`,
      this.disabled || this.loading ? 'iz-btn--disabled' : '',
      this.loading  ? 'iz-btn--loading'  : '',
      this.iconPosition !== 'none' ? `iz-btn--icon-${this.iconPosition}` : '',
    ].filter(Boolean).join(' ');
  }

  protected onClick(event: MouseEvent): void {
    if (!this.disabled && !this.loading) {
      this.clicked.emit(event);
    }
  }
}

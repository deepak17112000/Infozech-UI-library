import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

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
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [class]="hostClasses()"
      [disabled]="(disabled() || loading()) || null"
      [attr.aria-disabled]="disabled()"
      [attr.aria-busy]="loading()"
      [attr.aria-label]="iconPosition() === 'only' ? label() : null"
      [type]="nativeType()"
      (click)="onClick($event)"
    >
      @if (iconLeading() && iconPosition() !== 'trailing' && iconPosition() !== 'only') {
        <span class="iz-btn__icon iz-btn__icon--leading" aria-hidden="true">
          <ng-content select="[izIconLeading]" />
          <iz-icon [name]="$any(iconLeading())" [size]="iconSize()" />
        </span>
      }

      @if (iconPosition() !== 'only') {
        <span class="iz-btn__label">{{ label() }}</span>
        <ng-content />
      }

      @if (iconTrailing() && iconPosition() !== 'leading' && iconPosition() !== 'only') {
        <span class="iz-btn__icon iz-btn__icon--trailing" aria-hidden="true">
          <ng-content select="[izIconTrailing]" />
          <iz-icon [name]="$any(iconTrailing())" [size]="iconSize()" />
        </span>
      }

      @if (iconPosition() === 'only' && iconLeading()) {
        <span class="iz-btn__icon" aria-hidden="true">
          <iz-icon [name]="$any(iconLeading())" [size]="iconSize()" />
        </span>
      }
    </button>
  `,
  styleUrl: './iz-button.component.css',
})
export class IzButtonComponent {
  /** Visual style of the button. */
  readonly type = input<IzButtonType>('primary');

  /** Size of the button. */
  readonly size = input<IzButtonSize>('medium');

  /** Visible label text. Used as aria-label for icon-only buttons. */
  readonly label = input('');

  /** Icon (from the bundled iz-icon set) shown before the label. */
  readonly iconLeading = input<IzIconName | ''>('');

  /** Icon (from the bundled iz-icon set) shown after the label. */
  readonly iconTrailing = input<IzIconName | ''>('');

  /** Controls icon layout. 'only' renders icon with no label text. */
  readonly iconPosition = input<IzIconPosition>('none');

  /** Disables the button and prevents interaction. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Whether to show a loading spinner (disables button while true). */
  readonly loading = input(false, { transform: booleanAttribute });

  /** Native button type attribute. */
  readonly nativeType = input<'button' | 'submit' | 'reset'>('button');

  /** Emits when the button is clicked and not disabled. */
  readonly clicked = output<MouseEvent>();

  /** Icon pixel size derived from button size (matches Figma FA sizing). */
  protected readonly iconSize = computed(() => {
    switch (this.size()) {
      case 'large': return 18;
      case 'medium': return 16;
      default: return 14;
    }
  });

  protected readonly hostClasses = computed(() =>
    [
      'iz-btn',
      `iz-btn--${this.type()}`,
      `iz-btn--${this.size()}`,
      this.disabled() || this.loading() ? 'iz-btn--disabled' : '',
      this.loading() ? 'iz-btn--loading' : '',
      this.iconPosition() !== 'none' ? `iz-btn--icon-${this.iconPosition()}` : '',
    ].filter(Boolean).join(' '),
  );

  protected onClick(event: MouseEvent): void {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit(event);
    }
  }
}

import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Button Group / Switch Button — segmented control for mutually exclusive options.
 *
 * Figma: node 9038:22335 | Selector: iz-button-group
 * Annotation: View toggles (List/Grid/Map), filter mode switching, display density.
 * States: Selected / Unselected × Size: Medium(40px) / Small(36px)
 *
 * @example
 * <iz-button-group [options]="views" [value]="activeView" (valueChange)="activeView=$event" />
 */

export interface IzButtonGroupOption {
  label: string;
  value: string;
  icon?: string;
  disabled?: boolean;
}

export type IzButtonGroupSize = 'small' | 'medium';

@Component({
  selector: 'iz-button-group',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-btn-group" [class]="'iz-btn-group--' + size" role="group" [attr.aria-label]="ariaLabel">
      @for (opt of options; track opt.value) {
        <button
          class="iz-btn-group__btn"
          [class.iz-btn-group__btn--selected]="opt.value === value"
          [disabled]="opt.disabled || null"
          [attr.aria-pressed]="opt.value === value"
          (click)="select(opt.value)"
        >
          @if (opt.icon) {
            <span class="iz-btn-group__icon" aria-hidden="true">
              <i class="iz-icon">{{ opt.icon }}</i>
            </span>
          }
          @if (opt.label) {
            <span class="iz-btn-group__label">{{ opt.label }}</span>
          }
        </button>
      }
    </div>
  `,
  styleUrl: './iz-button-group.component.css',
})
export class IzButtonGroupComponent {
  /** List of toggle options. */
  @Input() options: IzButtonGroupOption[] = [];

  /** Currently selected value. */
  @Input() value = '';

  /** Size variant — medium (40px) or small (36px). */
  @Input() size: IzButtonGroupSize = 'medium';

  /** Accessible label for the group element. */
  @Input() ariaLabel = 'Button group';

  /** Emits the newly selected value on change. */
  @Output() readonly valueChange = new EventEmitter<string>();

  protected select(val: string): void {
    if (val !== this.value) {
      this.value = val;
      this.valueChange.emit(val);
    }
  }
}

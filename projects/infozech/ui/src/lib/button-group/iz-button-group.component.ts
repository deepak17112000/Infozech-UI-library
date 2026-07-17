import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/**
 * Button Group / Switch Button — segmented control for mutually exclusive options.
 *
 * Figma: node 9038:22335 ("Switch / Split Button") | Selectors: iz-button-group, iz-split-button
 * The Figma node is a segmented "switch" (COMPONENT_SET "Button Group" with
 * State=Selected/Unselected × Size=Medium/Small) — this component is its 1:1
 * implementation. `iz-split-button` is provided as an alias selector to match the
 * design-system component index; both selectors render this same component.
 * Annotation: View toggles (List/Grid/Map), filter mode switching, display density.
 * States: Selected / Unselected × Size: Medium(40px) / Small(36px)
 *
 * @example
 * <iz-button-group [options]="views" [value]="activeView" (valueChange)="activeView=$event" />
 * <iz-split-button [options]="views" [(value)]="activeView" />
 */

export interface IzButtonGroupOption {
  label: string;
  value: string;
  icon?: IzIconName;
  disabled?: boolean;
}

export type IzButtonGroupSize = 'small' | 'medium';

@Component({
  selector: 'iz-button-group, iz-split-button',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-btn-group" [class]="'iz-btn-group--' + size()" role="group" [attr.aria-label]="ariaLabel()">
      @for (opt of options(); track opt.value) {
        <button
          class="iz-btn-group__btn"
          [class.iz-btn-group__btn--selected]="opt.value === value()"
          [disabled]="opt.disabled || null"
          [attr.aria-pressed]="opt.value === value()"
          (click)="select(opt.value)"
        >
          @if (opt.icon) {
            <span class="iz-btn-group__icon" aria-hidden="true">
              <iz-icon [name]="opt.icon" [size]="16" />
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
  readonly options = input<IzButtonGroupOption[]>([]);

  /** Currently selected value. Two-way bindable; emits `valueChange`. */
  readonly value = model('');

  /** Size variant — medium (40px) or small (36px). */
  readonly size = input<IzButtonGroupSize>('medium');

  /** Accessible label for the group element. */
  readonly ariaLabel = input('Button group');

  protected select(val: string): void {
    if (val !== this.value()) {
      this.value.set(val);
    }
  }
}

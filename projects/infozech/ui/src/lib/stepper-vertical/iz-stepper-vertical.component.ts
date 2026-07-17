import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Represents a single step in the vertical stepper.
 * Reuses the same shape as the horizontal stepper for consistency.
 */
export interface IzStep {
  /** Display label for the step. */
  label: string;
  /** Optional secondary text below the label. */
  subtitle?: string;
  /** Visual and semantic status of the step. */
  status: 'pending' | 'active' | 'completed' | 'error';
}

/**
 * IzStepperVerticalComponent
 *
 * Vertical step-by-step progress indicator. Displays a sequence of named
 * steps arranged vertically with status icons and vertical connector lines
 * between steps. Clickable steps emit `stepClick` events.
 *
 * Figma node: 9009:16896
 *
 * @example
 * ```html
 * <iz-stepper-vertical
 *   [steps]="steps"
 *   [activeStep]="currentStep"
 *   (stepClick)="onStepClick($event)"
 * ></iz-stepper-vertical>
 * ```
 */
@Component({
  selector: 'iz-stepper-vertical',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="iz-stepper-vertical" role="list" aria-label="Progress steps">
      @for (step of steps(); track $index; let i = $index; let isLast = $last) {
        <li
          class="iz-stepper-vertical__step"
          [class]="'iz-stepper-vertical__step--' + step.status"
          [attr.aria-current]="step.status === 'active' ? 'step' : null"
        >
          <div class="iz-stepper-vertical__left">
            <button
              class="iz-stepper-vertical__icon-btn"
              type="button"
              [attr.aria-label]="'Step ' + (i + 1) + ': ' + step.label + ' (' + step.status + ')'"
              (click)="onStepClick(i)"
            >
              <span class="iz-stepper-vertical__icon" aria-hidden="true">
                @if (step.status === 'completed') {
                  <iz-icon name="check" [size]="16" />
                } @else if (step.status === 'error') {
                  !
                } @else {
                  {{ i + 1 }}
                }
              </span>
            </button>
            @if (!isLast) {
              <div class="iz-stepper-vertical__connector" aria-hidden="true"></div>
            }
          </div>
          <div class="iz-stepper-vertical__text">
            <span class="iz-stepper-vertical__label">{{ step.label }}</span>
            @if (step.subtitle) {
              <span class="iz-stepper-vertical__subtitle">{{ step.subtitle }}</span>
            }
          </div>
        </li>
      }
    </ol>
  `,
  styleUrl: './iz-stepper-vertical.component.css',
})
export class IzStepperVerticalComponent {
  /**
   * Array of step definitions to display.
   */
  readonly steps = input<IzStep[]>([]);

  /**
   * Zero-based index of the currently active step.
   * @default 0
   */
  readonly activeStep = input<number>(0);

  /**
   * Emits the zero-based index of the step the user clicked.
   */
  readonly stepClick = output<number>();

  /** Handles step click and emits the step index. */
  onStepClick(index: number): void {
    this.stepClick.emit(index);
  }
}

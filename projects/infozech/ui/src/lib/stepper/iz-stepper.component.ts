import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Represents a single step in the stepper.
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
 * IzStepperComponent
 *
 * Horizontal step-by-step progress indicator. Displays a sequence of named
 * steps with status icons (pending, active, completed, error) and connector
 * lines between steps. Clickable steps emit `stepClick` events.
 *
 * Figma node: 9009:16895
 *
 * @example
 * ```html
 * <iz-stepper
 *   [steps]="steps"
 *   [activeStep]="currentStep"
 *   (stepClick)="onStepClick($event)"
 * ></iz-stepper>
 * ```
 */
@Component({
  selector: 'iz-stepper',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="iz-stepper" role="list" aria-label="Progress steps">
      @for (step of steps(); track $index; let i = $index; let isLast = $last) {
        <li
          class="iz-stepper__step"
          [class]="'iz-stepper__step--' + step.status"
          [attr.aria-current]="step.status === 'active' ? 'step' : null"
        >
          <button
            class="iz-stepper__step-inner"
            type="button"
            [attr.aria-label]="'Step ' + (i + 1) + ': ' + step.label + ' (' + step.status + ')'"
            (click)="onStepClick(i)"
          >
            <span class="iz-stepper__icon" aria-hidden="true">
              @if (step.status === 'completed') {
                <iz-icon name="check" [size]="16" />
              } @else if (step.status === 'error') {
                !
              } @else {
                {{ i + 1 }}
              }
            </span>
            <div class="iz-stepper__text">
              <span class="iz-stepper__label">{{ step.label }}</span>
              @if (step.subtitle) {
                <span class="iz-stepper__subtitle">{{ step.subtitle }}</span>
              }
            </div>
          </button>
          @if (!isLast) {
            <div class="iz-stepper__connector" aria-hidden="true"></div>
          }
        </li>
      }
    </ol>
  `,
  styleUrl: './iz-stepper.component.css',
})
export class IzStepperComponent {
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

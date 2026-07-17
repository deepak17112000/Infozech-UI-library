import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/** Progress state — colours the filled segments (Figma node 9009:16941). */
export type IzStepProgressStatus = 'default' | 'ontrack' | 'error' | 'inactive';

/**
 * Step Progress — a **segmented** progress bar (Figma node `9009:16941`): N discrete segments that
 * fill as steps complete, with a `status` that colours the fill (default = brand, `ontrack` = green,
 * `error` = red, `inactive` = grey) and an optional "Step X / Y — name" label. Distinct from the
 * continuous `iz-progress-bar` and the numbered `iz-stepper`.
 *
 * @example
 * <iz-step-progress [currentStep]="3" [totalSteps]="5" status="ontrack" stepLabel="Review" />
 */
@Component({
  selector: 'iz-step-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-step-progress iz-step-progress--{{ status() }}" role="progressbar" [attr.aria-valuenow]="currentStep()" [attr.aria-valuemin]="1" [attr.aria-valuemax]="totalSteps()" [attr.aria-label]="'Step ' + currentStep() + ' of ' + totalSteps()">
      @if (showLabel()) {
        <div class="iz-step-progress__label">
          <span class="iz-step-progress__current">Step {{ currentStep() }}</span>
          <span class="iz-step-progress__separator">/</span>
          <span class="iz-step-progress__total">{{ totalSteps() }}</span>
          @if (stepLabel()) { <span class="iz-step-progress__name">— {{ stepLabel() }}</span> }
        </div>
      }
      <div class="iz-step-progress__track">
        @for (step of stepArray; track $index) {
          <div
            class="iz-step-progress__segment"
            [class.iz-step-progress__segment--complete]="($index + 1) < currentStep()"
            [class.iz-step-progress__segment--active]="($index + 1) === currentStep()"
          ></div>
        }
      </div>
    </div>
  `,
  styleUrl: './iz-step-progress.component.css',
})
export class IzStepProgressComponent {
  readonly currentStep = input(1);
  readonly totalSteps = input(5);
  readonly stepLabel = input('');
  readonly showLabel = input(true, { transform: booleanAttribute });
  /** Colour state of the filled segments. */
  readonly status = input<IzStepProgressStatus>('default');

  protected get stepArray(): number[] {
    return Array.from({ length: this.totalSteps() }, (_, i) => i);
  }
}

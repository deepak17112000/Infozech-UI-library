import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'iz-step-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-step-progress" role="progressbar" [attr.aria-valuenow]="currentStep" [attr.aria-valuemin]="1" [attr.aria-valuemax]="totalSteps" [attr.aria-label]="'Step ' + currentStep + ' of ' + totalSteps">
      @if (showLabel) {
        <div class="iz-step-progress__label">
          <span class="iz-step-progress__current">Step {{ currentStep }}</span>
          <span class="iz-step-progress__separator">/</span>
          <span class="iz-step-progress__total">{{ totalSteps }}</span>
          @if (stepLabel) { <span class="iz-step-progress__name">— {{ stepLabel }}</span> }
        </div>
      }
      <div class="iz-step-progress__track">
        @for (step of stepArray; track $index) {
          <div
            class="iz-step-progress__segment"
            [class.iz-step-progress__segment--complete]="($index + 1) < currentStep"
            [class.iz-step-progress__segment--active]="($index + 1) === currentStep"
          ></div>
        }
      </div>
    </div>
  `,
  styleUrl: './iz-step-progress.component.css',
})
export class IzStepProgressComponent {
  @Input() currentStep = 1;
  @Input() totalSteps = 5;
  @Input() stepLabel = '';
  @Input({ transform: booleanAttribute }) showLabel = true;

  protected get stepArray(): number[] {
    return Array.from({ length: this.totalSteps }, (_, i) => i);
  }
}

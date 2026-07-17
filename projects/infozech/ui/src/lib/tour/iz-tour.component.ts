import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  booleanAttribute,
  input,
  output
} from '@angular/core';

/** A single step in a product tour. */
export interface IzTourStep {
  /** Step heading displayed in the card. */
  title: string;
  /** Explanatory body text for this step. */
  content: string;
  /** Optional CSS selector of the element this step should highlight. */
  target?: string;
}

/**
 * IzTourComponent — Product tour / onboarding walkthrough overlay.
 *
 * Shows a centered card that steps through an array of IzTourStep items.
 * Navigation (next/prev) and skipping are controlled internally.
 * Emits `completed` on finish and `skipped` on skip.
 *
 * Figma node: 9009:16938
 *
 * @example
 * <iz-tour
 *   [steps]="tourSteps"
 *   [active]="showTour"
 *   (completed)="showTour=false"
 *   (skipped)="showTour=false"
 * ></iz-tour>
 */
@Component({
  selector: 'iz-tour',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (active() && steps().length > 0) {
      <div class="iz-tour-overlay" aria-live="polite">
        <div
          class="iz-tour-card"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="currentStepData?.title"
        >
          <div class="iz-tour-card__header">
            <span class="iz-tour-card__step-indicator">
              Step {{ currentStep + 1 }} of {{ steps().length }}
            </span>
            <button
              class="iz-tour-card__skip"
              type="button"
              (click)="skip()"
            >Skip tour</button>
          </div>
          <h3 class="iz-tour-card__title">{{ currentStepData?.title }}</h3>
          <p class="iz-tour-card__content">{{ currentStepData?.content }}</p>
          <div class="iz-tour-card__dots">
            @for (s of steps(); track $index; let i = $index) {
              <span
                class="iz-tour-card__dot"
                [class.iz-tour-card__dot--active]="i === currentStep"
              ></span>
            }
          </div>
          <div class="iz-tour-card__actions">
            @if (currentStep > 0) {
              <button
                class="iz-btn iz-btn--ghost"
                type="button"
                (click)="prev()"
              >Back</button>
            }
            <span class="iz-tour-card__spacer"></span>
            @if (currentStep < steps().length - 1) {
              <button
                class="iz-btn iz-btn--primary"
                type="button"
                (click)="next()"
              >Next</button>
            } @else {
              <button
                class="iz-btn iz-btn--primary"
                type="button"
                (click)="finish()"
              >Finish</button>
            }
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './iz-tour.component.css',
})
export class IzTourComponent implements OnInit {
  /** Array of tour steps to walk through. */
  readonly steps = input<IzTourStep[]>([]);

  /** Controls tour visibility. */
  readonly active = input<boolean, unknown>(false, { transform: booleanAttribute });

  /** Zero-based index of the step to start on. */
  readonly startStep = input<number>(0);

  /** Emitted when the user reaches the end and clicks Finish. */
  readonly completed = output<void>();

  /** Emitted when the user clicks Skip tour. */
  readonly skipped = output<void>();

  /** Zero-based index of the currently displayed step. */
  currentStep: number = 0;

  ngOnInit(): void {
    this.currentStep = this.startStep();
  }

  /** Returns the step object for the current index, or null if out of range. */
  get currentStepData(): IzTourStep | null {
    return this.steps()[this.currentStep] ?? null;
  }

  /** Advances to the next step. */
  next(): void {
    if (this.currentStep < this.steps().length - 1) {
      this.currentStep++;
    }
  }

  /** Goes back to the previous step. */
  prev(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  /** Skips the entire tour and emits skipped. */
  skip(): void {
    this.skipped.emit();
  }

  /** Completes the tour and emits completed. */
  finish(): void {
    this.completed.emit();
  }
}

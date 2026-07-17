import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

export type IzErrorVariant = '404' | '500' | '403' | 'generic' | 'offline';

@Component({
  selector: 'iz-error-state',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-error-state" role="alert">
      @if (errorIcon) {
        <span class="iz-error-state__icon" aria-hidden="true"><iz-icon [name]="errorIcon" [size]="48" /></span>
      } @else {
        <span class="iz-error-state__code" aria-hidden="true">{{ errorCode }}</span>
      }
      <h2 class="iz-error-state__title">{{ errorTitle }}</h2>
      <p class="iz-error-state__message">{{ errorMessage }}</p>
      <div class="iz-error-state__actions">
        @if (showRetry()) {
          <button class="iz-error-state__btn iz-error-state__btn--primary" type="button" (click)="retry.emit()">
            Try again
          </button>
        }
        @if (showHome()) {
          <button class="iz-error-state__btn iz-error-state__btn--ghost" type="button" (click)="goHome.emit()">
            Go to home
          </button>
        }
      </div>
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-error-state.component.css',
})
export class IzErrorStateComponent {
  readonly variant = input<IzErrorVariant>('generic');
  readonly title = input('');
  readonly message = input('');
  readonly showRetry = input(true);
  readonly showHome = input(true);

  readonly retry = output<void>();
  readonly goHome = output<void>();

  private readonly variantMap: Record<IzErrorVariant, { code: string; title: string; message: string; icon?: IzIconName }> = {
    '404': { code: '404', title: 'Page not found', message: "The page you're looking for doesn't exist or has been moved." },
    '500': { code: '500', title: 'Server error', message: 'Something went wrong on our end. Please try again later.' },
    '403': { code: '403', title: 'Access denied', message: "You don't have permission to view this page." },
    'generic': { code: '', icon: 'alert-triangle', title: 'Something went wrong', message: 'An unexpected error occurred. Please try again.' },
    'offline': { code: '', icon: 'alert-circle', title: 'No connection', message: "You appear to be offline. Check your internet connection and try again." },
  };

  get errorCode(): string { return this.variantMap[this.variant()].code; }
  get errorIcon(): IzIconName | undefined { return this.variantMap[this.variant()].icon; }
  get errorTitle(): string { return this.title() || this.variantMap[this.variant()].title; }
  get errorMessage(): string { return this.message() || this.variantMap[this.variant()].message; }
}

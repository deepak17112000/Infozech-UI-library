import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  booleanAttribute,
  inject,
  input,
  output
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';
import { IzButtonComponent } from '../button/iz-button.component';

export type IzStatusBannerVariant = 'info' | 'success' | 'warning' | 'error';

/**
 * System Status Banner — Figma node `9009:16937`: a full-width, **light-tinted** banner with a
 * status icon, a **bold colored title**, a supporting message, and an optional primary **CTA**
 * button (reuses `iz-button`) on the right; optionally dismissible. Variants: info / success /
 * warning / error.
 *
 * @example
 * <iz-status-banner variant="warning" title="Action Required"
 *   message="The lease of this site is expiring today."
 *   actionLabel="Renew now" (action)="renew()" (dismissed)="hide()" />
 */
@Component({
  selector: 'iz-status-banner',
  standalone: true,
  imports: [IzIconComponent, IzButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible) {
      <div class="iz-status-banner iz-status-banner--{{ variant() }}" role="banner">
        <span class="iz-status-banner__icon" aria-hidden="true">
          <iz-icon [name]="icon() || variantIcon" [size]="18" />
        </span>

        <div class="iz-status-banner__content">
          @if (title()) {
            <p class="iz-status-banner__title">{{ title() }}</p>
          }
          <p class="iz-status-banner__message">{{ message() }}<ng-content></ng-content></p>
        </div>

        <div class="iz-status-banner__actions">
          @if (actionLabel()) {
            <iz-button
              type="primary"
              size="small"
              [label]="actionLabel()"
              iconTrailing="arrow-right"
              (clicked)="action.emit()"
            />
          }
          @if (dismissible()) {
            <button
              class="iz-status-banner__close"
              type="button"
              aria-label="Dismiss"
              (click)="dismiss()"
            ><iz-icon name="close" [size]="16" /></button>
          }
        </div>
      </div>
    }
  `,
  styleUrl: './iz-status-banner.component.css',
})
export class IzStatusBannerComponent {
  private readonly cdr = inject(ChangeDetectorRef);

  /** Bold title shown above the message (Figma). */
  readonly title = input<string>('');

  /** Primary status message text. Can also project content via ng-content. */
  readonly message = input<string>('');

  /** Visual variant controlling background color and icon. */
  readonly variant = input<IzStatusBannerVariant>('info');

  /** When true, shows a dismiss button that hides the banner. */
  readonly dismissible = input<boolean, unknown>(true, { transform: booleanAttribute });

  /** Override the variant's default icon. */
  readonly icon = input<IzIconName | ''>('');

  /** Label for the primary CTA button (hidden when empty). */
  readonly actionLabel = input<string>('');

  /** Emitted when the CTA button is clicked. */
  readonly action = output<void>();

  /** Emitted when the user dismisses the banner. */
  readonly dismissed = output<void>();

  /** Controls banner visibility after dismissal. */
  visible = true;

  /** Returns the default icon for the current variant. */
  get variantIcon(): IzIconName {
    const icons: Record<IzStatusBannerVariant, IzIconName> = {
      info: 'info',
      success: 'check-circle',
      warning: 'alert-triangle',
      error: 'x-circle',
    };
    return icons[this.variant()];
  }

  /** Hides the banner and emits the dismissed event. */
  dismiss(): void {
    this.visible = false;
    this.dismissed.emit();
    this.cdr.markForCheck();
  }
}

import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
  inject,
} from '@angular/core';

/**
 * IzStatusBannerComponent — Full-width top-of-page system status bar.
 *
 * Used for maintenance notices, outage alerts, or global information banners.
 * Supports info, success, warning, and error variants with an optional dismiss button.
 * Accepts a custom icon or falls back to the variant default.
 *
 * Figma node: 9009:16937
 *
 * @example
 * <iz-status-banner variant="warning" [dismissible]="true" (dismissed)="onDismissed()">
 *   Scheduled maintenance on Sunday 02:00–04:00 UTC.
 * </iz-status-banner>
 */
@Component({
  selector: 'iz-status-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible) {
      <div
        class="iz-status-banner iz-status-banner--{{ variant }}"
        role="banner"
      >
        <span class="iz-status-banner__icon" aria-hidden="true">{{ icon || variantIcon }}</span>
        <p class="iz-status-banner__message">
          {{ message }}<ng-content></ng-content>
        </p>
        @if (dismissible) {
          <button
            class="iz-status-banner__close"
            type="button"
            aria-label="Dismiss"
            (click)="dismiss()"
          >✕</button>
        }
      </div>
    }
  `,
  styleUrl: './iz-status-banner.component.css',
})
export class IzStatusBannerComponent {
  private readonly cdr = inject(ChangeDetectorRef);

  /** Primary status message text. Can also project content via ng-content. */
  @Input() message: string = '';

  /** Visual variant controlling background color and icon. */
  @Input() variant: 'info' | 'success' | 'warning' | 'error' = 'info';

  /** When true, shows a dismiss button that hides the banner. */
  @Input({ transform: booleanAttribute }) dismissible: boolean = true;

  /** Custom icon string. Falls back to variant default when empty. */
  @Input() icon: string = '';

  /** Emitted when the user dismisses the banner. */
  @Output() dismissed = new EventEmitter<void>();

  /** Controls banner visibility after dismissal. */
  visible: boolean = true;

  /** Returns the default icon character for the current variant. */
  get variantIcon(): string {
    const icons: Record<'info' | 'success' | 'warning' | 'error', string> = {
      info: 'ⓘ',
      success: '✓',
      warning: '!',
      error: '✕',
    };
    return icons[this.variant];
  }

  /** Hides the banner and emits the dismissed event. */
  dismiss(): void {
    this.visible = false;
    this.dismissed.emit();
    this.cdr.markForCheck();
  }
}

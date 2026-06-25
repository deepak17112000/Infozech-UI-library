import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';

/**
 * IzAlertComponent — Inline alert banner for contextual feedback messages.
 *
 * Displays a styled message with an optional title, icon, and dismiss button.
 * Supports info, success, warning, and error variants.
 *
 * Figma node: 9009:16929
 *
 * @example
 * <iz-alert variant="success" title="Saved!" [dismissible]="true" (dismissed)="onDismissed()">
 *   Your changes have been saved successfully.
 * </iz-alert>
 */
@Component({
  selector: 'iz-alert',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible) {
      <div
        class="iz-alert iz-alert--{{ variant }}"
        role="alert"
        aria-live="polite"
      >
        <span class="iz-alert__icon" aria-hidden="true">{{ icon || variantIcon }}</span>
        <div class="iz-alert__body">
          @if (title) {
            <p class="iz-alert__title">{{ title }}</p>
          }
          <p class="iz-alert__message"><ng-content></ng-content></p>
        </div>
        @if (dismissible) {
          <button
            class="iz-alert__dismiss"
            type="button"
            aria-label="Dismiss"
            (click)="dismiss()"
          >✕</button>
        }
      </div>
    }
  `,
  styleUrl: './iz-alert.component.css',
})
export class IzAlertComponent {
  /** Visual variant controlling colors and icon. */
  @Input() variant: 'info' | 'success' | 'warning' | 'error' = 'info';

  /** Optional bold title displayed above the message. */
  @Input() title: string = '';

  /** When true, shows a dismiss button that hides the alert. */
  @Input({ transform: booleanAttribute }) dismissible: boolean = false;

  /** Custom icon string. Falls back to variant default when empty. */
  @Input() icon: string = '';

  /** Emitted when the user dismisses the alert. */
  @Output() dismissed = new EventEmitter<void>();

  /** Controls visibility after dismissal. */
  visible = true;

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

  /** Hides the alert and emits the dismissed event. */
  dismiss(): void {
    this.visible = false;
    this.dismissed.emit();
  }
}

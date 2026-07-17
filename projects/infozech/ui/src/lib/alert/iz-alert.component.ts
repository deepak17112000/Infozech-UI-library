import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

export type IzAlertVariant = 'info' | 'success' | 'warning' | 'error';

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
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible) {
      <div
        class="iz-alert iz-alert--{{ variant() }}"
        role="alert"
        aria-live="polite"
      >
        <span class="iz-alert__icon" aria-hidden="true">
          <iz-icon [name]="icon() || variantIcon" [size]="18" />
        </span>
        <div class="iz-alert__body">
          @if (title()) {
            <p class="iz-alert__title">{{ title() }}</p>
          }
          <p class="iz-alert__message"><ng-content></ng-content></p>
        </div>
        @if (dismissible()) {
          <button
            class="iz-alert__dismiss"
            type="button"
            aria-label="Dismiss"
            (click)="dismiss()"
          ><iz-icon name="close" [size]="16" /></button>
        }
      </div>
    }
  `,
  styleUrl: './iz-alert.component.css',
})
export class IzAlertComponent {
  /** Visual variant controlling colors and icon. */
  readonly variant = input<IzAlertVariant>('info');

  /** Optional bold title displayed above the message. */
  readonly title = input<string>('');

  /** When true, shows a dismiss button that hides the alert. */
  readonly dismissible = input<boolean, unknown>(false, { transform: booleanAttribute });

  /** Override the variant's default icon. */
  readonly icon = input<IzIconName | ''>('');

  /** Emitted when the user dismisses the alert. */
  readonly dismissed = output<void>();

  /** Controls visibility after dismissal. */
  visible = true;

  /** Default icon for the current variant. */
  get variantIcon(): IzIconName {
    const icons: Record<IzAlertVariant, IzIconName> = {
      info: 'info',
      success: 'check-circle',
      warning: 'alert-triangle',
      error: 'x-circle',
    };
    return icons[this.variant()];
  }

  /** Hides the alert and emits the dismissed event. */
  dismiss(): void {
    this.visible = false;
    this.dismissed.emit();
  }
}

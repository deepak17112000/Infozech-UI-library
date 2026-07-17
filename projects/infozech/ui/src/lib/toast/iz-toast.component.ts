import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/** A single toast notification item. */
export interface IzToastItem {
  /** Unique identifier for the toast. */
  id: string;
  /** Primary message text. */
  message: string;
  /** Optional bold title above the message. */
  title?: string;
  /** Visual variant controlling color and icon. */
  variant: 'info' | 'success' | 'warning' | 'error';
  /** Auto-dismiss duration in milliseconds (consumer must handle). */
  duration?: number;
}

/**
 * IzToastComponent — Fixed-position toast notification container.
 *
 * Renders a stack of toast messages at one of four screen corners.
 * The parent component manages the toasts array; this component handles
 * display and emits dismiss events by toast ID.
 *
 * Figma node: 9009:16930
 *
 * @example
 * <iz-toast [toasts]="toasts" position="top-right" (toastDismissed)="remove($event)"></iz-toast>
 */
@Component({
  selector: 'iz-toast',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-toast-container iz-toast-container--{{ position() }}"
      aria-live="polite"
      aria-atomic="false"
    >
      @for (toast of toasts(); track toast.id) {
        <div class="iz-toast iz-toast--{{ toast.variant }}" role="status">
          <span class="iz-toast__icon" aria-hidden="true"><iz-icon [name]="variantIcon(toast.variant)" [size]="18" /></span>
          <div class="iz-toast__body">
            @if (toast.title) {
              <p class="iz-toast__title">{{ toast.title }}</p>
            }
            <p class="iz-toast__message">{{ toast.message }}</p>
          </div>
          <button
            class="iz-toast__close"
            type="button"
            [attr.aria-label]="'Dismiss: ' + toast.message"
            (click)="toastDismissed.emit(toast.id)"
          ><iz-icon name="close" [size]="16" /></button>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-toast.component.css',
})
export class IzToastComponent {
  /** Array of toast items to display. */
  readonly toasts = input<IzToastItem[]>([]);

  /** Screen corner where the toast stack appears. */
  readonly position = input<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'>('top-right');

  /** Emits the id of the toast the user dismissed. */
  readonly toastDismissed = output<string>();

  /** Returns the icon for the given variant. */
  variantIcon(variant: IzToastItem['variant']): IzIconName {
    const icons: Record<IzToastItem['variant'], IzIconName> = {
      info: 'info',
      success: 'check-circle',
      warning: 'alert-triangle',
      error: 'x-circle',
    };
    return icons[variant];
  }
}

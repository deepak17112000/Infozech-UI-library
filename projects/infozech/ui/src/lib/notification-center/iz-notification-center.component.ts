import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output
} from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

/** A single notification item displayed in the notification center. */
export interface IzNotification {
  /** Unique identifier. */
  id: string;
  /** Bold notification heading. */
  title: string;
  /** Descriptive body text. */
  message: string;
  /** Human-readable timestamp (e.g. "2 hours ago"). */
  time: string;
  /** Whether the user has already read this notification. */
  read: boolean;
  /** Optional variant controlling the dot accent color. */
  variant?: 'info' | 'success' | 'warning' | 'error';
  /** Optional avatar image URL (Figma shows a 48px avatar). */
  avatar?: string;
  /** Optional initials fallback when no avatar image is given. */
  initials?: string;
}

/**
 * IzNotificationCenterComponent — Slide-in panel listing user notifications.
 *
 * Renders as a fixed right-side panel when `open` is true.
 * Emits events for individual notification reads, mark-all-read, and close.
 *
 * Figma node: 9009:16935
 *
 * @example
 * <iz-notification-center
 *   [notifications]="notifications"
 *   [open]="panelOpen"
 *   (notificationRead)="markRead($event)"
 *   (allRead)="markAllRead()"
 *   (closed)="panelOpen=false"
 * ></iz-notification-center>
 */
@Component({
  selector: 'iz-notification-center',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="iz-notif-panel"
        role="region"
        aria-label="Notifications"
      >
        <div class="iz-notif-panel__header">
          <h3 class="iz-notif-panel__title">Notifications</h3>
          <button
            class="iz-notif-panel__mark-all"
            type="button"
            (click)="allRead.emit()"
          >Mark all as read</button>
          <button
            class="iz-notif-panel__close"
            type="button"
            aria-label="Close"
            (click)="closed.emit()"
          ><iz-icon name="close" [size]="18" /></button>
        </div>
        <div class="iz-notif-panel__list">
          @if (notifications().length === 0) {
            <div class="iz-notif-panel__empty">No notifications</div>
          }
          @for (n of notifications(); track n.id) {
            <button
              class="iz-notif iz-notif--{{ n.variant || 'info' }}"
              [class.iz-notif--unread]="!n.read"
              type="button"
              (click)="notificationRead.emit(n.id)"
            >
              @if (n.avatar || n.initials) {
                <span class="iz-notif__avatar" aria-hidden="true">
                  @if (n.avatar) {
                    <img class="iz-notif__avatar-img" [src]="n.avatar" alt="" />
                  } @else {
                    {{ n.initials }}
                  }
                </span>
              } @else {
                <span class="iz-notif__dot" aria-hidden="true"></span>
              }
              <div class="iz-notif__body">
                <p class="iz-notif__title">{{ n.title }}</p>
                <p class="iz-notif__message">{{ n.message }}</p>
                <time class="iz-notif__time">{{ n.time }}</time>
              </div>
            </button>
          }
        </div>
      </div>
    }
  `,
  styleUrl: './iz-notification-center.component.css',
})
export class IzNotificationCenterComponent {
  /** List of notifications to display. */
  readonly notifications = input<IzNotification[]>([]);

  /** Controls panel visibility. */
  readonly open = input<boolean, unknown>(false, { transform: booleanAttribute });

  /** Emits the id of the notification the user clicked. */
  readonly notificationRead = output<string>();

  /** Emitted when the user clicks "Mark all as read". */
  readonly allRead = output<void>();

  /** Emitted when the user closes the panel. */
  readonly closed = output<void>();
}

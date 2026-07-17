import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output,
} from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

/** Logged-in user shown in the avatar menu. */
export interface TopNavUser {
  name: string;
  email: string;
  avatar?: string;
}

/**
 * Top Navigation — page-level top bar: optional back button, title, and right-side
 * utility actions (apps grid, notifications bell with count, user/avatar menu).
 *
 * Figma: node 9009:16886. White surface, bottom border, 56px tall.
 *
 * @example
 * <iz-top-nav title="Dashboard" [showBack]="true" (back)="goBack()"
 *             [user]="user" [showNotifications]="true" [notificationCount]="3" />
 */
@Component({
  selector: 'iz-top-nav',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-top-nav.component.html',
  styleUrl: './iz-top-nav.component.css',
})
export class IzTopNavComponent {
  /** Page title shown beside the (optional) back button. */
  readonly title = input('');
  /** Show a back button on the left. */
  readonly showBack = input(false, { transform: booleanAttribute });
  /** Accessible label for the back button. */
  readonly backLabel = input('Back');
  /** Show the apps-grid action. */
  readonly showApps = input(false, { transform: booleanAttribute });
  /** Show the notifications bell. */
  readonly showNotifications = input(false, { transform: booleanAttribute });
  /** Unread notification count (0 hides the dot). */
  readonly notificationCount = input(0);
  /** Logged-in user; omit to hide the avatar menu. */
  readonly user = input<TopNavUser | null>(null);
  /** Draw a bottom border. */
  readonly elevated = input(true, { transform: booleanAttribute });

  /** Emitted when the back button is clicked. */
  readonly back = output<void>();
  /** Emitted when the apps-grid action is clicked. */
  readonly appsClick = output<void>();
  /** Emitted when the notifications bell is clicked. */
  readonly notificationsClick = output<void>();

  protected userMenuOpen = false;

  protected toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  protected getInitials(name: string): string {
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  Input,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/**
 * Top navigation bar with brand logo, nav items, and user menu.
 *
 * Selector: iz-top-nav
 *
 * @example
 * <iz-top-nav [brand]="brand" [items]="navItems" [user]="currentUser" />
 */

export interface TopNavBrand {
  logo: string;
  name: string;
}

export interface TopNavItem {
  label: string;
  route: string;
  icon?: string;
  badge?: string;
}

export interface TopNavUser {
  name: string;
  avatar?: string;
  email: string;
}

@Component({
  selector: 'iz-top-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="iz-top-nav" role="navigation" aria-label="Main navigation">
      <div class="iz-top-nav__inner">

        <!-- Brand -->
        @if (brand) {
          <a class="iz-top-nav__brand" [routerLink]="['/']" [attr.aria-label]="brand.name + ' home'">
            @if (brand.logo) {
              <img class="iz-top-nav__logo" [src]="brand.logo" [alt]="brand.name" />
            }
            <span class="iz-top-nav__brand-name">{{ brand.name }}</span>
          </a>
        }

        <!-- Nav Items -->
        <ul class="iz-top-nav__items" role="list">
          @for (item of items; track item.route) {
            <li class="iz-top-nav__item" role="listitem">
              <a
                class="iz-top-nav__link"
                [routerLink]="item.route"
                routerLinkActive="iz-top-nav__link--active"
                [attr.aria-label]="item.label"
              >
                @if (item.icon) {
                  <span class="iz-top-nav__link-icon" aria-hidden="true">{{ item.icon }}</span>
                }
                <span class="iz-top-nav__link-label">{{ item.label }}</span>
                @if (item.badge) {
                  <span class="iz-top-nav__badge" [attr.aria-label]="item.badge + ' notifications'">
                    {{ item.badge }}
                  </span>
                }
              </a>
            </li>
          }
        </ul>

        <!-- Slot for extra actions -->
        <div class="iz-top-nav__actions">
          <ng-content select="[topNavActions]" />
        </div>

        <!-- User Menu -->
        @if (user) {
          <div class="iz-top-nav__user">
            <button
              class="iz-top-nav__user-btn"
              type="button"
              [attr.aria-expanded]="userMenuOpen"
              aria-haspopup="menu"
              [attr.aria-label]="'User menu for ' + user.name"
              (click)="toggleUserMenu()"
            >
              @if (user.avatar) {
                <img
                  class="iz-top-nav__avatar"
                  [src]="user.avatar"
                  [alt]="user.name"
                />
              } @else {
                <span class="iz-top-nav__avatar iz-top-nav__avatar--initials" aria-hidden="true">
                  {{ getInitials(user.name) }}
                </span>
              }
              <span class="iz-top-nav__user-name">{{ user.name }}</span>
              <span class="iz-top-nav__chevron" aria-hidden="true">▾</span>
            </button>

            @if (userMenuOpen) {
              <div
                class="iz-top-nav__user-menu"
                role="menu"
                aria-label="User account menu"
              >
                <div class="iz-top-nav__user-info">
                  <span class="iz-top-nav__user-fullname">{{ user.name }}</span>
                  <span class="iz-top-nav__user-email">{{ user.email }}</span>
                </div>
                <div class="iz-top-nav__menu-divider" role="separator"></div>
                <ng-content select="[userMenuItems]" />
              </div>
            }
          </div>
        }

      </div>
    </nav>
  `,
  styleUrl: './iz-top-nav.component.css',
})
export class IzTopNavComponent {
  /** Brand configuration: logo URL and application name. */
  @Input() brand: TopNavBrand | null = null;

  /** Navigation items to display in the nav bar. */
  @Input() items: TopNavItem[] = [];

  /** Logged-in user; omit to hide the user menu. */
  @Input() user: TopNavUser | null = null;

  /** Whether the nav bar has a bottom border/shadow. */
  @Input({ transform: booleanAttribute }) elevated = true;

  /** Tracks whether the user dropdown menu is open. */
  userMenuOpen = false;

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}

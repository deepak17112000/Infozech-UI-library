import {
  ChangeDetectionStrategy,
  Component,
  Input,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * IzHeaderStripComponent
 *
 * A horizontal strip that acts as a sub-header bar with a title,
 * optional breadcrumb slot, and right-side actions slot.
 *
 * Figma node: 9065:2494
 *
 * @example
 * ```html
 * <iz-header-strip title="Dashboard" subtitle="Overview">
 *   <nav izBreadcrumb>Home / Dashboard</nav>
 *   <button izActions>Action</button>
 * </iz-header-strip>
 * ```
 */
@Component({
  selector: 'iz-header-strip',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-header-strip"
      [class.iz-header-strip--sticky]="sticky"
      role="banner"
    >
      <div class="iz-header-strip__left">
        <ng-content select="[izBreadcrumb]"></ng-content>
        <h1 class="iz-header-strip__title">{{ title }}</h1>
        @if (subtitle) {
          <p class="iz-header-strip__subtitle">{{ subtitle }}</p>
        }
      </div>
      <div class="iz-header-strip__actions" aria-label="Header actions">
        <ng-content select="[izActions]"></ng-content>
      </div>
    </div>
  `,
  styleUrl: './iz-header-strip.component.css',
})
export class IzHeaderStripComponent {
  /**
   * The main title displayed in the header strip.
   */
  @Input() title: string = '';

  /**
   * Optional subtitle displayed below the title.
   */
  @Input() subtitle: string = '';

  /**
   * When true, the header strip sticks to the top of the viewport on scroll.
   */
  @Input({ transform: booleanAttribute }) sticky: boolean = false;
}

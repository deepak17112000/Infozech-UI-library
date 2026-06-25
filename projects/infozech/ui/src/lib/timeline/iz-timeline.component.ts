import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Timeline component — chronological event display with connecting lines.
 *
 * Figma: node 9009:16910 | Selector: iz-timeline
 *
 * @example
 * <iz-timeline [items]="events" orientation="vertical" />
 */

export type TimelineStatus = 'pending' | 'active' | 'completed' | 'error';
export type TimelineOrientation = 'vertical' | 'horizontal';

export interface TimelineItem {
  label: string;
  description?: string;
  date?: string;
  icon?: string;
  status: TimelineStatus;
}

@Component({
  selector: 'iz-timeline',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-timeline"
      [class.iz-timeline--vertical]="orientation === 'vertical'"
      [class.iz-timeline--horizontal]="orientation === 'horizontal'"
      [attr.aria-label]="'Timeline'"
    >
      @for (item of items; track item.label + $index; let last = $last) {
        <div
          class="iz-timeline__item"
          [class.iz-timeline__item--pending]="item.status === 'pending'"
          [class.iz-timeline__item--active]="item.status === 'active'"
          [class.iz-timeline__item--completed]="item.status === 'completed'"
          [class.iz-timeline__item--error]="item.status === 'error'"
          [class.iz-timeline__item--last]="last"
        >
          <div class="iz-timeline__marker-col">
            <div class="iz-timeline__dot" [attr.aria-label]="item.status">
              @if (item.icon) {
                <span class="iz-timeline__dot-icon" aria-hidden="true">{{ item.icon }}</span>
              } @else if (item.status === 'completed') {
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6L5 9L10 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              } @else if (item.status === 'error') {
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M6 3V6.5M6 8.5V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              }
            </div>
            @if (!last) {
              <div class="iz-timeline__connector" aria-hidden="true"></div>
            }
          </div>

          <div class="iz-timeline__content">
            <div class="iz-timeline__header">
              <span class="iz-timeline__label">{{ item.label }}</span>
              @if (item.date) {
                <span class="iz-timeline__date">{{ item.date }}</span>
              }
            </div>
            @if (item.description) {
              <p class="iz-timeline__description">{{ item.description }}</p>
            }
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-timeline.component.css',
})
export class IzTimelineComponent {
  /** Timeline items to render. */
  @Input() items: TimelineItem[] = [];

  /** Layout direction. */
  @Input() orientation: TimelineOrientation = 'vertical';
}

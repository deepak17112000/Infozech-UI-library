import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * IzScrollbarComponent
 *
 * A thin custom-styled scrollbar container that wraps arbitrary content.
 * Provides consistent cross-browser scrollbar styling using CSS custom properties.
 * Supports vertical, horizontal, or both-axes overflow.
 *
 * Figma node: 9177:10098
 *
 * @example
 * ```html
 * <iz-scrollbar maxHeight="300px" axis="y">
 *   <ul>
 *     <li *ngFor="let item of longList">{{ item }}</li>
 *   </ul>
 * </iz-scrollbar>
 * ```
 */
@Component({
  selector: 'iz-scrollbar',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-scrollbar"
      [class]="'iz-scrollbar--' + axis()"
      [style.maxHeight]="axis() !== 'x' ? maxHeight() : null"
      [attr.tabindex]="0"
    >
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-scrollbar.component.css',
})
export class IzScrollbarComponent {
  /**
   * Maximum height of the scrollable container.
   * Ignored when axis is 'x'.
   * @default '400px'
   */
  readonly maxHeight = input<string>('400px');

  /**
   * Scrolling axis direction.
   * - 'y' — vertical scroll only
   * - 'x' — horizontal scroll only
   * - 'both' — scroll in both directions
   * @default 'y'
   */
  readonly axis = input<'x' | 'y' | 'both'>('y');
}

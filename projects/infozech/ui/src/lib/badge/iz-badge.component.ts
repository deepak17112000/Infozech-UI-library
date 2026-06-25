import {
  ChangeDetectionStrategy,
  Component,
  Input,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type IzBadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
export type IzBadgeSize = 'sm' | 'md';

/**
 * Badge component for status labels, counts, and dot indicators.
 *
 * Figma node: 9009:16904
 *
 * @example
 * <iz-badge variant="success">Active</iz-badge>
 * <iz-badge variant="error" [count]="5">Alerts</iz-badge>
 * <iz-badge [dot]="true" variant="primary"></iz-badge>
 */
@Component({
  selector: 'iz-badge',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-badge.component.html',
  styleUrls: ['./iz-badge.component.css'],
})
export class IzBadgeComponent {
  /**
   * Visual variant controlling color scheme.
   */
  @Input() variant: IzBadgeVariant = 'default';

  /**
   * Size of the badge.
   */
  @Input() size: IzBadgeSize = 'md';

  /**
   * When true, renders as a small dot indicator with no text.
   */
  @Input({ transform: booleanAttribute }) dot: boolean = false;

  /**
   * Numeric count to display inside the badge. Set to null to hide.
   */
  @Input() count: number | null = null;

  /**
   * Maximum count to display before showing maxCount+.
   */
  @Input() maxCount: number = 99;
}

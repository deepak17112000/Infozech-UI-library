import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from '@angular/core';

export type IzBadgeVariant =
  | 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info'
  | 'bluegray' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange';
export type IzBadgeSize = 'sm' | 'md';
/** 'light' = soft tint (Figma default); 'solid' = filled pill. */
export type IzBadgeAppearance = 'light' | 'solid';

/**
 * Badge / Label — status labels, counts, and dot indicators.
 *
 * Figma: node 9009:16904. Default ("light") style: `color-50` fill + `color-700`
 * text, radius-sm, 12px medium. "solid" style: filled `color-600` pill + on-brand text.
 *
 * @example
 * <iz-badge variant="success">Completed</iz-badge>
 * <iz-badge variant="warning">Pending</iz-badge>
 * <iz-badge variant="primary" appearance="solid" [count]="5" />
 * <iz-badge variant="error" [dot]="true">Offline</iz-badge>
 */
@Component({
  selector: 'iz-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-badge.component.html',
  styleUrls: ['./iz-badge.component.css'],
})
export class IzBadgeComponent {
  /** Color variant. */
  readonly variant = input<IzBadgeVariant>('default');
  /** Visual appearance — soft tint or solid pill. */
  readonly appearance = input<IzBadgeAppearance>('light');
  /** Size of the badge. */
  readonly size = input<IzBadgeSize>('md');
  /** Render as a leading dot indicator. */
  readonly dot = input(false, { transform: booleanAttribute });
  /** Numeric count; null hides it. */
  readonly count = input<number | null>(null);
  /** Max count before showing `maxCount+`. */
  readonly maxCount = input<number>(99);

  protected get displayCount(): string | null {
    const c = this.count();
    if (c === null) return null;
    const max = this.maxCount();
    return c > max ? `${max}+` : `${c}`;
  }
}

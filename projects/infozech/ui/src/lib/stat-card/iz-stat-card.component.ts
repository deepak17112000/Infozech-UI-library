import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/** A label→value metric row inside a stat card. */
export interface IzStatCardRow {
  label: string;
  value: string | number;
}

/** Tint applied to the circular icon badge. */
export type IzStatCardTint =
  | 'teal' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'purple';

/** Layout of the stat card. */
export type IzStatCardType = 'detailed' | 'overview';

/**
 * Stat Card / KPI Card — a metric summary card with a circular tinted icon
 * badge, heading/sub-heading, and label→value rows.
 *
 * Figma: node 9009:16901 ("Stats Cards"). Detailed = stacked rows; Overview =
 * inline rows. Card: radius-sm, grey-200 border, white surface, 14px padding;
 * icon badge: 40px circle, teal-100 fill / teal-700 glyph (tint configurable).
 *
 * @example
 * <iz-stat-card
 *   heading="Jobs"
 *   subheading="This week"
 *   icon="settings"
 *   [rows]="[{label:'Open',value:12},{label:'Completed',value:125}]"
 * />
 */
@Component({
  selector: 'iz-stat-card',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-stat-card.component.html',
  styleUrls: ['./iz-stat-card.component.css'],
})
export class IzStatCardComponent {
  /** Card heading (title). */
  readonly heading = input.required<string>();

  /** Optional sub-heading shown under the heading (Detailed type). */
  readonly subheading = input<string>('');

  /** Icon shown in the circular badge. */
  readonly icon = input<IzIconName>('grid');

  /** Tint of the icon badge. */
  readonly tint = input<IzStatCardTint>('teal');

  /** Metric rows (label → value). */
  readonly rows = input<IzStatCardRow[]>([]);

  /** Layout: 'detailed' (stacked rows) or 'overview' (inline rows). */
  readonly type = input<IzStatCardType>('detailed');

  /** Whether to draw the card border. */
  readonly bordered = input(true, { transform: booleanAttribute });
}

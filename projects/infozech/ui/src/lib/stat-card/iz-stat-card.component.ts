import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type IzStatCardTrend = 'up' | 'down' | 'neutral';

/**
 * Stat Card / KPI Card component for displaying key performance indicators
 * with optional trend indicators.
 *
 * Figma node: 9009:16901
 *
 * @example
 * <iz-stat-card
 *   label="Revenue"
 *   value="$12,345"
 *   [change]="12.5"
 *   changeLabel="vs last month"
 *   trend="up"
 *   icon="💰"
 * ></iz-stat-card>
 */
@Component({
  selector: 'iz-stat-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-stat-card.component.html',
  styleUrls: ['./iz-stat-card.component.css'],
})
export class IzStatCardComponent {
  /**
   * Label describing the metric (e.g. "Total Revenue").
   */
  @Input({ required: true }) label!: string;

  /**
   * The primary value to display (e.g. "$12,345" or 95).
   */
  @Input({ required: true }) value!: string | number;

  /**
   * Percentage change value. Pass 0 to hide the trend row.
   */
  @Input() change: number = 0;

  /**
   * Contextual label for the change (e.g. "vs last month").
   */
  @Input() changeLabel: string = '';

  /**
   * Optional emoji or icon character shown in the icon area.
   */
  @Input() icon: string = '';

  /**
   * Direction of the trend arrow.
   */
  @Input() trend: IzStatCardTrend = 'neutral';

  get trendIcon(): string {
    if (this.trend === 'up') return '↑';
    if (this.trend === 'down') return '↓';
    return '→';
  }

  get formattedChange(): string {
    return this.change > 0 ? `+${this.change}` : `${this.change}`;
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type IzCardVariant = 'default' | 'outlined' | 'elevated';
export type IzCardPadding = 'sm' | 'md' | 'lg';
export type IzCardTone = 'default' | 'brand' | 'success' | 'warning' | 'error' | 'neutral';

/**
 * Card — the surface container primitive (Figma node `9009:16900`). Provides the card chrome
 * (radius, border, shadow, padding) plus header/body/footer slots and an optional colored `tone`
 * (tinted background + border) for status / filter cards (e.g. the Figma light-blue "Ongoing
 * Request" progress card = `tone="brand"`).
 *
 * The richer cards on that Figma page — Task/Kanban, IBAN account, Profile/delegate, colored
 * filter-stat, sectioned — are **compositions** built from this shell + existing primitives
 * (`iz-avatar-group`, `iz-badge`, `iz-checkbox`, `iz-button`, `iz-progress-bar`, `iz-stat-card`),
 * not separate components.
 *
 * @example
 * <iz-card title="User Profile" subtitle="Manage your account" variant="elevated">
 *   <p>Card body content</p>
 *   <div izCardFooter><iz-button>Save</iz-button></div>
 * </iz-card>
 *
 * // Composition — an "Ongoing Request" progress card:
 * <iz-card tone="brand" title="Ongoing Request" subtitle="TT10408791">
 *   <iz-progress-bar variant="success" [value]="70" layout="inline" valueText="7/10" />
 * </iz-card>
 */
@Component({
  selector: 'iz-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-card.component.html',
  styleUrls: ['./iz-card.component.css'],
})
export class IzCardComponent {
  /**
   * Optional card heading displayed in the header area.
   */
  readonly title = input<string>('');

  /**
   * Optional subtitle displayed beneath the title.
   */
  readonly subtitle = input<string>('');

  /**
   * Visual variant: default (bordered), outlined (brand border), elevated (shadow).
   */
  readonly variant = input<IzCardVariant>('default');

  /**
   * Internal padding size.
   */
  readonly padding = input<IzCardPadding>('md');

  /**
   * Colored tone — tints the background + border for status / filter cards.
   */
  readonly tone = input<IzCardTone>('default');

  /**
   * When true, the card behaves as an interactive button (adds role, tabindex, hover state).
   */
  readonly clickable = input<boolean, unknown>(false, { transform: booleanAttribute });
}

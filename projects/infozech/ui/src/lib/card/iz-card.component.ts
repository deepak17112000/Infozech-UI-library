import {
  ChangeDetectionStrategy,
  Component,
  Input,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type IzCardVariant = 'default' | 'outlined' | 'elevated';
export type IzCardPadding = 'sm' | 'md' | 'lg';

/**
 * Card component for grouping related content in a surface container.
 *
 * Figma node: 9009:16900
 *
 * @example
 * <iz-card title="User Profile" subtitle="Manage your account" variant="elevated">
 *   <p>Card body content</p>
 *   <div izCardFooter><iz-button>Save</iz-button></div>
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
  @Input() title: string = '';

  /**
   * Optional subtitle displayed beneath the title.
   */
  @Input() subtitle: string = '';

  /**
   * Visual variant: default (bordered), outlined (brand border), elevated (shadow).
   */
  @Input() variant: IzCardVariant = 'default';

  /**
   * Internal padding size.
   */
  @Input() padding: IzCardPadding = 'md';

  /**
   * When true, the card behaves as an interactive button (adds role, tabindex, hover state).
   */
  @Input({ transform: booleanAttribute }) clickable: boolean = false;
}

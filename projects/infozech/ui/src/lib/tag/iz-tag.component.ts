import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type IzTagVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type IzTagSize = 'sm' | 'md';

/**
 * Tag / Chip component for labelling items, displaying filters, and
 * user-dismissible selections.
 *
 * Figma node: 9009:16905
 *
 * @example
 * <iz-tag variant="primary" [removable]="true" (removed)="onRemove()">Design System</iz-tag>
 */
@Component({
  selector: 'iz-tag',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-tag.component.html',
  styleUrls: ['./iz-tag.component.css'],
})
export class IzTagComponent {
  /**
   * Visual variant controlling color scheme.
   */
  @Input() variant: IzTagVariant = 'default';

  /**
   * When true, renders a remove (×) button inside the tag.
   */
  @Input({ transform: booleanAttribute }) removable: boolean = false;

  /**
   * Size of the tag.
   */
  @Input() size: IzTagSize = 'md';

  /**
   * Emitted when the user clicks the remove button.
   */
  @Output() removed = new EventEmitter<void>();
}

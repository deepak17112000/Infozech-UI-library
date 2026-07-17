import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  output,
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

export type IzTagVariant =
  | 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info'
  | 'bluegray' | 'blue' | 'indigo' | 'purple' | 'pink' | 'orange';
export type IzTagSize = 'sm' | 'md';

/**
 * Tag / Chip — labels, filters, and dismissible selections.
 *
 * Figma: node 9009:16905. Soft `color-50` fill + `color-700` text, radius-sm,
 * optional leading icon and a remove (×) button.
 *
 * @example
 * <iz-tag variant="primary" icon="filter" [removable]="true" (removed)="onRemove()">Active</iz-tag>
 */
@Component({
  selector: 'iz-tag',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-tag.component.html',
  styleUrls: ['./iz-tag.component.css'],
})
export class IzTagComponent {
  /** Color variant. */
  readonly variant = input<IzTagVariant>('default');
  /** Optional leading icon from the bundled set. */
  readonly icon = input<IzIconName | ''>('');
  /** Render a remove (×) button. */
  readonly removable = input(false, { transform: booleanAttribute });
  /** Size of the tag. */
  readonly size = input<IzTagSize>('md');
  /** Emitted when the remove button is clicked. */
  readonly removed = output<void>();
}

import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

export interface IzDataItem {
  label: string;
  value: string | number;
  badge?: string;
  icon?: IzIconName;
}

export type IzDataDisplayGroupLayout = 'grid' | 'list';

/**
 * Data Display Group component for showing structured label-value pairs
 * in grid or list layout — typically used for detail views, summaries,
 * or key-value metadata panels.
 *
 * Figma node: 9114:9194
 *
 * @example
 * <iz-data-display-group [items]="details" [columns]="3" layout="grid"></iz-data-display-group>
 */
@Component({
  selector: 'iz-data-display-group',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-data-display-group.component.html',
  styleUrls: ['./iz-data-display-group.component.css'],
})
export class IzDataDisplayGroupComponent {
  /**
   * Array of label/value data items to display.
   */
  readonly items = input<IzDataItem[]>([]);

  /**
   * Number of columns in grid layout.
   */
  readonly columns = input<number>(2);

  /**
   * Layout mode: grid arranges items in columns, list stacks them vertically.
   */
  readonly layout = input<IzDataDisplayGroupLayout>('grid');
}

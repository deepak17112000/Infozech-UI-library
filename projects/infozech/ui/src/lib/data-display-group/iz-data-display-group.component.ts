import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface IzDataItem {
  label: string;
  value: string | number;
  badge?: string;
  icon?: string;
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
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-data-display-group.component.html',
  styleUrls: ['./iz-data-display-group.component.css'],
})
export class IzDataDisplayGroupComponent {
  /**
   * Array of label/value data items to display.
   */
  @Input() items: IzDataItem[] = [];

  /**
   * Number of columns in grid layout.
   */
  @Input() columns: number = 2;

  /**
   * Layout mode: grid arranges items in columns, list stacks them vertically.
   */
  @Input() layout: IzDataDisplayGroupLayout = 'grid';
}

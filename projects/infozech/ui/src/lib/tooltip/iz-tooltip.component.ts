import {
  ChangeDetectionStrategy,
  Component,
  Input,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type IzTooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

/**
 * Tooltip component that wraps trigger content and shows a floating
 * text bubble on hover or focus.
 *
 * Figma node: 9009:16906
 *
 * @example
 * <iz-tooltip content="Save changes" placement="top">
 *   <button>Save</button>
 * </iz-tooltip>
 */
@Component({
  selector: 'iz-tooltip',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-tooltip.component.html',
  styleUrls: ['./iz-tooltip.component.css'],
})
export class IzTooltipComponent {
  /**
   * The text content to display inside the tooltip bubble.
   */
  @Input() content: string = '';

  /**
   * Preferred placement of the bubble relative to the trigger element.
   */
  @Input() placement: IzTooltipPlacement = 'top';

  /**
   * When true, the tooltip will not appear.
   */
  @Input({ transform: booleanAttribute }) disabled: boolean = false;

  visible: boolean = false;

  show(): void {
    if (!this.disabled) {
      this.visible = true;
    }
  }

  hide(): void {
    this.visible = false;
  }
}

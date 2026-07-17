import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

export interface IzAccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  disabled?: boolean;
}

/**
 * Accordion component for collapsible content sections.
 *
 * Figma node: 9009:16908
 *
 * @example
 * <iz-accordion [items]="myItems" [allowMultiple]="true"></iz-accordion>
 */
@Component({
  selector: 'iz-accordion',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-accordion.component.html',
  styleUrls: ['./iz-accordion.component.css'],
})
export class IzAccordionComponent {
  /**
   * Array of accordion items to render.
   */
  readonly items = input<IzAccordionItem[]>([]);

  /**
   * When true, multiple panels can be open simultaneously.
   */
  readonly allowMultiple = input<boolean, unknown>(false, { transform: booleanAttribute });

  openIds: Set<string> = new Set();

  toggle(id: string): void {
    if (this.openIds.has(id)) {
      this.openIds.delete(id);
    } else {
      if (!this.allowMultiple()) {
        this.openIds.clear();
      }
      this.openIds.add(id);
    }
  }

  isOpen(id: string): boolean {
    return this.openIds.has(id);
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * IzSidebarComponent
 *
 * Collapsible vertical navigation sidebar. Supports programmatic control
 * via the `collapsed` input and emits `collapsedChange` for two-way binding.
 *
 * Figma node: 9009:16887
 *
 * @example
 * ```html
 * <iz-sidebar [(collapsed)]="sidebarCollapsed" width="280px">
 *   <nav>Navigation items here</nav>
 * </iz-sidebar>
 * ```
 */
@Component({
  selector: 'iz-sidebar',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside
      class="iz-sidebar"
      [class.iz-sidebar--collapsed]="collapsed"
      [style.width]="collapsed ? collapsedWidth : width"
      [attr.aria-expanded]="!collapsed"
      aria-label="Sidebar navigation"
    >
      <button
        class="iz-sidebar__toggle"
        type="button"
        [attr.aria-label]="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        (click)="toggle()"
      >
        <span class="iz-sidebar__toggle-icon" aria-hidden="true">
          {{ collapsed ? '›' : '‹' }}
        </span>
      </button>
      <div class="iz-sidebar__content">
        <ng-content></ng-content>
      </div>
    </aside>
  `,
  styleUrl: './iz-sidebar.component.css',
})
export class IzSidebarComponent {
  /**
   * Whether the sidebar is in collapsed state.
   * Supports two-way binding via [(collapsed)].
   */
  @Input({ transform: booleanAttribute }) collapsed: boolean = false;

  /**
   * Width of the sidebar when expanded.
   * @default '240px'
   */
  @Input() width: string = '240px';

  /**
   * Width of the sidebar when collapsed.
   * @default '64px'
   */
  @Input() collapsedWidth: string = '64px';

  /**
   * Emits the new collapsed state whenever the toggle button is clicked.
   */
  @Output() collapsedChange = new EventEmitter<boolean>();

  /**
   * Toggles the sidebar between collapsed and expanded states.
   */
  toggle(): void {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }
}

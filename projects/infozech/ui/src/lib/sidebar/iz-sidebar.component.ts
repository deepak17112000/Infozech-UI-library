import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
} from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

/** A navigation entry in the sidebar. */
export interface IzSidebarItem {
  id: string;
  label: string;
  icon: IzIconName;
  badge?: string | number;
}

/**
 * Sidebar / Left Nav — collapsible vertical navigation.
 *
 * Figma: node 9009:16887. Provide `items` for the built-in nav (icon + label rows,
 * brand active state, collapsed → icon-only), or project custom content. White
 * surface, right border. Use `[sidebarLogo]` / `[sidebarFooter]` slots for branding.
 *
 * @example
 * <iz-sidebar [items]="nav" [(activeId)]="active" [(collapsed)]="collapsed"
 *             (itemSelect)="go($event)">
 *   <img sidebarLogo src="logo.svg" alt="Brand" />
 * </iz-sidebar>
 */
@Component({
  selector: 'iz-sidebar',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './iz-sidebar.component.html',
  styleUrl: './iz-sidebar.component.css',
})
export class IzSidebarComponent {
  /** Navigation items; omit to project custom content via `<ng-content>`. */
  readonly items = input<IzSidebarItem[]>([]);
  /** Id of the active item (two-way bindable). */
  readonly activeId = model<string>('');
  /** Reserved for a future collapsed variant (not rendered yet). */
  readonly collapsed = model<boolean>(false);
  /** Reserved width input (the rail is currently a fixed 80px). */
  readonly width = input<string>('80px');
  /** Reserved collapsed width (unused until the collapsed variant returns). */
  readonly collapsedWidth = input<string>('64px');

  /** Emitted with the selected item. */
  readonly itemSelect = output<IzSidebarItem>();

  protected select(item: IzSidebarItem): void {
    this.activeId.set(item.id);
    this.itemSelect.emit(item);
  }

  toggle(): void {
    this.collapsed.set(!this.collapsed());
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  computed,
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
 * Sidebar / Left Nav — a compact vertical rail.
 *
 * Figma: node 9009:16887 ("Side Navigation Bar"). Each item stacks its icon ON TOP of a small
 * centered label; the active item gets a light-grey fill with a brand accent bar on its right
 * edge. Default width `80px`; set `collapsed` for the icon-only `56px` variant. White surface,
 * right border. Use `[sidebarLogo]` / `[sidebarFooter]` slots for branding.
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
  /** Collapse to the icon-only rail (two-way bindable). */
  readonly collapsed = model<boolean>(false);
  /** Expanded rail width (icon over label). */
  readonly width = input<string>('80px');
  /** Collapsed (icon-only) rail width. */
  readonly collapsedWidth = input<string>('56px');

  /** Effective rail width for the current collapsed state. */
  protected readonly railWidth = computed(() =>
    this.collapsed() ? this.collapsedWidth() : this.width(),
  );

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

import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'iz-dashboard-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-dashboard" [class.iz-dashboard--sidebar-collapsed]="sidebarCollapsed()">
      <aside class="iz-dashboard__sidebar">
        <ng-content select="[izDashboardSidebar]"></ng-content>
      </aside>
      <div class="iz-dashboard__content">
        <header class="iz-dashboard__topbar">
          <ng-content select="[izDashboardTopbar]"></ng-content>
        </header>
        <main class="iz-dashboard__main">
          <ng-content></ng-content>
        </main>
      </div>
    </div>
  `,
  styleUrl: './iz-dashboard-layout.component.css',
})
export class IzDashboardLayoutComponent {
  readonly sidebarWidth = input('240px');
  readonly sidebarCollapsed = input(false, { transform: booleanAttribute });
}

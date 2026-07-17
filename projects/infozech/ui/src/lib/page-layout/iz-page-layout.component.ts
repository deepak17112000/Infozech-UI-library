import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

export type IzPageLayoutVariant = 'default' | 'sidebar-left' | 'sidebar-right' | 'full-width';

@Component({
  selector: 'iz-page-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-page-layout" [class]="'iz-page-layout--' + variant()">
      <div class="iz-page-layout__main">
        <ng-content></ng-content>
      </div>
      @if (variant() === 'sidebar-left' || variant() === 'sidebar-right') {
        <aside class="iz-page-layout__sidebar">
          <ng-content select="[izSidebar]"></ng-content>
        </aside>
      }
    </div>
  `,
  styleUrl: './iz-page-layout.component.css',
})
export class IzPageLayoutComponent {
  readonly variant = input<IzPageLayoutVariant>('default');
  readonly sidebarWidth = input('280px');
  readonly gutter = input(true, { transform: booleanAttribute });
}

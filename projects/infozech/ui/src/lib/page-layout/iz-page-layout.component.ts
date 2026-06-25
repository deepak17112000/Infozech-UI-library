import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';

export type IzPageLayoutVariant = 'default' | 'sidebar-left' | 'sidebar-right' | 'full-width';

@Component({
  selector: 'iz-page-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-page-layout" [class]="'iz-page-layout--' + variant">
      <div class="iz-page-layout__main">
        <ng-content></ng-content>
      </div>
      @if (variant === 'sidebar-left' || variant === 'sidebar-right') {
        <aside class="iz-page-layout__sidebar">
          <ng-content select="[izSidebar]"></ng-content>
        </aside>
      }
    </div>
  `,
  styleUrl: './iz-page-layout.component.css',
})
export class IzPageLayoutComponent {
  @Input() variant: IzPageLayoutVariant = 'default';
  @Input() sidebarWidth = '280px';
  @Input({ transform: booleanAttribute }) gutter = true;
}

import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'iz-sticky-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="iz-sticky-header"
      [class.iz-sticky-header--shadow]="shadow()"
      [class.iz-sticky-header--bordered]="bordered()"
      [style.top]="offsetTop()"
    >
      <ng-content></ng-content>
    </header>
  `,
  styleUrl: './iz-sticky-header.component.css',
})
export class IzStickyHeaderComponent {
  readonly offsetTop = input('0px');
  readonly shadow = input(true, { transform: booleanAttribute });
  readonly bordered = input(false, { transform: booleanAttribute });
}

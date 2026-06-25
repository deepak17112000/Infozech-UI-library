import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';

@Component({
  selector: 'iz-sticky-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="iz-sticky-header"
      [class.iz-sticky-header--shadow]="shadow"
      [class.iz-sticky-header--bordered]="bordered"
      [style.top]="offsetTop"
    >
      <ng-content></ng-content>
    </header>
  `,
  styleUrl: './iz-sticky-header.component.css',
})
export class IzStickyHeaderComponent {
  @Input() offsetTop = '0px';
  @Input({ transform: booleanAttribute }) shadow = true;
  @Input({ transform: booleanAttribute }) bordered = false;
}

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'iz-card-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-card-grid"
      [style.--iz-grid-cols]="columns()"
      [style.--iz-grid-gap]="gap()"
      [style.--iz-grid-min]="minCardWidth()"
    >
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-card-grid.component.css',
})
export class IzCardGridComponent {
  readonly columns = input(0);
  readonly minCardWidth = input('280px');
  readonly gap = input('var(--iz-spacing-6)');
}

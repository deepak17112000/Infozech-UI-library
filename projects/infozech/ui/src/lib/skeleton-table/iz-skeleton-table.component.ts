import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'iz-skeleton-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-sk-table" aria-hidden="true" aria-busy="true" role="status">
      <div class="iz-sk-table__header">
        @for (col of colArray; track $index) {
          <div class="iz-sk-table__th"><div class="iz-sk iz-sk-table__cell-inner" [style.width]="col + '%'"></div></div>
        }
      </div>
      @for (row of rowArray; track $index) {
        <div class="iz-sk-table__row">
          @for (col of colArray; track $index) {
            <div class="iz-sk-table__td"><div class="iz-sk iz-sk-table__cell-inner"></div></div>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './iz-skeleton-table.component.css',
})
export class IzSkeletonTableComponent {
  readonly rows = input(5);
  readonly columns = input(4);
  readonly headerWidths = input<number[]>([]);

  protected get rowArray(): number[] { return Array.from({ length: this.rows() }, (_, i) => i); }
  protected get colArray(): number[] {
    const headerWidths = this.headerWidths();
    return headerWidths.length ? headerWidths : Array.from({ length: this.columns() }, () => 80);
  }
}

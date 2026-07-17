import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

export type IzDrawerPlacement = 'left' | 'right' | 'top' | 'bottom';

@Component({
  selector: 'iz-drawer',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="iz-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title() || 'Drawer'"
        (click)="onBackdropClick()"
        (keydown.escape)="closed.emit()"
      >
        <div
          class="iz-drawer iz-drawer--{{ placement() }}"
          [style.width]="placement() === 'left' || placement() === 'right' ? width() : null"
          [style.height]="placement() === 'top' || placement() === 'bottom' ? height() : null"
          (click)="$event.stopPropagation()"
        >
          <div class="iz-drawer__header">
            @if (title()) { <h2 class="iz-drawer__title">{{ title() }}</h2> }
            <button class="iz-drawer__close" type="button" aria-label="Close drawer" (click)="closed.emit()"><iz-icon name="close" [size]="20" /></button>
          </div>
          <div class="iz-drawer__body">
            <ng-content></ng-content>
          </div>
          @if (hasFooter()) {
            <div class="iz-drawer__footer">
              <ng-content select="[izDrawerFooter]"></ng-content>
            </div>
          }
        </div>
      </div>
    }
  `,
  styleUrl: './iz-drawer.component.css',
})
export class IzDrawerComponent {
  readonly open = input(false, { transform: booleanAttribute });
  readonly title = input('');
  readonly placement = input<IzDrawerPlacement>('right');
  readonly width = input('400px');
  readonly height = input('50vh');
  readonly closeOnBackdrop = input(true, { transform: booleanAttribute });
  readonly hasFooter = input(false, { transform: booleanAttribute });

  readonly closed = output<void>();

  protected onBackdropClick(): void {
    if (this.closeOnBackdrop()) { this.closed.emit(); }
  }
}

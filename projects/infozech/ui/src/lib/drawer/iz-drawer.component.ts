import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';

export type IzDrawerPlacement = 'left' | 'right' | 'top' | 'bottom';

@Component({
  selector: 'iz-drawer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open) {
      <div
        class="iz-drawer-backdrop"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="title || 'Drawer'"
        (click)="onBackdropClick()"
        (keydown.escape)="closed.emit()"
      >
        <div
          class="iz-drawer iz-drawer--{{ placement }}"
          [style.width]="placement === 'left' || placement === 'right' ? width : null"
          [style.height]="placement === 'top' || placement === 'bottom' ? height : null"
          (click)="$event.stopPropagation()"
        >
          <div class="iz-drawer__header">
            @if (title) { <h2 class="iz-drawer__title">{{ title }}</h2> }
            <button class="iz-drawer__close" type="button" aria-label="Close drawer" (click)="closed.emit()">✕</button>
          </div>
          <div class="iz-drawer__body">
            <ng-content></ng-content>
          </div>
          @if (hasFooter) {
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
  @Input({ transform: booleanAttribute }) open = false;
  @Input() title = '';
  @Input() placement: IzDrawerPlacement = 'right';
  @Input() width = '400px';
  @Input() height = '50vh';
  @Input({ transform: booleanAttribute }) closeOnBackdrop = true;
  @Input({ transform: booleanAttribute }) hasFooter = false;

  @Output() readonly closed = new EventEmitter<void>();

  protected onBackdropClick(): void {
    if (this.closeOnBackdrop) { this.closed.emit(); }
  }
}

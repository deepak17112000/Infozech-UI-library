import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-drawer-header',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-drawer-header">
      <div class="iz-drawer-header__left">
        @if (backLabel()) {
          <button class="iz-drawer-header__back" type="button" [attr.aria-label]="'Back to ' + backLabel()" (click)="back.emit()">
            <iz-icon name="arrow-left" [size]="16" /> {{ backLabel() }}
          </button>
        }
        <div class="iz-drawer-header__titles">
          <h2 class="iz-drawer-header__title">{{ title() }}</h2>
          @if (subtitle()) { <p class="iz-drawer-header__subtitle">{{ subtitle() }}</p> }
        </div>
      </div>
      <div class="iz-drawer-header__actions">
        <ng-content></ng-content>
        <button class="iz-drawer-header__close" type="button" aria-label="Close" (click)="closed.emit()"><iz-icon name="close" [size]="18" /></button>
      </div>
    </div>
  `,
  styleUrl: './iz-drawer-header.component.css',
})
export class IzDrawerHeaderComponent {
  readonly title = input('');
  readonly subtitle = input('');
  readonly backLabel = input('');

  readonly closed = output<void>();
  readonly back = output<void>();
}

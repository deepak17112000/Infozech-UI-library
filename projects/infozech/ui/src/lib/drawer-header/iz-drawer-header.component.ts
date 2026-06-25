import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'iz-drawer-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-drawer-header">
      <div class="iz-drawer-header__left">
        @if (backLabel) {
          <button class="iz-drawer-header__back" type="button" [attr.aria-label]="'Back to ' + backLabel" (click)="back.emit()">
            ← {{ backLabel }}
          </button>
        }
        <div class="iz-drawer-header__titles">
          <h2 class="iz-drawer-header__title">{{ title }}</h2>
          @if (subtitle) { <p class="iz-drawer-header__subtitle">{{ subtitle }}</p> }
        </div>
      </div>
      <div class="iz-drawer-header__actions">
        <ng-content></ng-content>
        <button class="iz-drawer-header__close" type="button" aria-label="Close" (click)="closed.emit()">✕</button>
      </div>
    </div>
  `,
  styleUrl: './iz-drawer-header.component.css',
})
export class IzDrawerHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() backLabel = '';

  @Output() readonly closed = new EventEmitter<void>();
  @Output() readonly back = new EventEmitter<void>();
}

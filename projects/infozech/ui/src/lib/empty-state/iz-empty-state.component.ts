import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';

@Component({
  selector: 'iz-empty-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-empty" [class.iz-empty--compact]="compact">
      @if (icon) {
        <span class="iz-empty__icon" aria-hidden="true">{{ icon }}</span>
      }
      <div class="iz-empty__text">
        <h3 class="iz-empty__title">{{ title }}</h3>
        @if (description) {
          <p class="iz-empty__description">{{ description }}</p>
        }
      </div>
      @if (actionLabel) {
        <button class="iz-empty__action" type="button" (click)="actionClick.emit()">
          {{ actionLabel }}
        </button>
      }
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-empty-state.component.css',
})
export class IzEmptyStateComponent {
  @Input() title = 'No data found';
  @Input() description = '';
  @Input() icon = '';
  @Input() actionLabel = '';
  @Input({ transform: booleanAttribute }) compact = false;

  @Output() readonly actionClick = new EventEmitter<void>();
}

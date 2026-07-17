import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { IzIconComponent, IzIconName } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-empty-state',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-empty" [class.iz-empty--compact]="compact()">
      @if (icon()) {
        <span class="iz-empty__icon" aria-hidden="true"><iz-icon [name]="$any(icon())" [size]="compact() ? 28 : 40" /></span>
      }
      <div class="iz-empty__text">
        <h3 class="iz-empty__title">{{ title() }}</h3>
        @if (description()) {
          <p class="iz-empty__description">{{ description() }}</p>
        }
      </div>
      @if (actionLabel()) {
        <button class="iz-empty__action" type="button" (click)="actionClick.emit()">
          {{ actionLabel() }}
        </button>
      }
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './iz-empty-state.component.css',
})
export class IzEmptyStateComponent {
  readonly title = input('No data found');
  readonly description = input('');
  readonly icon = input<IzIconName | ''>('');
  readonly actionLabel = input('');
  readonly compact = input(false, { transform: booleanAttribute });

  readonly actionClick = output<void>();
}

import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

@Component({
  selector: 'iz-page-header',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="iz-page-header" [class.iz-page-header--bordered]="bordered()">
      <div class="iz-page-header__main">
        <div class="iz-page-header__identity">
          @if (backLabel()) {
            <button class="iz-page-header__back" type="button" [attr.aria-label]="'Back to ' + backLabel()" (click)="back.emit()">
              <iz-icon name="arrow-left" [size]="16" /> <span>{{ backLabel() }}</span>
            </button>
          }
          <div class="iz-page-header__title-group">
            @if (eyebrow()) { <span class="iz-page-header__eyebrow">{{ eyebrow() }}</span> }
            <h1 class="iz-page-header__title">{{ title() }}</h1>
            @if (subtitle()) { <p class="iz-page-header__subtitle">{{ subtitle() }}</p> }
          </div>
        </div>
        <div class="iz-page-header__actions">
          <ng-content select="[izPageActions]"></ng-content>
        </div>
      </div>
      @if (hasTabs()) {
        <div class="iz-page-header__tabs">
          <ng-content select="[izPageTabs]"></ng-content>
        </div>
      }
    </header>
  `,
  styleUrl: './iz-page-header.component.css',
})
export class IzPageHeaderComponent {
  readonly title = input('');
  readonly subtitle = input('');
  readonly eyebrow = input('');
  readonly backLabel = input('');
  readonly bordered = input(true, { transform: booleanAttribute });
  readonly hasTabs = input(false, { transform: booleanAttribute });

  readonly back = output<void>();
}

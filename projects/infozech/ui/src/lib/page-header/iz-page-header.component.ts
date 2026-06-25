import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';

@Component({
  selector: 'iz-page-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="iz-page-header" [class.iz-page-header--bordered]="bordered">
      <div class="iz-page-header__main">
        <div class="iz-page-header__identity">
          @if (backLabel) {
            <button class="iz-page-header__back" type="button" [attr.aria-label]="'Back to ' + backLabel" (click)="back.emit()">
              ← <span>{{ backLabel }}</span>
            </button>
          }
          <div class="iz-page-header__title-group">
            @if (eyebrow) { <span class="iz-page-header__eyebrow">{{ eyebrow }}</span> }
            <h1 class="iz-page-header__title">{{ title }}</h1>
            @if (subtitle) { <p class="iz-page-header__subtitle">{{ subtitle }}</p> }
          </div>
        </div>
        <div class="iz-page-header__actions">
          <ng-content select="[izPageActions]"></ng-content>
        </div>
      </div>
      @if (hasTabs) {
        <div class="iz-page-header__tabs">
          <ng-content select="[izPageTabs]"></ng-content>
        </div>
      }
    </header>
  `,
  styleUrl: './iz-page-header.component.css',
})
export class IzPageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() eyebrow = '';
  @Input() backLabel = '';
  @Input({ transform: booleanAttribute }) bordered = true;
  @Input({ transform: booleanAttribute }) hasTabs = false;

  @Output() readonly back = new EventEmitter<void>();
}

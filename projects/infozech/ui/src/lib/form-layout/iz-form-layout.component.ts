import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';

export type IzFormLayoutVariant = 'vertical' | 'horizontal' | 'grid';

@Component({
  selector: 'iz-form-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      class="iz-form-layout"
      [class]="'iz-form-layout--' + variant"
      [class.iz-form-layout--compact]="compact"
      [style.--iz-form-cols]="columns"
      (submit)="$event.preventDefault()"
      novalidate
    >
      @if (title) {
        <div class="iz-form-layout__header">
          <h2 class="iz-form-layout__title">{{ title }}</h2>
          @if (subtitle) { <p class="iz-form-layout__subtitle">{{ subtitle }}</p> }
        </div>
      }
      <div class="iz-form-layout__fields">
        <ng-content></ng-content>
      </div>
      @if (hasActions) {
        <div class="iz-form-layout__actions">
          <ng-content select="[izFormActions]"></ng-content>
        </div>
      }
    </form>
  `,
  styleUrl: './iz-form-layout.component.css',
})
export class IzFormLayoutComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() variant: IzFormLayoutVariant = 'vertical';
  @Input() columns = 1;
  @Input({ transform: booleanAttribute }) compact = false;
  @Input({ transform: booleanAttribute }) hasActions = true;
}

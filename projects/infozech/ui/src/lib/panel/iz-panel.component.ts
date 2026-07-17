import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'iz-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="iz-panel" [class.iz-panel--flat]="flat()" [class.iz-panel--border]="bordered()">
      @if (title() || subtitle()) {
        <div class="iz-panel__header">
          <div class="iz-panel__titles">
            @if (title()) { <h3 class="iz-panel__title">{{ title() }}</h3> }
            @if (subtitle()) { <p class="iz-panel__subtitle">{{ subtitle() }}</p> }
          </div>
          <div class="iz-panel__header-actions">
            <ng-content select="[izPanelActions]"></ng-content>
          </div>
        </div>
      }
      <div class="iz-panel__body">
        <ng-content></ng-content>
      </div>
      @if (hasFooter()) {
        <div class="iz-panel__footer">
          <ng-content select="[izPanelFooter]"></ng-content>
        </div>
      }
    </section>
  `,
  styleUrl: './iz-panel.component.css',
})
export class IzPanelComponent {
  readonly title = input('');
  readonly subtitle = input('');
  readonly flat = input(false, { transform: booleanAttribute });
  readonly bordered = input(true, { transform: booleanAttribute });
  readonly hasFooter = input(false, { transform: booleanAttribute });
}

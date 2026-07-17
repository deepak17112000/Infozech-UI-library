import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'iz-divider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-divider"
      [class]="'iz-divider--' + orientation()"
      [class.iz-divider--dashed]="dashed()"
      [attr.aria-hidden]="!label()"
      role="separator"
      [attr.aria-label]="label() || null"
    >
      @if (label() && orientation() === 'horizontal') {
        <span class="iz-divider__label">{{ label() }}</span>
      }
    </div>
  `,
  styleUrl: './iz-divider.component.css',
})
export class IzDividerComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly label = input('');
  readonly dashed = input(false);
}

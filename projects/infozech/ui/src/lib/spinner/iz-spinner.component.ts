import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IzSpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type IzSpinnerVariant = 'brand' | 'white' | 'grey';

@Component({
  selector: 'iz-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="iz-spinner"
      [class]="'iz-spinner--' + size() + ' iz-spinner--' + variant()"
      role="status"
      [attr.aria-label]="label()"
    >
      <svg class="iz-spinner__svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle class="iz-spinner__track" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
        <circle class="iz-spinner__arc" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>
      @if (label()) {
        <span class="iz-sr-only">{{ label() }}</span>
      }
    </span>
  `,
  styleUrl: './iz-spinner.component.css',
})
export class IzSpinnerComponent {
  readonly size = input<IzSpinnerSize>('md');
  readonly variant = input<IzSpinnerVariant>('brand');
  readonly label = input('Loading...');
}

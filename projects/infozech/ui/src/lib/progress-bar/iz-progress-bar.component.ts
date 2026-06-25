import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';

export type IzProgressVariant = 'brand' | 'success' | 'warning' | 'error';

@Component({
  selector: 'iz-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-progress" [class]="'iz-progress--' + variant">
      @if (label) {
        <div class="iz-progress__header">
          <span class="iz-progress__label">{{ label }}</span>
          @if (showValue) {
            <span class="iz-progress__value">{{ indeterminate ? '' : value + '%' }}</span>
          }
        </div>
      }
      <div
        class="iz-progress__track"
        [class]="'iz-progress__track--' + size"
        role="progressbar"
        [attr.aria-valuenow]="indeterminate ? null : value"
        [attr.aria-valuemin]="0"
        [attr.aria-valuemax]="100"
        [attr.aria-label]="label || 'Progress'"
        [attr.aria-busy]="indeterminate ? true : null"
      >
        <div
          class="iz-progress__fill"
          [class.iz-progress__fill--indeterminate]="indeterminate"
          [style.width]="indeterminate ? null : value + '%'"
        ></div>
      </div>
    </div>
  `,
  styleUrl: './iz-progress-bar.component.css',
})
export class IzProgressBarComponent {
  @Input() value = 0;
  @Input() label = '';
  @Input() variant: IzProgressVariant = 'brand';
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' = 'md';
  @Input({ transform: booleanAttribute }) indeterminate = false;
  @Input({ transform: booleanAttribute }) showValue = true;

  protected get clampedValue(): number {
    return Math.max(0, Math.min(100, this.value));
  }
}

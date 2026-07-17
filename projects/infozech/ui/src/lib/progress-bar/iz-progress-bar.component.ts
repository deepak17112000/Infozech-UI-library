import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

export type IzProgressVariant = 'brand' | 'success' | 'warning' | 'error' | 'neutral';
export type IzProgressLayout = 'stacked' | 'inline';

/**
 * Linear Progress Bar — Figma node `9009:16940`: a rounded track + fill with color variants
 * (brand / success / warning / error / **neutral**) and a value label. The Figma frame shows the
 * value **inline to the right** of the track (e.g. "2/3") — use `layout="inline"`; the default
 * `stacked` keeps the label/value row above the bar. `valueText` overrides the displayed value
 * (otherwise the clamped percentage is shown).
 *
 * @example
 * <iz-progress-bar [value]="66" variant="success" layout="inline" valueText="2/3" />
 * <iz-progress-bar label="Uploading…" [value]="40" />
 * <iz-progress-bar variant="brand" indeterminate />
 */
@Component({
  selector: 'iz-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-progress"
      [class]="'iz-progress--' + variant()"
      [class.iz-progress--inline]="layout() === 'inline'"
    >
      @if (label()) {
        <div class="iz-progress__header">
          <span class="iz-progress__label">{{ label() }}</span>
          @if (showValue() && layout() === 'stacked') {
            <span class="iz-progress__value">{{ displayValue }}</span>
          }
        </div>
      }

      <div class="iz-progress__row">
        <div
          class="iz-progress__track"
          [class]="'iz-progress__track--' + size()"
          role="progressbar"
          [attr.aria-valuenow]="indeterminate() ? null : clampedValue"
          [attr.aria-valuemin]="0"
          [attr.aria-valuemax]="100"
          [attr.aria-label]="label() || 'Progress'"
          [attr.aria-busy]="indeterminate() ? true : null"
        >
          <div
            class="iz-progress__fill"
            [class.iz-progress__fill--indeterminate]="indeterminate()"
            [style.width]="indeterminate() ? null : clampedValue + '%'"
          ></div>
        </div>

        @if (showValue() && layout() === 'inline' && !indeterminate()) {
          <span class="iz-progress__value iz-progress__value--inline">{{ displayValue }}</span>
        }
      </div>
    </div>
  `,
  styleUrl: './iz-progress-bar.component.css',
})
export class IzProgressBarComponent {
  /** Progress percentage (0–100). */
  readonly value = input(0);
  /** Optional label shown above the bar. */
  readonly label = input('');
  /** Colour variant. */
  readonly variant = input<IzProgressVariant>('brand');
  /** Track height. */
  readonly size = input<'xs' | 'sm' | 'md' | 'lg'>('md');
  /** Value position — 'stacked' (above) or 'inline' (right of the track, Figma default). */
  readonly layout = input<IzProgressLayout>('stacked');
  /** Custom value text (e.g. "2/3"); falls back to the clamped percentage. */
  readonly valueText = input('');
  /** Indeterminate (animated) mode. */
  readonly indeterminate = input(false, { transform: booleanAttribute });
  /** Show the value text. */
  readonly showValue = input(true, { transform: booleanAttribute });

  protected get clampedValue(): number {
    return Math.max(0, Math.min(100, this.value()));
  }

  protected get displayValue(): string {
    if (this.valueText()) return this.valueText();
    return this.indeterminate() ? '' : `${this.clampedValue}%`;
  }
}

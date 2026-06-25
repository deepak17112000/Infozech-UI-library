import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';

export type IzLinkButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'iz-link-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (href) {
      <a
        class="iz-link-btn"
        [class]="'iz-link-btn--' + size"
        [class.iz-link-btn--icon-leading]="iconLeading"
        [class.iz-link-btn--icon-trailing]="iconTrailing"
        [href]="href"
        [target]="target"
        [attr.rel]="target === '_blank' ? 'noopener noreferrer' : null"
        [attr.aria-disabled]="disabled || null"
      >
        @if (iconLeading) { <span class="iz-link-btn__icon" aria-hidden="true">{{ iconLeading }}</span> }
        <ng-content></ng-content>
        @if (iconTrailing) { <span class="iz-link-btn__icon" aria-hidden="true">{{ iconTrailing }}</span> }
      </a>
    } @else {
      <button
        class="iz-link-btn"
        [class]="'iz-link-btn--' + size"
        type="button"
        [disabled]="disabled || null"
      >
        @if (iconLeading) { <span class="iz-link-btn__icon" aria-hidden="true">{{ iconLeading }}</span> }
        <ng-content></ng-content>
        @if (iconTrailing) { <span class="iz-link-btn__icon" aria-hidden="true">{{ iconTrailing }}</span> }
      </button>
    }
  `,
  styleUrl: './iz-link-button.component.css',
})
export class IzLinkButtonComponent {
  @Input() href = '';
  @Input() target = '_self';
  @Input() size: IzLinkButtonSize = 'md';
  @Input() iconLeading = '';
  @Input() iconTrailing = '';
  @Input({ transform: booleanAttribute }) disabled = false;
}

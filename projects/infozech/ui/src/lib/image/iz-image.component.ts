import {
  ChangeDetectionStrategy,
  Component,
  Input,
  Output,
  EventEmitter,
  booleanAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Image component — responsive image with aspect-ratio container and fallback support.
 *
 * Figma: node 9009:16915 | Selector: iz-image
 *
 * @example
 * <iz-image src="/hero.jpg" alt="Hero banner" ratio="16:9" />
 * <iz-image src="/thumb.png" alt="Thumbnail" ratio="1:1" objectFit="contain" fallback="/placeholder.png" />
 */

export type IzImageRatio     = 'auto' | '1:1' | '4:3' | '16:9';
export type IzImageObjectFit = 'cover' | 'contain';

@Component({
  selector: 'iz-image',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="wrapperClasses" [style]="wrapperStyle">
      @if (!hasError) {
        <img
          [class]="imageClasses"
          [src]="src"
          [alt]="alt"
          [loading]="lazy ? 'lazy' : 'eager'"
          (error)="onError()"
          (load)="onLoad()"
        />
      } @else if (fallback) {
        <img
          [class]="imageClasses"
          [src]="fallback"
          [alt]="alt"
          loading="eager"
        />
      } @else {
        <div class="iz-image__placeholder" role="img" [attr.aria-label]="alt || 'Image unavailable'">
          <span class="iz-image__placeholder-icon" aria-hidden="true">⬜</span>
        </div>
      }
    </div>
  `,
  styleUrl: './iz-image.component.css',
})
export class IzImageComponent {
  /** URL of the image to display. */
  @Input() src = '';

  /** Accessible description of the image. */
  @Input() alt = '';

  /** Aspect ratio for the container. 'auto' uses natural dimensions. */
  @Input() ratio: IzImageRatio = 'auto';

  /** CSS object-fit strategy for the image within its container. */
  @Input() objectFit: IzImageObjectFit = 'cover';

  /** Enables native lazy loading via the loading attribute. */
  @Input({ transform: booleanAttribute }) lazy = true;

  /** Fallback image URL shown when the primary src fails to load. */
  @Input() fallback = '';

  /** Emits when the image fails to load. */
  @Output() readonly imageError = new EventEmitter<void>();

  /** Emits when the image has successfully loaded. */
  @Output() readonly imageLoad = new EventEmitter<void>();

  protected hasError = false;

  private static readonly RATIO_MAP: Record<IzImageRatio, string | null> = {
    'auto':  null,
    '1:1':   '1 / 1',
    '4:3':   '4 / 3',
    '16:9':  '16 / 9',
  };

  protected get wrapperClasses(): string {
    return ['iz-image', `iz-image--ratio-${this.ratio.replace(':', 'x')}`].join(' ');
  }

  protected get wrapperStyle(): Record<string, string> {
    const aspectRatio = IzImageComponent.RATIO_MAP[this.ratio];
    return aspectRatio ? { 'aspect-ratio': aspectRatio } : {};
  }

  protected get imageClasses(): string {
    return ['iz-image__img', `iz-image__img--${this.objectFit}`].join(' ');
  }

  protected onError(): void {
    this.hasError = true;
    this.imageError.emit();
  }

  protected onLoad(): void {
    this.imageLoad.emit();
  }
}

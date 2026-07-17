import {
  AfterContentInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  ElementRef,
  OnDestroy,
  QueryList,
  booleanAttribute,
  inject,
  input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IzIconComponent } from '../icon/iz-icon.component';

/**
 * Carousel component — slides via ng-content with navigation and auto-play.
 *
 * Figma: node 9009:16911 | Selector: iz-carousel
 *
 * @example
 * <iz-carousel [autoPlay]="true" [interval]="4000">
 *   <div class="slide">Slide 1</div>
 *   <div class="slide">Slide 2</div>
 * </iz-carousel>
 */

@Component({
  selector: 'iz-carousel-slide',
  standalone: true,
  template: `<ng-content />`,
  host: { class: 'iz-carousel__slide' },
})
export class IzCarouselSlideComponent {}

@Component({
  selector: 'iz-carousel',
  standalone: true,
  imports: [CommonModule, IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="iz-carousel"
      [attr.aria-roledescription]="'carousel'"
      [attr.aria-label]="'Image carousel'"
    >
      <div class="iz-carousel__track-wrapper" (touchstart)="onTouchStart($event)" (touchend)="onTouchEnd($event)">
        <div
          class="iz-carousel__track"
          [style.transform]="'translateX(-' + currentIndex * 100 + '%)'"
          [attr.aria-live]="autoPlay() ? 'off' : 'polite'"
        >
          <ng-content />
        </div>
      </div>

      @if (showArrows() && slideCount > 1) {
        <button
          class="iz-carousel__arrow iz-carousel__arrow--prev"
          type="button"
          aria-label="Previous slide"
          [disabled]="currentIndex === 0 || null"
          (click)="prev()"
        >
          <iz-icon name="chevron-left" [size]="20" />
        </button>

        <button
          class="iz-carousel__arrow iz-carousel__arrow--next"
          type="button"
          aria-label="Next slide"
          [disabled]="currentIndex === slideCount - 1 || null"
          (click)="next()"
        >
          <iz-icon name="chevron-right" [size]="20" />
        </button>
      }

      @if (showDots() && slideCount > 1) {
        <div class="iz-carousel__dots" role="tablist" [attr.aria-label]="'Slide navigation'">
          @for (dot of dotArray; track $index) {
            <button
              class="iz-carousel__dot"
              [class.iz-carousel__dot--active]="$index === currentIndex"
              type="button"
              role="tab"
              [attr.aria-label]="'Slide ' + ($index + 1)"
              [attr.aria-selected]="$index === currentIndex"
              (click)="goTo($index)"
            ></button>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './iz-carousel.component.css',
})
export class IzCarouselComponent implements AfterContentInit, OnDestroy {
  private readonly cdr = inject(ChangeDetectorRef);

  /** Automatically advance slides. */
  readonly autoPlay = input(false, { transform: booleanAttribute });

  /** Auto-play interval in milliseconds. */
  readonly interval = input(3000);

  /** Show dot indicators. */
  readonly showDots = input(true, { transform: booleanAttribute });

  /** Show previous/next arrow buttons. */
  readonly showArrows = input(true, { transform: booleanAttribute });

  @ContentChildren(IzCarouselSlideComponent) private slides!: QueryList<IzCarouselSlideComponent>;

  protected currentIndex = 0;
  protected slideCount = 0;
  protected dotArray: number[] = [];

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private touchStartX = 0;

  ngAfterContentInit(): void {
    this.slideCount = this.slides.length;
    this.dotArray = Array.from({ length: this.slideCount }, (_, i) => i);
    this.cdr.markForCheck();

    this.slides.changes.subscribe(() => {
      this.slideCount = this.slides.length;
      this.dotArray = Array.from({ length: this.slideCount }, (_, i) => i);
      this.cdr.markForCheck();
    });

    if (this.autoPlay() && this.slideCount > 1) {
      this.startAutoPlay();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  protected next(): void {
    if (this.currentIndex < this.slideCount - 1) {
      this.currentIndex++;
      this.cdr.markForCheck();
    }
  }

  protected prev(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.cdr.markForCheck();
    }
  }

  protected goTo(index: number): void {
    this.currentIndex = index;
    this.cdr.markForCheck();
  }

  protected onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
  }

  protected onTouchEnd(event: TouchEvent): void {
    const delta = event.changedTouches[0].clientX - this.touchStartX;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  private startAutoPlay(): void {
    this.autoPlayTimer = setInterval(() => {
      if (this.currentIndex < this.slideCount - 1) {
        this.currentIndex++;
      } else {
        this.currentIndex = 0;
      }
      this.cdr.markForCheck();
    }, this.interval());
  }

  private stopAutoPlay(): void {
    if (this.autoPlayTimer !== null) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }
}

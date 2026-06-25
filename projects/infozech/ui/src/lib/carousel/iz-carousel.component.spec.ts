import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { IzCarouselComponent, IzCarouselSlideComponent } from './iz-carousel.component';

@Component({
  standalone: true,
  imports: [IzCarouselComponent, IzCarouselSlideComponent],
  template: `
    <iz-carousel [showDots]="true" [showArrows]="true">
      <iz-carousel-slide>Slide 1</iz-carousel-slide>
      <iz-carousel-slide>Slide 2</iz-carousel-slide>
      <iz-carousel-slide>Slide 3</iz-carousel-slide>
    </iz-carousel>
  `,
})
class HostComponent {}

describe('IzCarouselComponent', () => {
  let hostFixture: ComponentFixture<HostComponent>;
  let nativeEl: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    hostFixture = TestBed.createComponent(HostComponent);
    hostFixture.detectChanges();
    nativeEl = hostFixture.nativeElement;
  });

  it('should create the carousel', () => {
    const carousel = nativeEl.querySelector('.iz-carousel');
    expect(carousel).toBeTruthy();
  });

  it('should render dot indicators when showDots is true', () => {
    const dots = nativeEl.querySelectorAll('.iz-carousel__dot');
    expect(dots.length).toBe(3);
  });

  it('should render prev/next arrow buttons when showArrows is true', () => {
    const arrows = nativeEl.querySelectorAll('.iz-carousel__arrow');
    expect(arrows.length).toBe(2);
  });

  it('should start with first dot active', () => {
    const firstDot = nativeEl.querySelector('.iz-carousel__dot--active');
    expect(firstDot).toBeTruthy();
    const dots = nativeEl.querySelectorAll('.iz-carousel__dot');
    expect(dots[0].classList).toContain('iz-carousel__dot--active');
  });

  it('should advance to next slide on next arrow click', () => {
    const nextBtn: HTMLButtonElement = nativeEl.querySelector('.iz-carousel__arrow--next')!;
    nextBtn.click();
    hostFixture.detectChanges();
    const dots = nativeEl.querySelectorAll('.iz-carousel__dot');
    expect(dots[1].classList).toContain('iz-carousel__dot--active');
  });

  it('should go to a specific slide on dot click', () => {
    const dots = nativeEl.querySelectorAll<HTMLButtonElement>('.iz-carousel__dot');
    dots[2].click();
    hostFixture.detectChanges();
    expect(dots[2].classList).toContain('iz-carousel__dot--active');
  });

  it('should disable prev arrow on first slide', () => {
    const prevBtn: HTMLButtonElement = nativeEl.querySelector('.iz-carousel__arrow--prev')!;
    expect(prevBtn.disabled).toBeTrue();
  });
});

describe('IzCarouselComponent (standalone)', () => {
  let component: IzCarouselComponent;
  let fixture: ComponentFixture<IzCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCarouselComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

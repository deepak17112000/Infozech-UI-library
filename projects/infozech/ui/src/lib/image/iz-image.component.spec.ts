import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzImageComponent } from './iz-image.component';

describe('IzImageComponent', () => {
  let component: IzImageComponent;
  let fixture: ComponentFixture<IzImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzImageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzImageComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('src', 'https://example.com/image.jpg');
    fixture.componentRef.setInput('alt', 'Test image');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render img with correct src and alt', () => {
    const img: HTMLImageElement = fixture.nativeElement.querySelector('.iz-image__img');
    expect(img).toBeTruthy();
    expect(img.src).toContain('example.com/image.jpg');
    expect(img.alt).toBe('Test image');
  });

  it('should apply cover class by default', () => {
    const img = fixture.nativeElement.querySelector('.iz-image__img--cover');
    expect(img).toBeTruthy();
  });

  it('should apply contain class when objectFit is contain', () => {
    fixture.componentRef.setInput('objectFit', 'contain');
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('.iz-image__img--contain');
    expect(img).toBeTruthy();
  });

  it('should apply aspect-ratio style for 16:9 ratio', () => {
    fixture.componentRef.setInput('ratio', '16:9');
    fixture.detectChanges();
    const wrapper: HTMLElement = fixture.nativeElement.querySelector('.iz-image');
    expect(wrapper.style.aspectRatio).toBe('16 / 9');
  });

  it('should emit imageLoad when image loads', () => {
    const spy = jasmine.createSpy('imageLoad');
    component.imageLoad.subscribe(spy);
    const img: HTMLImageElement = fixture.nativeElement.querySelector('.iz-image__img');
    img.dispatchEvent(new Event('load'));
    expect(spy).toHaveBeenCalled();
  });

  it('should emit imageError when image fails to load', () => {
    const spy = jasmine.createSpy('imageError');
    component.imageError.subscribe(spy);
    const img: HTMLImageElement = fixture.nativeElement.querySelector('.iz-image__img');
    img.dispatchEvent(new Event('error'));
    expect(spy).toHaveBeenCalled();
    fixture.detectChanges();
    expect((component as unknown as { hasError: boolean }).hasError).toBeTrue();
  });

  it('should show fallback image when src fails and fallback is provided', () => {
    fixture.componentRef.setInput('fallback', 'https://example.com/fallback.jpg');
    (component as unknown as { hasError: boolean }).hasError = true;
    fixture.detectChanges();
    const imgs = fixture.nativeElement.querySelectorAll('.iz-image__img');
    expect(imgs.length).toBe(1);
    expect(imgs[0].src).toContain('fallback.jpg');
  });

  it('should show placeholder when no fallback and image fails', () => {
    fixture.componentRef.setInput('fallback', '');
    (component as unknown as { hasError: boolean }).hasError = true;
    fixture.detectChanges();
    const placeholder = fixture.nativeElement.querySelector('.iz-image__placeholder');
    expect(placeholder).toBeTruthy();
  });

  it('should use lazy loading by default', () => {
    const img: HTMLImageElement = fixture.nativeElement.querySelector('.iz-image__img');
    expect(img.loading).toBe('lazy');
  });
});

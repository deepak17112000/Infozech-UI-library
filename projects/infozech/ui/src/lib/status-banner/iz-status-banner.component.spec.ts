import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzStatusBannerComponent } from './iz-status-banner.component';

describe('IzStatusBannerComponent', () => {
  let component: IzStatusBannerComponent;
  let fixture: ComponentFixture<IzStatusBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzStatusBannerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzStatusBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be visible by default', () => {
    expect(component.visible).toBe(true);
    const banner = fixture.nativeElement.querySelector('.iz-status-banner');
    expect(banner).not.toBeNull();
  });

  it('should hide the banner when dismiss() is called', () => {
    component.dismiss();
    fixture.detectChanges();
    expect(component.visible).toBe(false);
    const banner = fixture.nativeElement.querySelector('.iz-status-banner');
    expect(banner).toBeNull();
  });

  it('should emit dismissed when dismiss() is called', () => {
    const spy = spyOn(component.dismissed, 'emit');
    component.dismiss();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct variant class', () => {
    fixture.componentRef.setInput('variant', 'error');
    fixture.detectChanges();
    const banner = fixture.nativeElement.querySelector('.iz-status-banner');
    expect(banner.classList.contains('iz-status-banner--error')).toBe(true);
  });

  it('should show the close button when dismissible is true', () => {
    fixture.componentRef.setInput('dismissible', true);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-status-banner__close');
    expect(btn).not.toBeNull();
  });

  it('should not show the close button when dismissible is false', () => {
    fixture.componentRef.setInput('dismissible', false);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-status-banner__close');
    expect(btn).toBeNull();
  });

  it('should use variantIcon when icon input is empty', () => {
    fixture.componentRef.setInput('variant', 'warning');
    expect(component.variantIcon).toBe('alert-triangle');
  });

  it('should render an icon svg (custom icon overrides default)', () => {
    fixture.componentRef.setInput('icon', 'bell');
    fixture.detectChanges();
    const iconEl = fixture.nativeElement.querySelector('.iz-status-banner__icon svg');
    expect(iconEl).toBeTruthy();
  });

  it('should call dismiss when close button is clicked', () => {
    fixture.componentRef.setInput('dismissible', true);
    fixture.detectChanges();
    const spy = spyOn(component, 'dismiss');
    const btn = fixture.nativeElement.querySelector('.iz-status-banner__close');
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('renders the bold title when provided', () => {
    expect(fixture.nativeElement.querySelector('.iz-status-banner__title')).toBeNull();
    fixture.componentRef.setInput('title', 'Action Required');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-status-banner__title')?.textContent?.trim())
      .toBe('Action Required');
  });

  it('renders a CTA button and emits action when clicked', () => {
    expect(fixture.nativeElement.querySelector('.iz-status-banner__actions iz-button')).toBeNull();
    fixture.componentRef.setInput('actionLabel', 'Renew now');
    fixture.detectChanges();
    const cta = fixture.nativeElement.querySelector('.iz-status-banner__actions iz-button button') as HTMLButtonElement;
    expect(cta).not.toBeNull();
    const spy = jasmine.createSpy('action');
    component.action.subscribe(spy);
    cta.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

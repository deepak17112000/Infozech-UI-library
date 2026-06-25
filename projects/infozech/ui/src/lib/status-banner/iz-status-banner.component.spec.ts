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
    const spy = jest.spyOn(component.dismissed, 'emit');
    component.dismiss();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct variant class', () => {
    component.variant = 'error';
    fixture.detectChanges();
    const banner = fixture.nativeElement.querySelector('.iz-status-banner');
    expect(banner.classList.contains('iz-status-banner--error')).toBe(true);
  });

  it('should show the close button when dismissible is true', () => {
    component.dismissible = true;
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-status-banner__close');
    expect(btn).not.toBeNull();
  });

  it('should not show the close button when dismissible is false', () => {
    component.dismissible = false;
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-status-banner__close');
    expect(btn).toBeNull();
  });

  it('should use variantIcon when icon input is empty', () => {
    component.variant = 'warning';
    expect(component.variantIcon).toBe('!');
  });

  it('should use custom icon when icon input is set', () => {
    component.icon = '★';
    fixture.detectChanges();
    const iconEl = fixture.nativeElement.querySelector('.iz-status-banner__icon');
    expect(iconEl.textContent).toBe('★');
  });

  it('should call dismiss when close button is clicked', () => {
    component.dismissible = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component, 'dismiss');
    const btn = fixture.nativeElement.querySelector('.iz-status-banner__close');
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzAlertComponent } from './iz-alert.component';

describe('IzAlertComponent', () => {
  let component: IzAlertComponent;
  let fixture: ComponentFixture<IzAlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzAlertComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzAlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be visible by default', () => {
    expect(component.visible).toBe(true);
    const alertEl = fixture.nativeElement.querySelector('.iz-alert');
    expect(alertEl).not.toBeNull();
  });

  it('should hide the alert when dismiss() is called', () => {
    component.dismiss();
    fixture.detectChanges();
    expect(component.visible).toBe(false);
    const alertEl = fixture.nativeElement.querySelector('.iz-alert');
    expect(alertEl).toBeNull();
  });

  it('should emit dismissed when dismiss() is called', () => {
    const spy = jest.spyOn(component.dismissed, 'emit');
    component.dismiss();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct variant class', () => {
    component.variant = 'error';
    fixture.detectChanges();
    const alertEl = fixture.nativeElement.querySelector('.iz-alert');
    expect(alertEl.classList.contains('iz-alert--error')).toBe(true);
  });

  it('should apply info variant class by default', () => {
    const alertEl = fixture.nativeElement.querySelector('.iz-alert');
    expect(alertEl.classList.contains('iz-alert--info')).toBe(true);
  });

  it('should show the dismiss button when dismissible is true', () => {
    component.dismissible = true;
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-alert__dismiss');
    expect(btn).not.toBeNull();
  });

  it('should not show the dismiss button when dismissible is false', () => {
    component.dismissible = false;
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-alert__dismiss');
    expect(btn).toBeNull();
  });

  it('should use variantIcon when icon input is empty', () => {
    component.variant = 'success';
    expect(component.variantIcon).toBe('✓');
  });

  it('should use custom icon when icon input is set', () => {
    component.icon = '★';
    fixture.detectChanges();
    const iconEl = fixture.nativeElement.querySelector('.iz-alert__icon');
    expect(iconEl.textContent).toBe('★');
  });
});

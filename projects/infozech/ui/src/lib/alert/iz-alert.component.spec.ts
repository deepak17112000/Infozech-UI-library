import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzAlertComponent } from './iz-alert.component';

describe('IzAlertComponent', () => {
  let component: IzAlertComponent;
  let fixture: ComponentFixture<IzAlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzAlertComponent],
    })
      .overrideComponent(IzAlertComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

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
    const spy = spyOn(component.dismissed, 'emit');
    component.dismiss();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct variant class', () => {
    fixture.componentRef.setInput('variant', 'error');
    fixture.detectChanges();
    const alertEl = fixture.nativeElement.querySelector('.iz-alert');
    expect(alertEl.classList.contains('iz-alert--error')).toBe(true);
  });

  it('should apply info variant class by default', () => {
    const alertEl = fixture.nativeElement.querySelector('.iz-alert');
    expect(alertEl.classList.contains('iz-alert--info')).toBe(true);
  });

  it('should show the dismiss button when dismissible is true', () => {
    fixture.componentRef.setInput('dismissible', true);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-alert__dismiss');
    expect(btn).not.toBeNull();
  });

  it('should not show the dismiss button when dismissible is false', () => {
    fixture.componentRef.setInput('dismissible', false);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-alert__dismiss');
    expect(btn).toBeNull();
  });

  it('should use variantIcon when icon input is empty', () => {
    fixture.componentRef.setInput('variant', 'success');
    expect(component.variantIcon).toBe('check-circle');
  });

  it('should render an icon svg (custom icon overrides default)', () => {
    fixture.componentRef.setInput('icon', 'bell');
    fixture.detectChanges();
    const iconEl = fixture.nativeElement.querySelector('.iz-alert__icon svg');
    expect(iconEl).toBeTruthy();
  });
});

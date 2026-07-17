import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPopconfirmComponent } from './iz-popconfirm.component';

describe('IzPopconfirmComponent', () => {
  let component: IzPopconfirmComponent;
  let fixture: ComponentFixture<IzPopconfirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzPopconfirmComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzPopconfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render popover when open is false', () => {
    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();
    const popover = fixture.nativeElement.querySelector('.iz-popconfirm');
    expect(popover).toBeNull();
  });

  it('should render popover when open is true', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    const popover = fixture.nativeElement.querySelector('.iz-popconfirm');
    expect(popover).not.toBeNull();
  });

  it('should emit confirmed and openChange(false) when confirm() is called', () => {
    const confirmedSpy = spyOn(component.confirmed, 'emit');
    const openChangeSpy = spyOn(component.openChange, 'emit');
    component.confirm();
    expect(confirmedSpy).toHaveBeenCalledTimes(1);
    expect(openChangeSpy).toHaveBeenCalledWith(false);
  });

  it('should emit cancelled and openChange(false) when cancel() is called', () => {
    const cancelledSpy = spyOn(component.cancelled, 'emit');
    const openChangeSpy = spyOn(component.openChange, 'emit');
    component.cancel();
    expect(cancelledSpy).toHaveBeenCalledTimes(1);
    expect(openChangeSpy).toHaveBeenCalledWith(false);
  });

  it('should emit confirmed when confirm button is clicked', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    const spy = spyOn(component.confirmed, 'emit');
    const btn = fixture.nativeElement.querySelector('.iz-popconfirm__btn--confirm');
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should emit cancelled when cancel button is clicked', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    const spy = spyOn(component.cancelled, 'emit');
    const btn = fixture.nativeElement.querySelector('.iz-popconfirm__btn--cancel');
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should apply placement class', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('placement', 'top');
    fixture.detectChanges();
    const popover = fixture.nativeElement.querySelector('.iz-popconfirm');
    expect(popover.classList.contains('iz-popconfirm--top')).toBe(true);
  });

  it('should display custom message', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('message', 'Remove this item?');
    fixture.detectChanges();
    const msg = fixture.nativeElement.querySelector('.iz-popconfirm__message');
    expect(msg.textContent).toContain('Remove this item?');
  });
});

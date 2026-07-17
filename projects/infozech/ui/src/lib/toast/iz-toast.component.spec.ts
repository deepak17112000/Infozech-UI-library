import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzToastComponent, IzToastItem } from './iz-toast.component';

const MOCK_TOASTS: IzToastItem[] = [
  { id: 'a', message: 'First toast', variant: 'info' },
  { id: 'b', message: 'Second toast', title: 'Done', variant: 'success' },
];

describe('IzToastComponent', () => {
  let component: IzToastComponent;
  let fixture: ComponentFixture<IzToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzToastComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzToastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all provided toasts', () => {
    fixture.componentRef.setInput('toasts', MOCK_TOASTS);
    fixture.detectChanges();
    const toastEls = fixture.nativeElement.querySelectorAll('.iz-toast');
    expect(toastEls.length).toBe(2);
  });

  it('should emit toastDismissed with the correct toast id', () => {
    fixture.componentRef.setInput('toasts', MOCK_TOASTS);
    fixture.detectChanges();
    const spy = spyOn(component.toastDismissed, 'emit');
    const closeButtons = fixture.nativeElement.querySelectorAll('.iz-toast__close');
    closeButtons[0].click();
    expect(spy).toHaveBeenCalledWith('a');
  });

  it('should emit toastDismissed with the second toast id', () => {
    fixture.componentRef.setInput('toasts', MOCK_TOASTS);
    fixture.detectChanges();
    const spy = spyOn(component.toastDismissed, 'emit');
    const closeButtons = fixture.nativeElement.querySelectorAll('.iz-toast__close');
    closeButtons[1].click();
    expect(spy).toHaveBeenCalledWith('b');
  });

  it('should apply position class to container', () => {
    fixture.componentRef.setInput('position', 'bottom-left');
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('.iz-toast-container');
    expect(container.classList.contains('iz-toast-container--bottom-left')).toBe(true);
  });

  it('should render no toasts when array is empty', () => {
    fixture.componentRef.setInput('toasts', []);
    fixture.detectChanges();
    const toastEls = fixture.nativeElement.querySelectorAll('.iz-toast');
    expect(toastEls.length).toBe(0);
  });

  it('should return correct variantIcon for each variant', () => {
    expect(component.variantIcon('info')).toBe('info');
    expect(component.variantIcon('success')).toBe('check-circle');
    expect(component.variantIcon('warning')).toBe('alert-triangle');
    expect(component.variantIcon('error')).toBe('x-circle');
  });
});

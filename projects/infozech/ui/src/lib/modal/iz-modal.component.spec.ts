import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzModalComponent } from './iz-modal.component';

describe('IzModalComponent', () => {
  let component: IzModalComponent;
  let fixture: ComponentFixture<IzModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the dialog when open is false', () => {
    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();
    const backdrop = fixture.nativeElement.querySelector('.iz-modal-backdrop');
    expect(backdrop).toBeNull();
  });

  it('should render the dialog when open is true', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    const backdrop = fixture.nativeElement.querySelector('.iz-modal-backdrop');
    expect(backdrop).not.toBeNull();
  });

  it('should emit closed when the close button is clicked', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    const spy = spyOn(component.closed, 'emit');
    const closeBtn = fixture.nativeElement.querySelector('.iz-modal__close');
    closeBtn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should emit closed on backdrop click when closeOnBackdrop is true', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('closeOnBackdrop', true);
    fixture.detectChanges();
    const spy = spyOn(component.closed, 'emit');
    component.onBackdropClick(new MouseEvent('click'));
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should not emit closed on backdrop click when closeOnBackdrop is false', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('closeOnBackdrop', false);
    fixture.detectChanges();
    const spy = spyOn(component.closed, 'emit');
    component.onBackdropClick(new MouseEvent('click'));
    expect(spy).not.toHaveBeenCalled();
  });

  it('should apply the size class to the modal panel', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    const modalEl = fixture.nativeElement.querySelector('.iz-modal');
    expect(modalEl.classList.contains('iz-modal--lg')).toBe(true);
  });

  it('should display the title when provided', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('title', 'Test Title');
    fixture.detectChanges();
    const titleEl = fixture.nativeElement.querySelector('.iz-modal__title');
    expect(titleEl.textContent).toContain('Test Title');
  });
});

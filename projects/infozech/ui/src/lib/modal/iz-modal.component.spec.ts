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
    component.open = false;
    fixture.detectChanges();
    const backdrop = fixture.nativeElement.querySelector('.iz-modal-backdrop');
    expect(backdrop).toBeNull();
  });

  it('should render the dialog when open is true', () => {
    component.open = true;
    fixture.detectChanges();
    const backdrop = fixture.nativeElement.querySelector('.iz-modal-backdrop');
    expect(backdrop).not.toBeNull();
  });

  it('should emit closed when the close button is clicked', () => {
    component.open = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component.closed, 'emit');
    const closeBtn = fixture.nativeElement.querySelector('.iz-modal__close');
    closeBtn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should emit closed on backdrop click when closeOnBackdrop is true', () => {
    component.open = true;
    component.closeOnBackdrop = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component.closed, 'emit');
    component.onBackdropClick(new MouseEvent('click'));
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should not emit closed on backdrop click when closeOnBackdrop is false', () => {
    component.open = true;
    component.closeOnBackdrop = false;
    fixture.detectChanges();
    const spy = jest.spyOn(component.closed, 'emit');
    component.onBackdropClick(new MouseEvent('click'));
    expect(spy).not.toHaveBeenCalled();
  });

  it('should apply the size class to the modal panel', () => {
    component.open = true;
    component.size = 'lg';
    fixture.detectChanges();
    const modalEl = fixture.nativeElement.querySelector('.iz-modal');
    expect(modalEl.classList.contains('iz-modal--lg')).toBe(true);
  });

  it('should display the title when provided', () => {
    component.open = true;
    component.title = 'Test Title';
    fixture.detectChanges();
    const titleEl = fixture.nativeElement.querySelector('.iz-modal__title');
    expect(titleEl.textContent).toContain('Test Title');
  });
});

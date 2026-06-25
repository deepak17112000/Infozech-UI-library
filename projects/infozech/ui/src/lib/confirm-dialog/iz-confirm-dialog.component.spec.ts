import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzConfirmDialogComponent } from './iz-confirm-dialog.component';

describe('IzConfirmDialogComponent', () => {
  let component: IzConfirmDialogComponent;
  let fixture: ComponentFixture<IzConfirmDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzConfirmDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzConfirmDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render when open is false', () => {
    component.open = false;
    fixture.detectChanges();
    const backdrop = fixture.nativeElement.querySelector('.iz-modal-backdrop');
    expect(backdrop).toBeNull();
  });

  it('should render when open is true', () => {
    component.open = true;
    fixture.detectChanges();
    const backdrop = fixture.nativeElement.querySelector('.iz-modal-backdrop');
    expect(backdrop).not.toBeNull();
  });

  it('should emit confirmed when confirm button is clicked', () => {
    component.open = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component.confirmed, 'emit');
    const buttons = fixture.nativeElement.querySelectorAll('.iz-btn');
    // confirm button is second
    const confirmBtn = Array.from(buttons as NodeListOf<HTMLButtonElement>).find(
      (b: HTMLButtonElement) => b.classList.contains('iz-btn--primary') || b.classList.contains('iz-btn--danger')
    );
    confirmBtn?.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should emit cancelled when cancel button is clicked', () => {
    component.open = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component.cancelled, 'emit');
    const cancelBtn = fixture.nativeElement.querySelector('.iz-btn--ghost');
    cancelBtn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should apply danger icon class when variant is danger', () => {
    component.open = true;
    component.variant = 'danger';
    fixture.detectChanges();
    const icon = fixture.nativeElement.querySelector('.iz-confirm__icon');
    expect(icon.classList.contains('iz-confirm__icon--danger')).toBe(true);
  });

  it('should show "!" icon for danger variant', () => {
    component.open = true;
    component.variant = 'danger';
    fixture.detectChanges();
    const icon = fixture.nativeElement.querySelector('.iz-confirm__icon');
    expect(icon.textContent.trim()).toBe('!');
  });

  it('should show "?" icon for default variant', () => {
    component.open = true;
    component.variant = 'default';
    fixture.detectChanges();
    const icon = fixture.nativeElement.querySelector('.iz-confirm__icon');
    expect(icon.textContent.trim()).toBe('?');
  });

  it('should display custom labels', () => {
    component.open = true;
    component.confirmLabel = 'Delete';
    component.cancelLabel = 'Keep';
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('.iz-btn');
    const texts = Array.from(buttons as NodeListOf<HTMLButtonElement>).map((b: HTMLButtonElement) => b.textContent?.trim());
    expect(texts).toContain('Delete');
    expect(texts).toContain('Keep');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzConfirmDialogComponent } from './iz-confirm-dialog.component';

describe('IzConfirmDialogComponent', () => {
  let component: IzConfirmDialogComponent;
  let fixture: ComponentFixture<IzConfirmDialogComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzConfirmDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzConfirmDialogComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement as HTMLElement;
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
  });

  const footerBtn = (text: string) =>
    Array.from(el.querySelectorAll('.iz-confirm__actions iz-button button'))
      .find(b => b.textContent?.trim() === text) as HTMLButtonElement;

  it('should create', () => expect(component).toBeTruthy());

  it('should not render when open is false', () => {
    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();
    expect(el.querySelector('.iz-modal-backdrop')).toBeNull();
  });

  it('should render when open is true', () => {
    expect(el.querySelector('.iz-modal-backdrop')).not.toBeNull();
    expect(el.querySelector('.iz-confirm__header')).not.toBeNull();
  });

  it('renders title + message and reuses iz-button for the footer', () => {
    fixture.componentRef.setInput('title', 'Delete this?');
    fixture.componentRef.setInput('message', 'This cannot be undone.');
    fixture.detectChanges();
    expect(el.querySelector('.iz-confirm__title')?.textContent?.trim()).toBe('Delete this?');
    expect(el.querySelector('.iz-confirm__message')?.textContent?.trim()).toBe('This cannot be undone.');
    expect(el.querySelectorAll('.iz-confirm__actions iz-button').length).toBe(2);
  });

  it('emits confirmed when the confirm button is clicked', () => {
    fixture.componentRef.setInput('confirmLabel', 'Delete');
    fixture.detectChanges();
    const spy = spyOn(component.confirmed, 'emit');
    footerBtn('Delete').click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('emits cancelled when the cancel button is clicked', () => {
    fixture.componentRef.setInput('cancelLabel', 'Keep');
    fixture.detectChanges();
    const spy = spyOn(component.cancelled, 'emit');
    footerBtn('Keep').click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('emits cancelled when the header close button is clicked', () => {
    const spy = spyOn(component.cancelled, 'emit');
    (el.querySelector('.iz-confirm__close') as HTMLButtonElement).click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('renders an svg close icon (no text glyph)', () => {
    expect(el.querySelector('.iz-confirm__close svg')).toBeTruthy();
  });
});

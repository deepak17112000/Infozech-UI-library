import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTagComponent } from './iz-tag.component';

describe('IzTagComponent', () => {
  let component: IzTagComponent;
  let fixture: ComponentFixture<IzTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTagComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply default variant class', () => {
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-tag');
    expect(el.classList.contains('iz-tag--default')).toBeTrue();
  });

  it('should apply primary variant class', () => {
    fixture.componentRef.setInput('variant', 'primary');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-tag');
    expect(el.classList.contains('iz-tag--primary')).toBeTrue();
  });

  it('should apply success variant class', () => {
    fixture.componentRef.setInput('variant', 'success');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-tag');
    expect(el.classList.contains('iz-tag--success')).toBeTrue();
  });

  it('should not show remove button when removable is false', () => {
    fixture.componentRef.setInput('removable', false);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-tag__remove');
    expect(btn).toBeNull();
  });

  it('should show remove button when removable is true', () => {
    fixture.componentRef.setInput('removable', true);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-tag__remove');
    expect(btn).toBeTruthy();
  });

  it('should emit removed event when remove button is clicked', () => {
    fixture.componentRef.setInput('removable', true);
    fixture.detectChanges();
    const removedSpy = jasmine.createSpy('removed');
    component.removed.subscribe(removedSpy);
    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.iz-tag__remove');
    btn.click();
    expect(removedSpy).toHaveBeenCalledTimes(1);
  });

  it('should apply size class', () => {
    fixture.componentRef.setInput('size', 'sm');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-tag');
    expect(el.classList.contains('iz-tag--sm')).toBeTrue();
  });

  it('should have aria-label on remove button', () => {
    fixture.componentRef.setInput('removable', true);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-tag__remove');
    expect(btn.getAttribute('aria-label')).toBe('Remove');
  });
});

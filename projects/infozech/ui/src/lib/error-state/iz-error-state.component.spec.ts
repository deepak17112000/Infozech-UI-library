import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzErrorStateComponent } from './iz-error-state.component';

describe('IzErrorStateComponent', () => {
  let fixture: ComponentFixture<IzErrorStateComponent>;
  let component: IzErrorStateComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzErrorStateComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzErrorStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('shows 404 code and title for 404 variant', () => {
    fixture.componentRef.setInput('variant', '404');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-error-state__code')?.textContent).toContain('404');
    expect(component.errorTitle).toBe('Page not found');
  });

  it('uses custom title when provided', () => {
    fixture.componentRef.setInput('title', 'Custom error');
    fixture.detectChanges();
    expect(component.errorTitle).toBe('Custom error');
  });

  it('emits retry on retry button click', () => {
    const spy = jasmine.createSpy();
    component.retry.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-error-state__btn--primary')?.click();
    expect(spy).toHaveBeenCalled();
  });

  it('emits goHome on home button click', () => {
    const spy = jasmine.createSpy();
    component.goHome.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-error-state__btn--ghost')?.click();
    expect(spy).toHaveBeenCalled();
  });
});

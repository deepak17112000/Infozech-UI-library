import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzButtonComponent } from './iz-button.component';

describe('IzButtonComponent', () => {
  let fixture: ComponentFixture<IzButtonComponent>;
  let component: IzButtonComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzButtonComponent],
    }).compileComponents();

    fixture   = TestBed.createComponent(IzButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('defaults to primary type and medium size', () => {
    expect(component.type()).toBe('primary');
    expect(component.size()).toBe('medium');
  });

  it('does not emit clicked when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.clicked.subscribe(spy);
    fixture.debugElement.nativeElement.querySelector('button').click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('emits clicked when enabled', () => {
    const spy = jasmine.createSpy();
    component.clicked.subscribe(spy);
    fixture.debugElement.nativeElement.querySelector('button').click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('applies correct CSS class for each type', () => {
    (['primary', 'secondary', 'tertiary', 'tonal'] as const).forEach((t) => {
      fixture.componentRef.setInput('type', t);
      fixture.detectChanges();
      const btn = fixture.debugElement.nativeElement.querySelector('button');
      expect(btn.classList).toContain(`iz-btn--${t}`);
    });
  });
});

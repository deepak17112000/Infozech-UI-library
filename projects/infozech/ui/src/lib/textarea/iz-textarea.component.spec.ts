import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTextareaComponent } from './iz-textarea.component';

describe('IzTextareaComponent', () => {
  let fixture: ComponentFixture<IzTextareaComponent>;
  let component: IzTextareaComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzTextareaComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzTextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders label', () => {
    fixture.componentRef.setInput('label', 'Notes');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-field__label')?.textContent).toContain('Notes');
  });

  it('emits onChange on input', () => {
    const spy = jasmine.createSpy('onChange');
    component.registerOnChange(spy);
    const ta: HTMLTextAreaElement = fixture.nativeElement.querySelector('textarea');
    ta.value = 'hello';
    ta.dispatchEvent(new Event('input'));
    expect(spy).toHaveBeenCalledWith('hello');
  });

  it('shows error class on error state', () => {
    fixture.componentRef.setInput('state', 'error');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-field--error')).toBeTruthy();
  });

  it('writeValue sets value', () => {
    component.writeValue('prefilled');
    fixture.detectChanges();
    expect(component['value']).toBe('prefilled');
  });
});

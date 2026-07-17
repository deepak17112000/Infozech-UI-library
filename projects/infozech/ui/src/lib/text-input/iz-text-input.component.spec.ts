import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTextInputComponent } from './iz-text-input.component';

describe('IzTextInputComponent', () => {
  let fixture: ComponentFixture<IzTextInputComponent>;
  let component: IzTextInputComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzTextInputComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzTextInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders label when provided', () => {
    fixture.componentRef.setInput('label', 'Email');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-field__label')?.textContent).toContain('Email');
  });

  it('emits value via onChange on input', () => {
    const spy = jasmine.createSpy('onChange');
    component.registerOnChange(spy);
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'test@example.com';
    input.dispatchEvent(new Event('input'));
    expect(spy).toHaveBeenCalledWith('test@example.com');
  });

  it('applies error state class', () => {
    fixture.componentRef.setInput('state', 'error');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-field--error')).toBeTruthy();
  });

  it('shows error message when state is error', () => {
    fixture.componentRef.setInput('state', 'error');
    fixture.componentRef.setInput('errorMessage', 'Required field');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-field__hint--error')?.textContent).toContain('Required field');
  });

  it('sets disabled via setDisabledState', () => {
    component.setDisabledState(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('input').disabled).toBeTrue();
  });

  it('writes value via writeValue', () => {
    component.writeValue('hello');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('input').value).toBe('hello');
  });
});

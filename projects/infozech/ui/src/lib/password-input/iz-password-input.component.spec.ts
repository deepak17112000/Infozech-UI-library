import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPasswordInputComponent } from './iz-password-input.component';

describe('IzPasswordInputComponent', () => {
  let fixture: ComponentFixture<IzPasswordInputComponent>;
  let component: IzPasswordInputComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzPasswordInputComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzPasswordInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('starts with type=password', () => {
    expect(fixture.nativeElement.querySelector('input').type).toBe('password');
  });

  it('toggles to text on button click', () => {
    fixture.nativeElement.querySelector('.iz-field__toggle-btn').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('input').type).toBe('text');
  });

  it('emits onChange on input', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'Secret123!';
    input.dispatchEvent(new Event('input'));
    expect(spy).toHaveBeenCalledWith('Secret123!');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { IzDatePickerComponent } from './iz-date-picker.component';

describe('IzDatePickerComponent', () => {
  let fixture: ComponentFixture<IzDatePickerComponent>;
  let component: IzDatePickerComponent;
  let nativeEl: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzDatePickerComponent, FormsModule],
    }).compileComponents();

    fixture   = TestBed.createComponent(IzDatePickerComponent);
    component = fixture.componentInstance;
    nativeEl  = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('defaults to mode "date" with no label or placeholder', () => {
    expect(component.mode).toBe('date');
    expect(component.label).toBe('');
    expect(component.placeholder).toBe('');
  });

  it('renders a label element when label is provided', () => {
    component.label = 'Birth Date';
    fixture.detectChanges();
    const label = nativeEl.querySelector<HTMLLabelElement>('.iz-date-picker__label');
    expect(label).not.toBeNull();
    expect(label!.textContent!.trim()).toBe('Birth Date');
  });

  it('does not render a label element when label is empty', () => {
    component.label = '';
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-date-picker__label')).toBeNull();
  });

  it('sets native input type to "date" in date mode', () => {
    component.mode = 'date';
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.type).toBe('date');
  });

  it('sets native input type to "datetime-local" in datetime mode', () => {
    component.mode = 'datetime';
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.type).toBe('datetime-local');
  });

  it('sets native input type to "time" in time mode', () => {
    component.mode = 'time';
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.type).toBe('time');
  });

  it('disables the native input when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.disabled).toBeTrue();
  });

  it('adds the disabled CSS modifier class to the control wrapper', () => {
    component.disabled = true;
    fixture.detectChanges();
    const control = nativeEl.querySelector('.iz-date-picker__control');
    expect(control!.classList).toContain('iz-date-picker__control--disabled');
  });

  it('shows hint text when hint is set and there is no error', () => {
    component.hint = 'Select a future date';
    component.errorMessage = '';
    fixture.detectChanges();
    const hint = nativeEl.querySelector('.iz-date-picker__hint');
    expect(hint).not.toBeNull();
    expect(hint!.textContent!.trim()).toBe('Select a future date');
  });

  it('shows error message and hides hint when errorMessage is set', () => {
    component.hint = 'Select a future date';
    component.errorMessage = 'Date is required';
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-date-picker__hint')).toBeNull();
    const error = nativeEl.querySelector('.iz-date-picker__error');
    expect(error).not.toBeNull();
    expect(error!.textContent).toContain('Date is required');
  });

  it('adds error CSS modifier class when errorMessage is non-empty', () => {
    component.errorMessage = 'Invalid date';
    fixture.detectChanges();
    const control = nativeEl.querySelector('.iz-date-picker__control');
    expect(control!.classList).toContain('iz-date-picker__control--error');
  });

  it('calls onChange when the user types a value', () => {
    const spy = jasmine.createSpy('onChange');
    component.registerOnChange(spy);
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input')!;
    input.value = '2025-01-15';
    input.dispatchEvent(new Event('input'));
    expect(spy).toHaveBeenCalledWith('2025-01-15');
  });

  it('writeValue updates the inner value and reflects in the input', () => {
    component.writeValue('2025-06-01');
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.value).toBe('2025-06-01');
  });

  it('setDisabledState disables the component', () => {
    component.setDisabledState(true);
    fixture.detectChanges();
    expect(component.disabled).toBeTrue();
  });

  it('sets the min attribute on the native input', () => {
    component.mode = 'date';
    component.min  = new Date('2024-01-01');
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.getAttribute('min')).toBe('2024-01-01');
  });

  it('sets the max attribute on the native input', () => {
    component.mode = 'date';
    component.max  = new Date('2024-12-31');
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input!.getAttribute('max')).toBe('2024-12-31');
  });

  it('shows a calendar icon for date mode', () => {
    component.mode = 'date';
    fixture.detectChanges();
    const icon = nativeEl.querySelector('.iz-date-picker__icon .iz-icon');
    expect(icon!.textContent!.trim()).toBe('calendar_today');
  });

  it('shows a schedule icon for time mode', () => {
    component.mode = 'time';
    fixture.detectChanges();
    const icon = nativeEl.querySelector('.iz-date-picker__icon .iz-icon');
    expect(icon!.textContent!.trim()).toBe('schedule');
  });
});

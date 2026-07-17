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

  const control = () => nativeEl.querySelector<HTMLElement>('.iz-date-picker__control')!;

  it('should create', () => expect(component).toBeTruthy());

  it('defaults to mode "date" with no label or placeholder', () => {
    expect(component.mode()).toBe('date');
    expect(component.label()).toBe('');
    expect(component.placeholder()).toBe('');
  });

  it('renders a label element when label is provided', () => {
    fixture.componentRef.setInput('label', 'Birth Date');
    fixture.detectChanges();
    const label = nativeEl.querySelector<HTMLLabelElement>('.iz-date-picker__label');
    expect(label).not.toBeNull();
    expect(label!.textContent!.trim()).toBe('Birth Date');
  });

  it('does not render a label element when label is empty', () => {
    expect(nativeEl.querySelector('.iz-date-picker__label')).toBeNull();
  });

  it('renders a clickable control (not a native input) in date mode', () => {
    expect(control().getAttribute('role')).toBe('button');
    expect(nativeEl.querySelector('.iz-date-picker__input')).toBeNull();
  });

  it('shows the placeholder text when no date is selected', () => {
    fixture.componentRef.setInput('placeholder', 'Pick a day');
    fixture.detectChanges();
    expect(control().textContent).toContain('Pick a day');
  });

  it('opens the calendar panel on click and closes on a second click', () => {
    expect(nativeEl.querySelector('.iz-date-picker__panel')).toBeNull();
    control().click();
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-date-picker__panel')).not.toBeNull();
    control().click();
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-date-picker__panel')).toBeNull();
  });

  it('renders 42 day cells when open', () => {
    control().click();
    fixture.detectChanges();
    const days = nativeEl.querySelectorAll('.iz-date-picker__day');
    expect(days.length).toBe(42);
  });

  it('renders seven weekday headers', () => {
    control().click();
    fixture.detectChanges();
    const weekdays = nativeEl.querySelectorAll('.iz-date-picker__weekday');
    expect(weekdays.length).toBe(7);
  });

  it('selecting a day then Done emits an ISO date and updates the display', () => {
    const spy = jasmine.createSpy('onChange');
    component.registerOnChange(spy);
    component.writeValue('2025-01-15');
    fixture.detectChanges();

    control().click(); // open
    fixture.detectChanges();
    // Click the "20" of the current (January 2025) month
    const target = Array.from(nativeEl.querySelectorAll<HTMLButtonElement>('.iz-date-picker__day'))
      .find(b => b.textContent!.trim() === '20' && !b.classList.contains('iz-date-picker__day--other'))!;
    target.click();
    fixture.detectChanges();
    nativeEl.querySelector<HTMLButtonElement>('.iz-date-picker__done')!.click();
    fixture.detectChanges();

    expect(spy).toHaveBeenCalledWith('2025-01-20');
    expect(control().textContent).toContain('20/01/2025');
  });

  it('applies a custom display format', () => {
    fixture.componentRef.setInput('format', 'YYYY-MM-DD');
    component.writeValue('2025-03-09');
    fixture.detectChanges();
    expect(control().textContent).toContain('2025-03-09');
  });

  it('marks the selected day with the selected modifier when open', () => {
    component.writeValue('2025-01-15');
    fixture.detectChanges();
    control().click();
    fixture.detectChanges();
    const selected = nativeEl.querySelector('.iz-date-picker__day--selected');
    expect(selected).not.toBeNull();
    expect(selected!.textContent!.trim()).toBe('15');
  });

  it('disables days outside the min/max range', () => {
    fixture.componentRef.setInput('min', new Date(2025, 0, 10));
    fixture.componentRef.setInput('max', new Date(2025, 0, 20));
    component.writeValue('2025-01-15');
    fixture.detectChanges();
    control().click();
    fixture.detectChanges();
    const day5 = Array.from(nativeEl.querySelectorAll<HTMLButtonElement>('.iz-date-picker__day'))
      .find(b => b.textContent!.trim() === '5' && !b.classList.contains('iz-date-picker__day--other'))!;
    expect(day5.disabled).toBeTrue();
  });

  it('does not open when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    control().click();
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-date-picker__panel')).toBeNull();
    expect(control().classList).toContain('iz-date-picker__control--disabled');
  });

  it('falls back to a native time input in time mode', () => {
    fixture.componentRef.setInput('mode', 'time');
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input');
    expect(input).not.toBeNull();
    expect(input!.type).toBe('time');
  });

  it('emits the typed value in time mode', () => {
    const spy = jasmine.createSpy('onChange');
    component.registerOnChange(spy);
    fixture.componentRef.setInput('mode', 'time');
    fixture.detectChanges();
    const input = nativeEl.querySelector<HTMLInputElement>('.iz-date-picker__input')!;
    input.value = '09:30';
    input.dispatchEvent(new Event('input'));
    expect(spy).toHaveBeenCalledWith('09:30');
  });

  it('shows hint text when hint is set and there is no error', () => {
    fixture.componentRef.setInput('hint', 'Select a future date');
    fixture.detectChanges();
    const hint = nativeEl.querySelector('.iz-date-picker__hint');
    expect(hint).not.toBeNull();
    expect(hint!.textContent!.trim()).toBe('Select a future date');
  });

  it('shows error message and hides hint when errorMessage is set', () => {
    fixture.componentRef.setInput('hint', 'Select a future date');
    fixture.componentRef.setInput('errorMessage', 'Date is required');
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-date-picker__hint')).toBeNull();
    const error = nativeEl.querySelector('.iz-date-picker__error');
    expect(error).not.toBeNull();
    expect(error!.textContent).toContain('Date is required');
  });

  it('adds error CSS modifier class when errorMessage is non-empty', () => {
    fixture.componentRef.setInput('errorMessage', 'Invalid date');
    fixture.detectChanges();
    expect(control().classList).toContain('iz-date-picker__control--error');
  });

  it('setDisabledState disables the component', () => {
    component.setDisabledState(true);
    fixture.detectChanges();
    expect(component.disabled()).toBeTrue();
  });

  it('renders an svg calendar icon in the trigger (no glyph text)', () => {
    const icon = control().querySelector('.iz-date-picker__icon svg');
    expect(icon).toBeTruthy();
  });
});

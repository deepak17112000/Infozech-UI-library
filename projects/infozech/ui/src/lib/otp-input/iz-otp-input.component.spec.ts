import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzOtpInputComponent } from './iz-otp-input.component';

describe('IzOtpInputComponent', () => {
  let component: IzOtpInputComponent;
  let fixture: ComponentFixture<IzOtpInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzOtpInputComponent],
    })
      .overrideComponent(IzOtpInputComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

    fixture = TestBed.createComponent(IzOtpInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of cells based on length input', () => {
    fixture.componentRef.setInput('length', 4);
    fixture.detectChanges();
    const cells = fixture.nativeElement.querySelectorAll('.iz-otp__cell');
    expect(cells.length).toBe(4);
  });

  it('should default to 6 cells', () => {
    const cells = fixture.nativeElement.querySelectorAll('.iz-otp__cell');
    expect(cells.length).toBe(6);
  });

  it('should emit completed when all cells are filled', () => {
    const completedSpy = jasmine.createSpy('completed');
    fixture.componentRef.setInput('length', 4);
    component.completed.subscribe(completedSpy);
    fixture.detectChanges();

    // Simulate writeValue with a 4-char string
    component.writeValue('1234');
    // Manually trigger emit by simulating internal state
    (component as unknown as { cells: string[] }).cells = ['1', '2', '3', '4'];
    (component as unknown as { emit: () => void }).emit();

    expect(completedSpy).toHaveBeenCalledWith('1234');
  });

  it('should emit valueChange on partial input', () => {
    const valueChangeSpy = jasmine.createSpy('valueChange');
    component.valueChange.subscribe(valueChangeSpy);
    fixture.detectChanges();

    (component as unknown as { cells: string[] }).cells = ['1', '2', '', '', '', ''];
    (component as unknown as { emit: () => void }).emit();

    expect(valueChangeSpy).toHaveBeenCalledWith('12');
  });

  it('should apply disabled class when disabled input is true', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('.iz-otp');
    expect(host.classList).toContain('iz-otp--disabled');
  });

  it('should set disabled state via ControlValueAccessor', () => {
    component.setDisabledState(true);
    expect(component.disabled()).toBeTrue();
  });

  it('should populate cells from writeValue', () => {
    component.writeValue('567');
    const cells = (component as unknown as { cells: string[] }).cells;
    expect(cells[0]).toBe('5');
    expect(cells[1]).toBe('6');
    expect(cells[2]).toBe('7');
  });

  it('should resize cells array when length changes', () => {
    fixture.componentRef.setInput('length', 4);
    fixture.detectChanges();
    fixture.componentRef.setInput('length', 6);
    fixture.detectChanges();
    const cells = (component as unknown as { cells: string[] }).cells;
    expect(cells.length).toBe(6);
  });

  it('should register onChange callback', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);
    (component as unknown as { onChange: (v: string) => void }).onChange('test');
    expect(fn).toHaveBeenCalledWith('test');
  });

  it('should register onTouched callback', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);
    (component as unknown as { onTouched: () => void }).onTouched();
    expect(fn).toHaveBeenCalled();
  });
});

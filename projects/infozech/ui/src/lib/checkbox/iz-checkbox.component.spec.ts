import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCheckboxComponent } from './iz-checkbox.component';
import { By } from '@angular/platform-browser';

describe('IzCheckboxComponent', () => {
  let component: IzCheckboxComponent;
  let fixture: ComponentFixture<IzCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCheckboxComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle checked state on click when not disabled', () => {
    component.checked = false;
    component.disabled = false;
    const emitted: boolean[] = [];
    component.checkedChange.subscribe((v: boolean) => emitted.push(v));

    component.toggle();
    fixture.detectChanges();

    expect(component.checked).toBeTrue();
    expect(emitted).toEqual([true]);
  });

  it('should NOT toggle when disabled', () => {
    component.checked = false;
    component.disabled = true;
    const emitted: boolean[] = [];
    component.checkedChange.subscribe((v: boolean) => emitted.push(v));

    component.toggle();
    fixture.detectChanges();

    expect(component.checked).toBeFalse();
    expect(emitted.length).toBe(0);
  });

  it('should clear indeterminate state when toggled', () => {
    component.indeterminate = true;
    component.checked = false;
    component.disabled = false;

    component.toggle();
    fixture.detectChanges();

    expect(component.indeterminate).toBeFalse();
    expect(component.checked).toBeTrue();
  });

  it('should implement writeValue from ControlValueAccessor', () => {
    component.writeValue(true);
    fixture.detectChanges();
    expect(component.checked).toBeTrue();

    component.writeValue(false);
    fixture.detectChanges();
    expect(component.checked).toBeFalse();
  });

  it('should render label when provided', () => {
    component.label = 'Accept terms';
    fixture.detectChanges();
    const label = fixture.debugElement.query(By.css('.iz-checkbox-label'));
    expect(label.nativeElement.textContent.trim()).toBe('Accept terms');
  });

  it('should apply disabled class when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    const wrapper = fixture.debugElement.query(By.css('.iz-checkbox-wrapper'));
    expect(wrapper.nativeElement.classList).toContain('iz-checkbox--disabled');
  });

  it('should set disabled state via setDisabledState', () => {
    component.setDisabledState(true);
    fixture.detectChanges();
    expect(component.disabled).toBeTrue();
  });
});

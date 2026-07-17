import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzRadioGroupComponent, RadioOption } from './iz-radio-group.component';
import { By } from '@angular/platform-browser';

const mockOptions: RadioOption[] = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c' },
];

describe('IzRadioGroupComponent', () => {
  let component: IzRadioGroupComponent;
  let fixture: ComponentFixture<IzRadioGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzRadioGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzRadioGroupComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', mockOptions);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all options', () => {
    const labels = fixture.debugElement.queryAll(By.css('.iz-radio-option'));
    expect(labels.length).toBe(3);
  });

  it('should select an option and emit valueChange', () => {
    const emitted: string[] = [];
    component.value.subscribe((v: string) => emitted.push(v));

    component.select('b');
    fixture.detectChanges();

    expect(component.value()).toBe('b');
    expect(emitted).toEqual(['b']);
  });

  it('should NOT select when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    const emitted: string[] = [];
    component.value.subscribe((v: string) => emitted.push(v));

    component.select('a');
    fixture.detectChanges();

    expect(component.value()).toBe('');
    expect(emitted.length).toBe(0);
  });

  it('should apply selected class to the selected option', () => {
    fixture.componentRef.setInput('value', 'c');
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css('.iz-radio-option'));
    expect(options[2].nativeElement.classList).toContain('iz-radio-option--selected');
  });

  it('should implement writeValue from ControlValueAccessor', () => {
    component.writeValue('b');
    fixture.detectChanges();
    expect(component.value()).toBe('b');
  });

  it('should set disabled state via setDisabledState', () => {
    component.setDisabledState(true);
    fixture.detectChanges();
    expect(component.disabled()).toBeTrue();
    const group = fixture.debugElement.query(By.css('.iz-radio-group'));
    expect(group.nativeElement.classList).toContain('iz-radio-group--disabled');
  });
});

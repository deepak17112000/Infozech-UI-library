import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSelectComponent } from './iz-select.component';

const OPTIONS = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry', disabled: true },
];

describe('IzSelectComponent', () => {
  let fixture: ComponentFixture<IzSelectComponent>;
  let component: IzSelectComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSelectComponent] })
      .overrideComponent(IzSelectComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();
    fixture = TestBed.createComponent(IzSelectComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', OPTIONS);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('opens dropdown on click', () => {
    (component as unknown as { toggle: () => void }).toggle();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-select__dropdown')).toBeTruthy();
  });

  it('selects option and emits onChange', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    (component as unknown as { toggle: () => void }).toggle();
    fixture.detectChanges();
    fixture.nativeElement.querySelectorAll('.iz-select__option')[1].click();
    expect(spy).toHaveBeenCalledWith('banana');
  });

  it('does not select disabled option', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    (component as unknown as { toggle: () => void }).toggle();
    fixture.detectChanges();
    fixture.nativeElement.querySelectorAll('.iz-select__option')[2].click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('writeValue sets selected label', () => {
    component.writeValue('apple');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-select__value').textContent).toContain('Apple');
  });
});

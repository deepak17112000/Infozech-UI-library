import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzMultiSelectComponent } from './iz-multi-select.component';

const OPTIONS = [
  { label: 'Red', value: 'red' },
  { label: 'Green', value: 'green' },
  { label: 'Blue', value: 'blue' },
];

describe('IzMultiSelectComponent', () => {
  let fixture: ComponentFixture<IzMultiSelectComponent>;
  let component: IzMultiSelectComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzMultiSelectComponent] })
      .overrideComponent(IzMultiSelectComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();
    fixture = TestBed.createComponent(IzMultiSelectComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', OPTIONS);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('toggles selection', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    component['open'] = true;
    fixture.detectChanges();
    fixture.nativeElement.querySelectorAll('.iz-select__option')[0].click();
    expect(spy).toHaveBeenCalledWith(['red']);
    fixture.nativeElement.querySelectorAll('.iz-select__option')[1].click();
    expect(spy).toHaveBeenCalledWith(['red', 'green']);
  });

  it('deselects on tag remove click', () => {
    component.writeValue(['red', 'green']);
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    fixture.nativeElement.querySelector('.iz-multi__tag-remove').click();
    expect(spy).toHaveBeenCalledWith(['green']);
  });
});

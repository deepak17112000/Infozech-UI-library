import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSliderComponent } from './iz-slider.component';

describe('IzSliderComponent', () => {
  let fixture: ComponentFixture<IzSliderComponent>;
  let component: IzSliderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSliderComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSliderComponent);
    component = fixture.componentInstance;
    component.min = 0;
    component.max = 100;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('emits onChange on input', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type="range"]');
    input.value = '50';
    input.dispatchEvent(new Event('input'));
    expect(spy).toHaveBeenCalledWith(50);
  });

  it('writeValue updates value', () => {
    component.writeValue(75);
    expect(component['value']).toBe(75);
  });

  it('shows label when provided', () => {
    component.label = 'Volume';
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-slider__label')?.textContent).toContain('Volume');
  });
});

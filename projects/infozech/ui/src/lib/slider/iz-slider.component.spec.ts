import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSliderComponent } from './iz-slider.component';

describe('IzSliderComponent', () => {
  let fixture: ComponentFixture<IzSliderComponent>;
  let component: IzSliderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSliderComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSliderComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('min', 0);
    fixture.componentRef.setInput('max', 100);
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
    fixture.componentRef.setInput('label', 'Volume');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-slider__label')?.textContent).toContain('Volume');
  });

  it('renders the value tooltip above the thumb when showTooltip is true', () => {
    expect(fixture.nativeElement.querySelector('.iz-slider__tooltip')).toBeNull();
    fixture.componentRef.setInput('showTooltip', true);
    component.writeValue(60);
    fixture.detectChanges();
    const tip = fixture.nativeElement.querySelector('.iz-slider__tooltip');
    expect(tip).not.toBeNull();
    expect(tip.textContent.trim()).toBe('60');
  });
});

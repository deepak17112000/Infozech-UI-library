import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzToggleComponent } from './iz-toggle.component';

describe('IzToggleComponent', () => {
  let fixture: ComponentFixture<IzToggleComponent>;
  let component: IzToggleComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzToggleComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('toggles checked state on click', () => {
    expect(component.checked()).toBeFalse();
    fixture.nativeElement.querySelector('.iz-toggle-wrapper').click();
    expect(component.checked()).toBeTrue();
  });

  it('emits onChange on toggle', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    fixture.nativeElement.querySelector('.iz-toggle-wrapper').click();
    expect(spy).toHaveBeenCalledWith(true);
  });

  it('does not toggle when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.iz-toggle-wrapper').click();
    expect(component.checked()).toBeFalse();
  });

  it('writeValue sets checked', () => {
    component.writeValue(true);
    expect(component.checked()).toBeTrue();
  });
});

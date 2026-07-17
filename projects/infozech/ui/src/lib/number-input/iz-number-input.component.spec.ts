import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzNumberInputComponent } from './iz-number-input.component';

describe('IzNumberInputComponent', () => {
  let fixture: ComponentFixture<IzNumberInputComponent>;
  let component: IzNumberInputComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzNumberInputComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzNumberInputComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('min', 0);
    fixture.componentRef.setInput('max', 100);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('increments value on + button click', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    component.writeValue(5);
    fixture.detectChanges();
    const btns: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('.iz-num__btn'));
    btns[1].click();
    expect(spy).toHaveBeenCalledWith(6);
  });

  it('decrements value on − button click', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    component.writeValue(5);
    fixture.detectChanges();
    const btns: HTMLButtonElement[] = Array.from(fixture.nativeElement.querySelectorAll('.iz-num__btn'));
    btns[0].click();
    expect(spy).toHaveBeenCalledWith(4);
  });

  it('clamps at max', () => {
    component.writeValue(100);
    fixture.detectChanges();
    const incBtn: HTMLButtonElement = fixture.nativeElement.querySelectorAll('.iz-num__btn')[1];
    expect(incBtn.disabled).toBeTrue();
  });
});

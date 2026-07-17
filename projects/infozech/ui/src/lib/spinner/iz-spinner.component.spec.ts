import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSpinnerComponent } from './iz-spinner.component';

describe('IzSpinnerComponent', () => {
  let fixture: ComponentFixture<IzSpinnerComponent>;
  let component: IzSpinnerComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSpinnerComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSpinnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('applies size class', () => {
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-spinner--lg')).toBeTruthy();
  });
  it('applies variant class', () => {
    fixture.componentRef.setInput('variant', 'white');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-spinner--white')).toBeTruthy();
  });
  it('has aria-label', () => {
    fixture.componentRef.setInput('label', 'Please wait');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[aria-label="Please wait"]')).toBeTruthy();
  });
});

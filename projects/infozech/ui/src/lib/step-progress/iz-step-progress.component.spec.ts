import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzStepProgressComponent } from './iz-step-progress.component';

describe('IzStepProgressComponent', () => {
  let fixture: ComponentFixture<IzStepProgressComponent>;
  let component: IzStepProgressComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzStepProgressComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzStepProgressComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('currentStep', 2);
    fixture.componentRef.setInput('totalSteps', 4);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders correct segment count', () => {
    expect(fixture.nativeElement.querySelectorAll('.iz-step-progress__segment').length).toBe(4);
  });
  it('marks active segment', () => {
    expect(fixture.nativeElement.querySelectorAll('.iz-step-progress__segment--active').length).toBe(1);
  });
  it('marks completed segments', () => {
    expect(fixture.nativeElement.querySelectorAll('.iz-step-progress__segment--complete').length).toBe(1);
  });
  it('sets aria-valuenow', () => {
    expect(fixture.nativeElement.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')).toBe('2');
  });
});

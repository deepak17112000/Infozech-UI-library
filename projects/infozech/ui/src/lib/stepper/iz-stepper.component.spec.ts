import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzStepperComponent, IzStep } from './iz-stepper.component';

describe('IzStepperComponent', () => {
  let component: IzStepperComponent;
  let fixture: ComponentFixture<IzStepperComponent>;

  const mockSteps: IzStep[] = [
    { label: 'Step One', status: 'completed' },
    { label: 'Step Two', status: 'active' },
    { label: 'Step Three', status: 'pending' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzStepperComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzStepperComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('steps', mockSteps);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of steps', () => {
    const stepEls = fixture.nativeElement.querySelectorAll('.iz-stepper__step');
    expect(stepEls.length).toBe(3);
  });

  it('should render step labels', () => {
    const labels = fixture.nativeElement.querySelectorAll('.iz-stepper__label');
    expect(labels[0].textContent.trim()).toBe('Step One');
    expect(labels[1].textContent.trim()).toBe('Step Two');
    expect(labels[2].textContent.trim()).toBe('Step Three');
  });

  it('should apply completed class to completed step', () => {
    const stepEls = fixture.nativeElement.querySelectorAll('.iz-stepper__step');
    expect(stepEls[0].classList.contains('iz-stepper__step--completed')).toBeTrue();
  });

  it('should apply active class to active step', () => {
    const stepEls = fixture.nativeElement.querySelectorAll('.iz-stepper__step');
    expect(stepEls[1].classList.contains('iz-stepper__step--active')).toBeTrue();
  });

  it('should apply pending class to pending step', () => {
    const stepEls = fixture.nativeElement.querySelectorAll('.iz-stepper__step');
    expect(stepEls[2].classList.contains('iz-stepper__step--pending')).toBeTrue();
  });

  it('should show checkmark icon for completed step', () => {
    const icons = fixture.nativeElement.querySelectorAll('.iz-stepper__icon');
    expect(icons[0].querySelector('svg')).toBeTruthy();
  });

  it('should show number for pending step', () => {
    const icons = fixture.nativeElement.querySelectorAll('.iz-stepper__icon');
    expect(icons[2].textContent.trim()).toContain('3');
  });

  it('should emit stepClick with correct index when step is clicked', () => {
    const spy = jasmine.createSpy('stepClick');
    component.stepClick.subscribe(spy);

    const stepInners = fixture.nativeElement.querySelectorAll('.iz-stepper__step-inner');
    stepInners[1].click();

    expect(spy).toHaveBeenCalledWith(1);
  });

  it('should show error icon for error step', () => {
    fixture.componentRef.setInput('steps', [
      { label: 'Error Step', status: 'error' },
    ]);
    fixture.detectChanges();
    const icons = fixture.nativeElement.querySelectorAll('.iz-stepper__icon');
    expect(icons[0].textContent.trim()).toContain('!');
  });

  it('should set aria-current="step" on active step', () => {
    const stepEls = fixture.nativeElement.querySelectorAll('.iz-stepper__step');
    expect(stepEls[1].getAttribute('aria-current')).toBe('step');
  });

  it('should not set aria-current on non-active steps', () => {
    const stepEls = fixture.nativeElement.querySelectorAll('.iz-stepper__step');
    expect(stepEls[0].getAttribute('aria-current')).toBeNull();
    expect(stepEls[2].getAttribute('aria-current')).toBeNull();
  });

  it('should render subtitles when provided', () => {
    fixture.componentRef.setInput('steps', [
      { label: 'Step One', subtitle: 'Subtitle text', status: 'pending' },
    ]);
    fixture.detectChanges();
    const subtitle = fixture.nativeElement.querySelector('.iz-stepper__subtitle');
    expect(subtitle).not.toBeNull();
    expect(subtitle.textContent.trim()).toBe('Subtitle text');
  });

  it('should not render connectors after the last step', () => {
    const connectors = fixture.nativeElement.querySelectorAll('.iz-stepper__connector');
    // 3 steps → 2 connectors
    expect(connectors.length).toBe(2);
  });
});

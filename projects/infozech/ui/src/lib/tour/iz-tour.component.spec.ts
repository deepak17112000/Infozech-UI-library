import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTourComponent, IzTourStep } from './iz-tour.component';

const MOCK_STEPS: IzTourStep[] = [
  { title: 'Welcome', content: 'This is the first step.' },
  { title: 'Features', content: 'Explore the key features here.' },
  { title: 'Done', content: 'You are ready to get started!' },
];

describe('IzTourComponent', () => {
  let component: IzTourComponent;
  let fixture: ComponentFixture<IzTourComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTourComponent],
    })
      .overrideComponent(IzTourComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

    fixture = TestBed.createComponent(IzTourComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('steps', MOCK_STEPS);
    fixture.componentRef.setInput('active', true);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render overlay when active is false', () => {
    fixture.componentRef.setInput('active', false);
    fixture.detectChanges();
    const overlay = fixture.nativeElement.querySelector('.iz-tour-overlay');
    expect(overlay).toBeNull();
  });

  it('should render overlay when active is true', () => {
    const overlay = fixture.nativeElement.querySelector('.iz-tour-overlay');
    expect(overlay).not.toBeNull();
  });

  it('should start on step 0 by default', () => {
    expect(component.currentStep).toBe(0);
  });

  it('should advance to the next step when next() is called', () => {
    component.next();
    expect(component.currentStep).toBe(1);
  });

  it('should go back to the previous step when prev() is called', () => {
    component.currentStep = 2;
    component.prev();
    expect(component.currentStep).toBe(1);
  });

  it('should not go below step 0 when prev() is called on first step', () => {
    component.currentStep = 0;
    component.prev();
    expect(component.currentStep).toBe(0);
  });

  it('should not advance past last step when next() is called on last step', () => {
    component.currentStep = 2;
    component.next();
    expect(component.currentStep).toBe(2);
  });

  it('should emit completed when finish() is called', () => {
    const spy = spyOn(component.completed, 'emit');
    component.finish();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should emit skipped when skip() is called', () => {
    const spy = spyOn(component.skipped, 'emit');
    component.skip();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should initialise currentStep from startStep input', () => {
    fixture.componentRef.setInput('startStep', 2);
    component.ngOnInit();
    expect(component.currentStep).toBe(2);
  });

  it('should return correct currentStepData', () => {
    component.currentStep = 1;
    expect(component.currentStepData?.title).toBe('Features');
  });

  it('should return null for currentStepData when steps is empty', () => {
    fixture.componentRef.setInput('steps', []);
    expect(component.currentStepData).toBeNull();
  });

  it('should show "Finish" button on last step', () => {
    component.currentStep = 2;
    fixture.detectChanges();
    const finishBtn = fixture.nativeElement.querySelector('.iz-btn--primary');
    expect(finishBtn.textContent.trim()).toBe('Finish');
  });

  it('should show "Next" button on non-last steps', () => {
    component.currentStep = 0;
    fixture.detectChanges();
    const nextBtn = fixture.nativeElement.querySelector('.iz-btn--primary');
    expect(nextBtn.textContent.trim()).toBe('Next');
  });
});

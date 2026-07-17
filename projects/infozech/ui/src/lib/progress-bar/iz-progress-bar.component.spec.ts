import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzProgressBarComponent } from './iz-progress-bar.component';

describe('IzProgressBarComponent', () => {
  let fixture: ComponentFixture<IzProgressBarComponent>;
  let component: IzProgressBarComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzProgressBarComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzProgressBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('sets fill width to value%', () => {
    fixture.componentRef.setInput('value', 60);
    fixture.detectChanges();
    const fill: HTMLElement = fixture.nativeElement.querySelector('.iz-progress__fill');
    expect(fill.style.width).toBe('60%');
  });

  it('sets aria-valuenow to value', () => {
    fixture.componentRef.setInput('value', 75);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')).toBe('75');
  });

  it('adds indeterminate class', () => {
    fixture.componentRef.setInput('indeterminate', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-progress__fill--indeterminate')).toBeTruthy();
  });

  it('clamps out-of-range values', () => {
    fixture.componentRef.setInput('value', 150);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-progress__fill').style.width).toBe('100%');
  });

  it('supports the neutral variant', () => {
    fixture.componentRef.setInput('variant', 'neutral');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-progress--neutral')).toBeTruthy();
  });

  it('renders the value inline to the right with custom valueText', () => {
    fixture.componentRef.setInput('layout', 'inline');
    fixture.componentRef.setInput('value', 66);
    fixture.componentRef.setInput('valueText', '2/3');
    fixture.detectChanges();
    const inline = fixture.nativeElement.querySelector('.iz-progress__value--inline');
    expect(inline).not.toBeNull();
    expect(inline.textContent.trim()).toBe('2/3');
  });
});

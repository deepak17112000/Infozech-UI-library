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
    component.value = 60;
    fixture.detectChanges();
    const fill: HTMLElement = fixture.nativeElement.querySelector('.iz-progress__fill');
    expect(fill.style.width).toBe('60%');
  });

  it('sets aria-valuenow to value', () => {
    component.value = 75;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')).toBe('75');
  });

  it('adds indeterminate class', () => {
    component.indeterminate = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-progress__fill--indeterminate')).toBeTruthy();
  });
});

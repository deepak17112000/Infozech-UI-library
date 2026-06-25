import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCalendarComponent, CalendarEvent } from './iz-calendar.component';

describe('IzCalendarComponent', () => {
  let component: IzCalendarComponent;
  let fixture: ComponentFixture<IzCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCalendarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default to month mode', () => {
    expect(component.mode).toBe('month');
  });

  it('should render 42 day cells in month view', () => {
    const cells = fixture.nativeElement.querySelectorAll('.iz-calendar__day');
    expect(cells.length).toBe(42);
  });

  it('should emit dateSelect when a day is clicked', () => {
    const spy = jasmine.createSpy('dateSelect');
    component.dateSelect.subscribe(spy);
    fixture.detectChanges();

    const firstCell: HTMLButtonElement = fixture.nativeElement.querySelector('.iz-calendar__day');
    firstCell.click();
    expect(spy).toHaveBeenCalled();
  });

  it('should not emit dateSelect for a disabled date', () => {
    const spy = jasmine.createSpy('dateSelect');
    component.dateSelect.subscribe(spy);
    const future = new Date();
    future.setDate(future.getDate() - 1);
    component.min = new Date();
    fixture.detectChanges();

    // A past date should be disabled
    const disabledCells = fixture.nativeElement.querySelectorAll('.iz-calendar__day--disabled');
    if (disabledCells.length > 0) {
      disabledCells[0].click();
      expect(spy).not.toHaveBeenCalled();
    }
  });

  it('should navigate to next month', () => {
    const initial = new Date(
      (component as unknown as { viewDate: Date }).viewDate.getTime()
    );
    component.navigateNext();
    const after = (component as unknown as { viewDate: Date }).viewDate;
    expect(after.getMonth()).toBe((initial.getMonth() + 1) % 12);
  });

  it('should navigate to previous month', () => {
    const initial = new Date(
      (component as unknown as { viewDate: Date }).viewDate.getTime()
    );
    component.navigatePrev();
    const after = (component as unknown as { viewDate: Date }).viewDate;
    const expected = initial.getMonth() === 0 ? 11 : initial.getMonth() - 1;
    expect(after.getMonth()).toBe(expected);
  });

  it('should switch to week mode', () => {
    component.setMode('week');
    fixture.detectChanges();
    expect(component.mode).toBe('week');
    const weekGrid = fixture.nativeElement.querySelector('.iz-calendar__week-grid');
    expect(weekGrid).toBeTruthy();
  });

  it('should switch to day mode', () => {
    component.setMode('day');
    fixture.detectChanges();
    expect(component.mode).toBe('day');
    const dayView = fixture.nativeElement.querySelector('.iz-calendar__day-view');
    expect(dayView).toBeTruthy();
  });

  it('should mark today cell with --today class', () => {
    const today = fixture.nativeElement.querySelector('.iz-calendar__day--today');
    expect(today).toBeTruthy();
  });

  it('should mark selected date cell with --selected class', () => {
    const d = new Date();
    component.value = d;
    component.ngOnChanges({
      value: { currentValue: d, previousValue: null, firstChange: true, isFirstChange: () => true },
    });
    fixture.detectChanges();
    const selected = fixture.nativeElement.querySelector('.iz-calendar__day--selected');
    expect(selected).toBeTruthy();
  });

  it('should show event dot when events are provided', () => {
    const today = new Date();
    const events: CalendarEvent[] = [{ date: today, label: 'Test event', color: '#f00' }];
    component.events = events;
    fixture.detectChanges();
    const dots = fixture.nativeElement.querySelectorAll('.iz-calendar__event-dot');
    expect(dots.length).toBeGreaterThan(0);
  });
});

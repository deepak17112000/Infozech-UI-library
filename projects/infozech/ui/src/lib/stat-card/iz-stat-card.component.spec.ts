import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzStatCardComponent } from './iz-stat-card.component';

describe('IzStatCardComponent', () => {
  let component: IzStatCardComponent;
  let fixture: ComponentFixture<IzStatCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzStatCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzStatCardComponent);
    component = fixture.componentInstance;
    component.label = 'Revenue';
    component.value = '$12,345';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the label', () => {
    const el = fixture.nativeElement.querySelector('.iz-stat-card__label');
    expect(el.textContent.trim()).toBe('Revenue');
  });

  it('should render the value', () => {
    const el = fixture.nativeElement.querySelector('.iz-stat-card__value');
    expect(el.textContent.trim()).toBe('$12,345');
  });

  it('should set aria-label on value element', () => {
    const el = fixture.nativeElement.querySelector('.iz-stat-card__value');
    expect(el.getAttribute('aria-label')).toBe('Revenue: $12,345');
  });

  it('should show trend row when change is non-zero', () => {
    component.change = 12.5;
    component.trend = 'up';
    fixture.detectChanges();
    const trendEl = fixture.nativeElement.querySelector('.iz-stat-card__trend');
    expect(trendEl).toBeTruthy();
  });

  it('should apply iz-stat-card__trend--up class when trend is up', () => {
    component.change = 12.5;
    component.trend = 'up';
    fixture.detectChanges();
    const trendEl = fixture.nativeElement.querySelector('.iz-stat-card__trend');
    expect(trendEl.classList.contains('iz-stat-card__trend--up')).toBeTrue();
  });

  it('should apply iz-stat-card__trend--down class when trend is down', () => {
    component.change = -3.2;
    component.trend = 'down';
    fixture.detectChanges();
    const trendEl = fixture.nativeElement.querySelector('.iz-stat-card__trend');
    expect(trendEl.classList.contains('iz-stat-card__trend--down')).toBeTrue();
  });

  it('should not show trend row when change is 0', () => {
    component.change = 0;
    fixture.detectChanges();
    const trendEl = fixture.nativeElement.querySelector('.iz-stat-card__trend');
    expect(trendEl).toBeNull();
  });

  it('should display + prefix for positive change', () => {
    component.change = 12.5;
    component.trend = 'up';
    fixture.detectChanges();
    const changeEl = fixture.nativeElement.querySelector('.iz-stat-card__change');
    expect(changeEl.textContent.trim()).toContain('+12.5');
  });

  it('should render icon when provided', () => {
    component.icon = '💰';
    fixture.detectChanges();
    const iconEl = fixture.nativeElement.querySelector('.iz-stat-card__icon');
    expect(iconEl).toBeTruthy();
  });

  it('should show changeLabel when provided', () => {
    component.change = 5;
    component.changeLabel = 'vs last month';
    fixture.detectChanges();
    const labelEl = fixture.nativeElement.querySelector('.iz-stat-card__change-label');
    expect(labelEl.textContent.trim()).toBe('vs last month');
  });
});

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
    fixture.componentRef.setInput('heading', 'Jobs');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the heading', () => {
    const el = fixture.nativeElement.querySelector('.iz-stat-card__heading');
    expect(el.textContent.trim()).toBe('Jobs');
  });

  it('should render the sub-heading when provided', () => {
    fixture.componentRef.setInput('subheading', 'This week');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-stat-card__subheading');
    expect(el.textContent.trim()).toBe('This week');
  });

  it('should render an icon badge', () => {
    const icon = fixture.nativeElement.querySelector('.iz-stat-card__icon iz-icon svg');
    expect(icon).toBeTruthy();
  });

  it('should render label/value rows', () => {
    fixture.componentRef.setInput('rows', [
      { label: 'Open', value: 12 },
      { label: 'Completed', value: 125 },
    ]);
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('.iz-stat-card__row');
    expect(rows.length).toBe(2);
    expect(rows[0].querySelector('.iz-stat-card__row-label').textContent.trim()).toBe('Open');
    expect(rows[0].querySelector('.iz-stat-card__row-value').textContent.trim()).toBe('12');
  });

  it('applies the tint class to the icon badge', () => {
    fixture.componentRef.setInput('tint', 'primary');
    fixture.detectChanges();
    const icon = fixture.nativeElement.querySelector('.iz-stat-card__icon');
    expect(icon.classList.contains('iz-stat-card__icon--primary')).toBeTrue();
  });

  it('applies the overview type modifier', () => {
    fixture.componentRef.setInput('type', 'overview');
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('.iz-stat-card');
    expect(card.classList.contains('iz-stat-card--overview')).toBeTrue();
  });

  it('toggles the bordered modifier', () => {
    const card = fixture.nativeElement.querySelector('.iz-stat-card');
    expect(card.classList.contains('iz-stat-card--bordered')).toBeTrue();
    fixture.componentRef.setInput('bordered', false);
    fixture.detectChanges();
    expect(card.classList.contains('iz-stat-card--bordered')).toBeFalse();
  });
});

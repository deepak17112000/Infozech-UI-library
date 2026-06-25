import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCardComponent } from './iz-card.component';

describe('IzCardComponent', () => {
  let component: IzCardComponent;
  let fixture: ComponentFixture<IzCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply default variant class', () => {
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--default')).toBeTrue();
  });

  it('should apply outlined variant class', () => {
    component.variant = 'outlined';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--outlined')).toBeTrue();
  });

  it('should apply elevated variant class', () => {
    component.variant = 'elevated';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--elevated')).toBeTrue();
  });

  it('should apply padding class', () => {
    component.padding = 'lg';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--pad-lg')).toBeTrue();
  });

  it('should render title when provided', () => {
    component.title = 'Test Card';
    fixture.detectChanges();
    const titleEl = fixture.nativeElement.querySelector('.iz-card__title');
    expect(titleEl).toBeTruthy();
    expect(titleEl.textContent.trim()).toBe('Test Card');
  });

  it('should render subtitle when provided with title', () => {
    component.title = 'Test Card';
    component.subtitle = 'A subtitle';
    fixture.detectChanges();
    const subtitleEl = fixture.nativeElement.querySelector('.iz-card__subtitle');
    expect(subtitleEl).toBeTruthy();
    expect(subtitleEl.textContent.trim()).toBe('A subtitle');
  });

  it('should have role=button when clickable', () => {
    component.clickable = true;
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.getAttribute('role')).toBe('button');
    expect(el.getAttribute('tabindex')).toBe('0');
  });

  it('should not have role=button when not clickable', () => {
    component.clickable = false;
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.getAttribute('role')).toBeNull();
    expect(el.getAttribute('tabindex')).toBeNull();
  });

  it('should apply clickable class when clickable is true', () => {
    component.clickable = true;
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--clickable')).toBeTrue();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzBadgeComponent } from './iz-badge.component';

describe('IzBadgeComponent', () => {
  let component: IzBadgeComponent;
  let fixture: ComponentFixture<IzBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply default variant class', () => {
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--default')).toBeTrue();
  });

  it('should apply primary variant class', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--primary')).toBeTrue();
  });

  it('should apply success variant class', () => {
    component.variant = 'success';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--success')).toBeTrue();
  });

  it('should apply size class', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--sm')).toBeTrue();
  });

  it('should show count when count is set', () => {
    component.count = 5;
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl).toBeTruthy();
    expect(countEl.textContent.trim()).toBe('5');
  });

  it('should show maxCount+ when count exceeds maxCount', () => {
    component.count = 999;
    component.maxCount = 99;
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl.textContent.trim()).toBe('99+');
  });

  it('should not show count when dot is true', () => {
    component.count = 5;
    component.dot = true;
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl).toBeNull();
  });

  it('should apply dot class when dot is true', () => {
    component.dot = true;
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--dot')).toBeTrue();
  });

  it('should not show count element when count is null', () => {
    component.count = null;
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl).toBeNull();
  });
});

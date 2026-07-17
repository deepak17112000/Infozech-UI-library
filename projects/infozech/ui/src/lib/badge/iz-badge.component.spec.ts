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
    fixture.componentRef.setInput('variant', 'primary');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--primary')).toBeTrue();
  });

  it('should apply success variant class', () => {
    fixture.componentRef.setInput('variant', 'success');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--success')).toBeTrue();
  });

  it('should apply size class', () => {
    fixture.componentRef.setInput('size', 'sm');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--sm')).toBeTrue();
  });

  it('should show count when count is set', () => {
    fixture.componentRef.setInput('count', 5);
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl).toBeTruthy();
    expect(countEl.textContent.trim()).toBe('5');
  });

  it('should show maxCount+ when count exceeds maxCount', () => {
    fixture.componentRef.setInput('count', 999);
    fixture.componentRef.setInput('maxCount', 99);
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl.textContent.trim()).toBe('99+');
  });

  it('should not show count when dot is true', () => {
    fixture.componentRef.setInput('count', 5);
    fixture.componentRef.setInput('dot', true);
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl).toBeNull();
  });

  it('should render a dot indicator when dot is true', () => {
    fixture.componentRef.setInput('dot', true);
    fixture.detectChanges();
    const dotEl = fixture.nativeElement.querySelector('.iz-badge__dot');
    expect(dotEl).toBeTruthy();
  });

  it('should apply the appearance class', () => {
    fixture.componentRef.setInput('appearance', 'solid');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-badge');
    expect(el.classList.contains('iz-badge--solid')).toBeTrue();
  });

  it('should not show count element when count is null', () => {
    fixture.componentRef.setInput('count', null);
    fixture.detectChanges();
    const countEl = fixture.nativeElement.querySelector('.iz-badge__count');
    expect(countEl).toBeNull();
  });
});

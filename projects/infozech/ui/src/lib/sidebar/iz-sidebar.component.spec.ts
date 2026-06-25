import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSidebarComponent } from './iz-sidebar.component';

describe('IzSidebarComponent', () => {
  let component: IzSidebarComponent;
  let fixture: ComponentFixture<IzSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzSidebarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not have collapsed class by default', () => {
    const asideEl = fixture.nativeElement.querySelector('.iz-sidebar');
    expect(asideEl.classList.contains('iz-sidebar--collapsed')).toBeFalse();
  });

  it('should apply collapsed class when collapsed is true', () => {
    component.collapsed = true;
    fixture.detectChanges();
    const asideEl = fixture.nativeElement.querySelector('.iz-sidebar');
    expect(asideEl.classList.contains('iz-sidebar--collapsed')).toBeTrue();
  });

  it('should set aria-expanded to true when not collapsed', () => {
    component.collapsed = false;
    fixture.detectChanges();
    const asideEl = fixture.nativeElement.querySelector('.iz-sidebar');
    expect(asideEl.getAttribute('aria-expanded')).toBe('true');
  });

  it('should set aria-expanded to false when collapsed', () => {
    component.collapsed = true;
    fixture.detectChanges();
    const asideEl = fixture.nativeElement.querySelector('.iz-sidebar');
    expect(asideEl.getAttribute('aria-expanded')).toBe('false');
  });

  it('should emit collapsedChange when toggle is clicked', () => {
    const spy = jasmine.createSpy('collapsedChange');
    component.collapsedChange.subscribe(spy);

    const toggleBtn = fixture.nativeElement.querySelector('.iz-sidebar__toggle');
    toggleBtn.click();

    expect(spy).toHaveBeenCalledWith(true);
  });

  it('should toggle collapsed state on toggle click', () => {
    expect(component.collapsed).toBeFalse();

    const toggleBtn = fixture.nativeElement.querySelector('.iz-sidebar__toggle');
    toggleBtn.click();

    expect(component.collapsed).toBeTrue();

    toggleBtn.click();
    expect(component.collapsed).toBeFalse();
  });

  it('should use collapsedWidth when collapsed', () => {
    component.collapsedWidth = '48px';
    component.collapsed = true;
    fixture.detectChanges();
    const asideEl = fixture.nativeElement.querySelector('.iz-sidebar');
    expect(asideEl.style.width).toBe('48px');
  });

  it('should use width when expanded', () => {
    component.width = '300px';
    component.collapsed = false;
    fixture.detectChanges();
    const asideEl = fixture.nativeElement.querySelector('.iz-sidebar');
    expect(asideEl.style.width).toBe('300px');
  });

  it('should show correct aria-label on toggle button when expanded', () => {
    component.collapsed = false;
    fixture.detectChanges();
    const toggleBtn = fixture.nativeElement.querySelector('.iz-sidebar__toggle');
    expect(toggleBtn.getAttribute('aria-label')).toBe('Collapse sidebar');
  });

  it('should show correct aria-label on toggle button when collapsed', () => {
    component.collapsed = true;
    fixture.detectChanges();
    const toggleBtn = fixture.nativeElement.querySelector('.iz-sidebar__toggle');
    expect(toggleBtn.getAttribute('aria-label')).toBe('Expand sidebar');
  });
});

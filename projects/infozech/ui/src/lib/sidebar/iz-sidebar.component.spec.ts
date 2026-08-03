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

  it('renders the sidebar rail', () => {
    expect(fixture.nativeElement.querySelector('.iz-sidebar')).toBeTruthy();
  });

  it('renders nav items and marks the active one', () => {
    fixture.componentRef.setInput('items', [
      { id: 'dash', label: 'Dashboard', icon: 'grid' },
      { id: 'jobs', label: 'Jobs', icon: 'filter' },
    ]);
    fixture.componentRef.setInput('activeId', 'jobs');
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.iz-sidebar__item');
    expect(items.length).toBe(2);
    expect(items[1].classList.contains('iz-sidebar__item--active')).toBeTrue();
  });

  it('renders each item as icon + label', () => {
    fixture.componentRef.setInput('items', [{ id: 'dash', label: 'Dashboard', icon: 'grid' }]);
    fixture.detectChanges();
    const item = fixture.nativeElement.querySelector('.iz-sidebar__item');
    expect(item.querySelector('.iz-sidebar__item-icon svg')).toBeTruthy();
    expect(item.querySelector('.iz-sidebar__item-label').textContent.trim()).toBe('Dashboard');
  });

  it('shows a badge when provided', () => {
    fixture.componentRef.setInput('items', [{ id: 'jobs', label: 'Jobs', icon: 'filter', badge: 12 }]);
    fixture.detectChanges();
    const badge = fixture.nativeElement.querySelector('.iz-sidebar__item-badge');
    expect(badge.textContent.trim()).toBe('12');
  });

  it('emits itemSelect and updates activeId on item click', () => {
    fixture.componentRef.setInput('items', [{ id: 'dash', label: 'Dashboard', icon: 'grid' }]);
    fixture.detectChanges();
    const spy = jasmine.createSpy('itemSelect');
    component.itemSelect.subscribe(spy);
    (fixture.nativeElement.querySelector('.iz-sidebar__item') as HTMLButtonElement).click();
    expect(spy).toHaveBeenCalled();
    expect(component.activeId()).toBe('dash');
  });

  it('applies the collapsed class and narrows the rail when collapsed', () => {
    fixture.componentRef.setInput('items', [{ id: 'dash', label: 'Dashboard', icon: 'grid' }]);
    fixture.componentRef.setInput('collapsed', true);
    fixture.detectChanges();
    const rail = fixture.nativeElement.querySelector('.iz-sidebar') as HTMLElement;
    expect(rail.classList.contains('iz-sidebar--collapsed')).toBeTrue();
    expect(rail.style.width).toBe('56px');
  });
});

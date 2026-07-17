import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTabsComponent, IzTab } from './iz-tabs.component';

describe('IzTabsComponent', () => {
  let fixture: ComponentFixture<IzTabsComponent>;
  let component: IzTabsComponent;

  const sampleTabs: IzTab[] = [
    { label: 'Overview', value: 'overview' },
    { label: 'Details', value: 'details' },
    { label: 'History', value: 'history', disabled: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTabsComponent],
    }).compileComponents();

    fixture   = TestBed.createComponent(IzTabsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('tabs', sampleTabs);
    fixture.componentRef.setInput('value', 'overview');
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders a tablist with role="tablist"', () => {
    const tablist = fixture.nativeElement.querySelector('[role="tablist"]');
    expect(tablist).toBeTruthy();
  });

  it('marks the active tab with aria-selected="true"', () => {
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[1].getAttribute('aria-selected')).toBe('false');
  });

  it('emits valueChange when a non-disabled tab is clicked', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    tabs[1].click();
    expect(spy).toHaveBeenCalledWith('details');
  });

  it('does not emit valueChange for a disabled tab', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    tabs[2].click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('applies iz-tabs__tab--active class to selected tab', () => {
    fixture.componentRef.setInput('value', 'details');
    fixture.detectChanges();
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs__tab');
    expect(tabs[1].classList).toContain('iz-tabs__tab--active');
  });

  it('renders badge when provided', () => {
    fixture.componentRef.setInput('tabs', [{ label: 'Alerts', value: 'alerts', badge: '5' }]);
    fixture.componentRef.setInput('value', 'alerts');
    fixture.detectChanges();
    const badge = fixture.nativeElement.querySelector('.iz-tabs__badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('5');
  });

  it('does not emit when clicking the already active tab', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    tabs[0].click();
    expect(spy).not.toHaveBeenCalled();
  });
});

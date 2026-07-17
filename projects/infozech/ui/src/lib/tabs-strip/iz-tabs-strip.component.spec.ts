import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTabsStripComponent, TabItem } from './iz-tabs-strip.component';

const SAMPLE_TABS: TabItem[] = [
  { label: 'Overview', value: 'overview' },
  { label: 'Analytics', value: 'analytics', badge: '5' },
  { label: 'Settings', value: 'settings', disabled: true },
  { label: 'Reports', value: 'reports', icon: 'grid' },
];

describe('IzTabsStripComponent', () => {
  let component: IzTabsStripComponent;
  let fixture: ComponentFixture<IzTabsStripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTabsStripComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTabsStripComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('tabs', SAMPLE_TABS);
    fixture.componentRef.setInput('value', 'overview');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of tabs', () => {
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs-strip__tab');
    expect(tabs.length).toBe(SAMPLE_TABS.length);
  });

  it('should mark the active tab with aria-selected="true"', () => {
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]') as NodeListOf<HTMLElement>;
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[1].getAttribute('aria-selected')).toBe('false');
  });

  it('should apply active class to the selected tab', () => {
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs-strip__tab');
    expect(tabs[0].classList).toContain('iz-tabs-strip__tab--active');
    expect(tabs[1].classList).not.toContain('iz-tabs-strip__tab--active');
  });

  it('should emit valueChange when a non-disabled tab is clicked', () => {
    const spy = jasmine.createSpy('valueChange');
    component.valueChange.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs-strip__tab') as NodeListOf<HTMLButtonElement>;
    tabs[1].click();
    expect(spy).toHaveBeenCalledWith('analytics');
  });

  it('should NOT emit valueChange when a disabled tab is clicked', () => {
    const spy = jasmine.createSpy('valueChange');
    component.valueChange.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs-strip__tab') as NodeListOf<HTMLButtonElement>;
    tabs[2].click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('should NOT emit valueChange when clicking the already-active tab', () => {
    const spy = jasmine.createSpy('valueChange');
    component.valueChange.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs-strip__tab') as NodeListOf<HTMLButtonElement>;
    tabs[0].click(); // already active
    expect(spy).not.toHaveBeenCalled();
  });

  it('should render badge text when tab has a badge', () => {
    const badge = fixture.nativeElement.querySelector('.iz-tabs-strip__badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('5');
  });

  it('should render icon span when tab has an icon', () => {
    const icon = fixture.nativeElement.querySelector('.iz-tabs-strip__icon');
    expect(icon).toBeTruthy();
    expect(icon.querySelector('svg')).toBeTruthy();
  });

  it('should mark the disabled tab with aria-disabled', () => {
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]') as NodeListOf<HTMLElement>;
    expect(tabs[2].getAttribute('aria-disabled')).toBe('true');
  });

  it('should apply full-width class when fullWidth is true', () => {
    fixture.componentRef.setInput('fullWidth', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-tabs-strip').classList).toContain('iz-tabs-strip--full-width');
  });

  it('should have role="tablist" on the container', () => {
    const container = fixture.nativeElement.querySelector('.iz-tabs-strip');
    expect(container.getAttribute('role')).toBe('tablist');
  });

  it('defaults to horizontal (underline) orientation', () => {
    const container = fixture.nativeElement.querySelector('.iz-tabs-strip');
    expect(container.classList).toContain('iz-tabs-strip--horizontal');
    expect(container.getAttribute('aria-orientation')).toBe('horizontal');
  });

  it('applies the vertical orientation when set', () => {
    fixture.componentRef.setInput('orientation', 'vertical');
    fixture.detectChanges();
    const container = fixture.nativeElement.querySelector('.iz-tabs-strip');
    expect(container.classList).toContain('iz-tabs-strip--vertical');
    expect(container.getAttribute('aria-orientation')).toBe('vertical');
  });
});

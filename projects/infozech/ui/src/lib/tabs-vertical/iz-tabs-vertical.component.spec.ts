import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTabsVerticalComponent, IzVerticalTab } from './iz-tabs-vertical.component';

describe('IzTabsVerticalComponent', () => {
  let fixture: ComponentFixture<IzTabsVerticalComponent>;
  let component: IzTabsVerticalComponent;

  const sampleTabs: IzVerticalTab[] = [
    { label: 'Profile', value: 'profile' },
    { label: 'Security', value: 'security' },
    { label: 'Billing', value: 'billing', disabled: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTabsVerticalComponent],
    }).compileComponents();

    fixture   = TestBed.createComponent(IzTabsVerticalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('tabs', sampleTabs);
    fixture.componentRef.setInput('value', 'profile');
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('has aria-orientation="vertical" on tablist', () => {
    const tablist = fixture.nativeElement.querySelector('[role="tablist"]');
    expect(tablist.getAttribute('aria-orientation')).toBe('vertical');
  });

  it('marks active tab with aria-selected="true"', () => {
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[1].getAttribute('aria-selected')).toBe('false');
  });

  it('emits valueChange when a non-disabled tab is clicked', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    tabs[1].click();
    expect(spy).toHaveBeenCalledWith('security');
  });

  it('does not emit valueChange for a disabled tab', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    tabs[2].click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('applies iz-tabs-v__tab--active class to selected tab', () => {
    fixture.componentRef.setInput('value', 'security');
    fixture.detectChanges();
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs-v__tab');
    expect(tabs[1].classList).toContain('iz-tabs-v__tab--active');
  });

  it('renders badge when provided', () => {
    fixture.componentRef.setInput('tabs', [{ label: 'Notifications', value: 'notif', badge: '7' }]);
    fixture.componentRef.setInput('value', 'notif');
    fixture.detectChanges();
    const badge = fixture.nativeElement.querySelector('.iz-tabs-v__badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('7');
  });

  it('does not emit when clicking already active tab', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');
    tabs[0].click();
    expect(spy).not.toHaveBeenCalled();
  });
});

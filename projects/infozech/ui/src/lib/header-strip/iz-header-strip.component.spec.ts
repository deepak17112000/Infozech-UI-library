import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzHeaderStripComponent } from './iz-header-strip.component';

describe('IzHeaderStripComponent', () => {
  let component: IzHeaderStripComponent;
  let fixture: ComponentFixture<IzHeaderStripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzHeaderStripComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzHeaderStripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the title', () => {
    fixture.componentRef.setInput('title', 'Test Title');
    fixture.detectChanges();
    const titleEl = fixture.nativeElement.querySelector('.iz-header-strip__title');
    expect(titleEl.textContent.trim()).toBe('Test Title');
  });

  it('should not render subtitle when subtitle is empty', () => {
    fixture.componentRef.setInput('subtitle', '');
    fixture.detectChanges();
    const subtitleEl = fixture.nativeElement.querySelector('.iz-header-strip__subtitle');
    expect(subtitleEl).toBeNull();
  });

  it('should render subtitle when provided', () => {
    fixture.componentRef.setInput('subtitle', 'Test Subtitle');
    fixture.detectChanges();
    const subtitleEl = fixture.nativeElement.querySelector('.iz-header-strip__subtitle');
    expect(subtitleEl).not.toBeNull();
    expect(subtitleEl.textContent.trim()).toBe('Test Subtitle');
  });

  it('should not apply sticky class by default', () => {
    const hostEl = fixture.nativeElement.querySelector('.iz-header-strip');
    expect(hostEl.classList.contains('iz-header-strip--sticky')).toBeFalse();
  });

  it('should apply sticky class when sticky is true', () => {
    fixture.componentRef.setInput('sticky', true);
    fixture.detectChanges();
    const hostEl = fixture.nativeElement.querySelector('.iz-header-strip');
    expect(hostEl.classList.contains('iz-header-strip--sticky')).toBeTrue();
  });

  it('should have role="banner" on the strip element', () => {
    const hostEl = fixture.nativeElement.querySelector('.iz-header-strip');
    expect(hostEl.getAttribute('role')).toBe('banner');
  });

  it('renders a leading brand icon tile when icon is set', () => {
    expect(fixture.nativeElement.querySelector('.iz-header-strip__icon')).toBeNull();
    fixture.componentRef.setInput('icon', 'plus');
    fixture.detectChanges();
    const tile = fixture.nativeElement.querySelector('.iz-header-strip__icon');
    expect(tile).not.toBeNull();
    expect(tile.querySelector('svg')).toBeTruthy();
  });

  it('renders key→value meta chips, with badges when specified', () => {
    fixture.componentRef.setInput('meta', [
      { label: 'Ticket ID', value: 'TT123' },
      { label: 'Severity', value: 'Critical', badge: 'error' },
    ]);
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.iz-header-strip__meta-item');
    expect(items.length).toBe(2);
    expect(items[0].querySelector('.iz-header-strip__meta-value').textContent.trim()).toBe('TT123');
    expect(items[1].querySelector('iz-badge')).not.toBeNull();
  });

  it('renders a tabs row and reflects the active tab', () => {
    fixture.componentRef.setInput('tabs', [
      { label: 'Overview', value: 'overview' },
      { label: 'Site Info', value: 'site' },
    ]);
    fixture.componentRef.setInput('activeTab', 'overview');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-header-strip__tabs iz-tabs')).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.iz-tabs__tab').length).toBe(2);
  });

  it('emits activeTabChange when a tab is selected', () => {
    fixture.componentRef.setInput('tabs', [
      { label: 'Overview', value: 'overview' },
      { label: 'Site Info', value: 'site' },
    ]);
    fixture.detectChanges();
    const spy = jasmine.createSpy('activeTabChange');
    component.activeTab.subscribe(spy);
    const tabs = fixture.nativeElement.querySelectorAll('.iz-tabs__tab');
    tabs[1].click();
    expect(spy).toHaveBeenCalledWith('site');
  });
});

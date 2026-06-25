import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { IzTopNavComponent, TopNavBrand, TopNavItem, TopNavUser } from './iz-top-nav.component';

describe('IzTopNavComponent', () => {
  let component: IzTopNavComponent;
  let fixture: ComponentFixture<IzTopNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTopNavComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTopNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render brand name when brand is provided', () => {
    const brand: TopNavBrand = { logo: '/logo.svg', name: 'Infozech' };
    component.brand = brand;
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.iz-top-nav__brand-name')?.textContent?.trim()).toBe('Infozech');
  });

  it('should render brand logo img when brand.logo is set', () => {
    const brand: TopNavBrand = { logo: '/logo.svg', name: 'Infozech' };
    component.brand = brand;
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('.iz-top-nav__logo') as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.src).toContain('/logo.svg');
  });

  it('should not render brand section when brand is null', () => {
    component.brand = null;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-top-nav__brand')).toBeNull();
  });

  it('should render all nav items', () => {
    const items: TopNavItem[] = [
      { label: 'Dashboard', route: '/dashboard' },
      { label: 'Reports', route: '/reports' },
      { label: 'Settings', route: '/settings' },
    ];
    component.items = items;
    fixture.detectChanges();
    const links = fixture.nativeElement.querySelectorAll('.iz-top-nav__link');
    expect(links.length).toBe(3);
    expect(links[0].textContent.trim()).toContain('Dashboard');
  });

  it('should render badge on nav item when badge is provided', () => {
    component.items = [{ label: 'Alerts', route: '/alerts', badge: '5' }];
    fixture.detectChanges();
    const badge = fixture.nativeElement.querySelector('.iz-top-nav__badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('5');
  });

  it('should show user initials when user has no avatar', () => {
    const user: TopNavUser = { name: 'John Doe', email: 'john@example.com' };
    component.user = user;
    fixture.detectChanges();
    const initialsEl = fixture.nativeElement.querySelector('.iz-top-nav__avatar--initials');
    expect(initialsEl).toBeTruthy();
    expect(initialsEl.textContent.trim()).toBe('JD');
  });

  it('should show avatar img when user.avatar is set', () => {
    const user: TopNavUser = { name: 'Jane Smith', email: 'jane@example.com', avatar: '/avatar.png' };
    component.user = user;
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('.iz-top-nav__avatar') as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.src).toContain('/avatar.png');
  });

  it('should toggle userMenuOpen when user button is clicked', () => {
    const user: TopNavUser = { name: 'Jane Smith', email: 'jane@example.com' };
    component.user = user;
    fixture.detectChanges();
    expect(component.userMenuOpen).toBeFalse();
    const btn = fixture.nativeElement.querySelector('.iz-top-nav__user-btn') as HTMLButtonElement;
    btn.click();
    expect(component.userMenuOpen).toBeTrue();
    btn.click();
    expect(component.userMenuOpen).toBeFalse();
  });

  it('should show user menu panel when userMenuOpen is true', () => {
    const user: TopNavUser = { name: 'Jane Smith', email: 'jane@example.com' };
    component.user = user;
    component.userMenuOpen = true;
    fixture.detectChanges();
    const menu = fixture.nativeElement.querySelector('.iz-top-nav__user-menu');
    expect(menu).toBeTruthy();
  });

  it('getInitials should handle single-word names', () => {
    expect(component.getInitials('Alice')).toBe('A');
  });

  it('getInitials should return at most 2 characters', () => {
    expect(component.getInitials('First Middle Last')).toBe('FM');
  });
});

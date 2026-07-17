import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTopNavComponent, TopNavUser } from './iz-top-nav.component';

describe('IzTopNavComponent', () => {
  let component: IzTopNavComponent;
  let fixture: ComponentFixture<IzTopNavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzTopNavComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzTopNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders the title', () => {
    fixture.componentRef.setInput('title', 'Dashboard');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-top-nav__title').textContent.trim()).toBe('Dashboard');
  });

  it('shows the back button and emits back', () => {
    fixture.componentRef.setInput('showBack', true);
    fixture.detectChanges();
    const spy = jasmine.createSpy('back');
    component.back.subscribe(spy);
    const btn = fixture.nativeElement.querySelector('.iz-top-nav__icon-btn') as HTMLButtonElement;
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('shows notifications bell with a dot when count > 0 and emits click', () => {
    fixture.componentRef.setInput('showNotifications', true);
    fixture.componentRef.setInput('notificationCount', 3);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-top-nav__dot')).toBeTruthy();
    const spy = jasmine.createSpy('notif');
    component.notificationsClick.subscribe(spy);
    (fixture.nativeElement.querySelector('[aria-label="Notifications"]') as HTMLButtonElement).click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('shows user initials when no avatar', () => {
    const user: TopNavUser = { name: 'John Doe', email: 'john@example.com' };
    fixture.componentRef.setInput('user', user);
    fixture.detectChanges();
    const initialsEl = fixture.nativeElement.querySelector('.iz-top-nav__avatar--initials');
    expect(initialsEl.textContent.trim()).toBe('JD');
  });

  it('shows avatar img when user.avatar is set', () => {
    const user: TopNavUser = { name: 'Jane Smith', email: 'jane@example.com', avatar: '/avatar.png' };
    fixture.componentRef.setInput('user', user);
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('img.iz-top-nav__avatar') as HTMLImageElement;
    expect(img.src).toContain('/avatar.png');
  });

  it('toggles and shows the user menu', () => {
    fixture.componentRef.setInput('user', { name: 'Jane Smith', email: 'jane@example.com' });
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.iz-top-nav__user-btn') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-top-nav__user-menu')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.iz-top-nav__user-email').textContent.trim()).toBe('jane@example.com');
  });

  it('getInitials returns at most 2 characters', () => {
    expect((component as any).getInitials('First Middle Last')).toBe('FM');
  });
});

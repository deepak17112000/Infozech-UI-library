import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzNotificationCenterComponent, IzNotification } from './iz-notification-center.component';

const MOCK_NOTIFICATIONS: IzNotification[] = [
  { id: '1', title: 'New message', message: 'You have a new message.', time: '2 min ago', read: false, variant: 'info' },
  { id: '2', title: 'Build complete', message: 'Your build finished.', time: '1 hr ago', read: true, variant: 'success' },
  { id: '3', title: 'Warning', message: 'Disk space low.', time: '3 hr ago', read: false, variant: 'warning' },
];

describe('IzNotificationCenterComponent', () => {
  let component: IzNotificationCenterComponent;
  let fixture: ComponentFixture<IzNotificationCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzNotificationCenterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzNotificationCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the panel when open is false', () => {
    component.open = false;
    fixture.detectChanges();
    const panel = fixture.nativeElement.querySelector('.iz-notif-panel');
    expect(panel).toBeNull();
  });

  it('should render the panel when open is true', () => {
    component.open = true;
    fixture.detectChanges();
    const panel = fixture.nativeElement.querySelector('.iz-notif-panel');
    expect(panel).not.toBeNull();
  });

  it('should emit notificationRead with the correct id on click', () => {
    component.open = true;
    component.notifications = MOCK_NOTIFICATIONS;
    fixture.detectChanges();
    const spy = jest.spyOn(component.notificationRead, 'emit');
    const items = fixture.nativeElement.querySelectorAll('.iz-notif');
    items[0].click();
    expect(spy).toHaveBeenCalledWith('1');
  });

  it('should emit allRead when mark all is clicked', () => {
    component.open = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component.allRead, 'emit');
    const btn = fixture.nativeElement.querySelector('.iz-notif-panel__mark-all');
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should emit closed when close button is clicked', () => {
    component.open = true;
    fixture.detectChanges();
    const spy = jest.spyOn(component.closed, 'emit');
    const btn = fixture.nativeElement.querySelector('.iz-notif-panel__close');
    btn.click();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('should show empty state when notifications array is empty', () => {
    component.open = true;
    component.notifications = [];
    fixture.detectChanges();
    const empty = fixture.nativeElement.querySelector('.iz-notif-panel__empty');
    expect(empty).not.toBeNull();
  });

  it('should render all notification items', () => {
    component.open = true;
    component.notifications = MOCK_NOTIFICATIONS;
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.iz-notif');
    expect(items.length).toBe(3);
  });

  it('should apply unread class to unread notifications', () => {
    component.open = true;
    component.notifications = MOCK_NOTIFICATIONS;
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.iz-notif');
    expect(items[0].classList.contains('iz-notif--unread')).toBe(true);
    expect(items[1].classList.contains('iz-notif--unread')).toBe(false);
  });
});

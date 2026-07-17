import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzAvatarGroupComponent, AvatarItem } from './iz-avatar-group.component';

describe('IzAvatarGroupComponent', () => {
  let component: IzAvatarGroupComponent;
  let fixture: ComponentFixture<IzAvatarGroupComponent>;

  const mockAvatars: AvatarItem[] = [
    { name: 'Alice Johnson' },
    { name: 'Bob Smith' },
    { name: 'Carol White' },
    { name: 'Dave Brown' },
    { name: 'Eve Davis' },
    { name: 'Frank Miller' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzAvatarGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzAvatarGroupComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should show only max avatars and display overflow count', () => {
    fixture.componentRef.setInput('avatars', mockAvatars);
    fixture.componentRef.setInput('max', 4);
    fixture.detectChanges();

    expect(component.visibleAvatars.length).toBe(4);
    expect(component.overflowCount).toBe(2);

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.iz-avatar--overflow')).toBeTruthy();
    expect(el.querySelector('.iz-avatar__overflow-label')?.textContent?.trim()).toBe('+2');
  });

  it('should display initials when no src is provided', () => {
    fixture.componentRef.setInput('avatars', [{ name: 'Alice Johnson' }]);
    fixture.componentRef.setInput('max', 5);
    fixture.detectChanges();

    const initials = fixture.nativeElement.querySelector('.iz-avatar__initials');
    expect(initials).toBeTruthy();
    expect(initials.textContent.trim()).toBe('AJ');
  });

  it('should display image when src is provided', () => {
    fixture.componentRef.setInput('avatars', [{ name: 'Alice', src: 'https://example.com/alice.jpg' }]);
    fixture.componentRef.setInput('max', 5);
    fixture.detectChanges();

    const img = fixture.nativeElement.querySelector('.iz-avatar__img');
    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toBe('https://example.com/alice.jpg');
  });

  it('should not show overflow when avatars count is within max', () => {
    fixture.componentRef.setInput('avatars', mockAvatars.slice(0, 3));
    fixture.componentRef.setInput('max', 5);
    fixture.detectChanges();

    expect(component.overflowCount).toBe(0);
    expect(fixture.nativeElement.querySelector('.iz-avatar--overflow')).toBeFalsy();
  });

  it('should apply the correct size class', () => {
    fixture.componentRef.setInput('avatars', [{ name: 'Test User' }]);
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();

    const avatar = fixture.nativeElement.querySelector('.iz-avatar--lg');
    expect(avatar).toBeTruthy();
  });

  it('should generate consistent initials from name', () => {
    expect(component.getInitials('Alice Johnson')).toBe('AJ');
    expect(component.getInitials('Bob')).toBe('B');
    expect(component.getInitials('Carol Ann White')).toBe('CA');
  });
});

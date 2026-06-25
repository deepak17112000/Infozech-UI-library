import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCommandPaletteComponent, IzCommand } from './iz-command-palette.component';

const MOCK_COMMANDS: IzCommand[] = [
  { label: 'Go to Dashboard', category: 'Navigation', icon: 'dashboard', action: jasmine.createSpy('dashboardAction') },
  { label: 'Create User', category: 'Actions', shortcut: 'Ctrl+U', action: jasmine.createSpy('createUserAction') },
  { label: 'Open Settings', category: 'Navigation', icon: 'settings', action: jasmine.createSpy('settingsAction') },
  { label: 'Dark Mode', category: 'Preferences', action: jasmine.createSpy('darkModeAction') },
];

describe('IzCommandPaletteComponent', () => {
  let component: IzCommandPaletteComponent;
  let fixture: ComponentFixture<IzCommandPaletteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCommandPaletteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCommandPaletteComponent);
    component = fixture.componentInstance;
    component.commands = MOCK_COMMANDS;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the modal when open is false', () => {
    component.open = false;
    fixture.detectChanges();
    const modal = fixture.nativeElement.querySelector('.iz-cmd-modal');
    expect(modal).toBeNull();
  });

  it('should render the modal when open is true', () => {
    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();
    const modal = fixture.nativeElement.querySelector('.iz-cmd-modal');
    expect(modal).toBeTruthy();
  });

  it('should display all command groups when open with no query', () => {
    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();
    const groups = fixture.nativeElement.querySelectorAll('.iz-cmd-group');
    expect(groups.length).toBe(3); // Navigation, Actions, Preferences
  });

  it('should filter commands by query', () => {
    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();

    component.query = 'dashboard';
    component.onQueryChange();
    fixture.detectChanges();

    const items = fixture.nativeElement.querySelectorAll('.iz-cmd-item');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('Go to Dashboard');
  });

  it('should show empty state when no commands match', () => {
    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();

    component.query = 'zzznomatch';
    component.onQueryChange();
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-cmd-empty');
    expect(empty).toBeTruthy();
  });

  it('should emit openChange(false) and closed when palette is closed', () => {
    const openChangeSpy = jasmine.createSpy('openChange');
    const closedSpy = jasmine.createSpy('closed');
    component.openChange.subscribe(openChangeSpy);
    component.closed.subscribe(closedSpy);

    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();

    // Press Escape
    const input: HTMLInputElement = fixture.nativeElement.querySelector('.iz-cmd-search__input');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(openChangeSpy).toHaveBeenCalledWith(false);
    expect(closedSpy).toHaveBeenCalled();
  });

  it('should execute command action and close palette on item click', () => {
    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();

    const openChangeSpy = jasmine.createSpy('openChange');
    component.openChange.subscribe(openChangeSpy);

    const firstItem: HTMLButtonElement = fixture.nativeElement.querySelector('.iz-cmd-item');
    firstItem.click();

    expect(MOCK_COMMANDS[0].action).toHaveBeenCalled();
    expect(openChangeSpy).toHaveBeenCalledWith(false);
  });

  it('should show keyboard shortcut for commands that have one', () => {
    component.open = true;
    component.ngOnChanges({
      open: { currentValue: true, previousValue: false, firstChange: false, isFirstChange: () => false },
    });
    fixture.detectChanges();

    const shortcuts = fixture.nativeElement.querySelectorAll('.iz-cmd-item__shortcut');
    expect(shortcuts.length).toBe(1);
    expect(shortcuts[0].textContent?.trim()).toBe('Ctrl+U');
  });
});

import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IzDropdownMenuComponent, IzDropdownMenuItem } from './iz-dropdown-menu.component';

const noop = () => undefined;

const MOCK_ITEMS: IzDropdownMenuItem[] = [
  { label: 'Edit', icon: 'edit', shortcut: '⌘E', fn: noop },
  { label: 'Duplicate', icon: 'copy', fn: noop },
  { label: 'Delete', icon: 'trash', divider: true, disabled: false, fn: noop },
  { label: 'Archive', disabled: true, fn: noop },
];

describe('IzDropdownMenuComponent', () => {
  let fixture: ComponentFixture<IzDropdownMenuComponent>;
  let component: IzDropdownMenuComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzDropdownMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzDropdownMenuComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', MOCK_ITEMS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the panel when open is false', () => {
    expect(component.open()).toBeFalse();
    const panel = fixture.debugElement.query(By.css('.iz-dropdown__panel'));
    expect(panel).toBeNull();
  });

  it('should render the panel when open is set to true', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const panel = fixture.debugElement.query(By.css('.iz-dropdown__panel'));
    expect(panel).toBeTruthy();
  });

  it('should toggle open state on trigger click and emit openChange', () => {
    const spy = jasmine.createSpy('openChange');
    component.open.subscribe(spy);

    const trigger = fixture.debugElement.query(By.css('.iz-dropdown__trigger'));
    trigger.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component.open()).toBeTrue();
    expect(spy).toHaveBeenCalledWith(true);
  });

  it('should render all non-divider items', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const items = fixture.debugElement.queryAll(By.css('.iz-dropdown__item'));
    expect(items.length).toBe(4);
  });

  it('should render a divider before items with divider:true (except first)', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const dividers = fixture.debugElement.queryAll(By.css('.iz-dropdown__divider'));
    // Delete item has divider:true and is at index 2 (not first) → 1 divider
    expect(dividers.length).toBe(1);
  });

  it('should call item.fn and close on item click', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const fnSpy = jasmine.createSpy('fn');
    component.items()[0].fn = fnSpy;

    const firstItem = fixture.debugElement.queryAll(By.css('.iz-dropdown__item'))[0];
    firstItem.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(fnSpy).toHaveBeenCalled();
    expect(component.open()).toBeFalse();
  });

  it('should not call fn for disabled items', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const fnSpy = jasmine.createSpy('fn');
    component.items()[3].fn = fnSpy;

    const disabledItem = fixture.debugElement.queryAll(By.css('.iz-dropdown__item'))[3];
    disabledItem.triggerEventHandler('click', null);

    expect(fnSpy).not.toHaveBeenCalled();
  });

  it('should mark disabled items with aria-disabled', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const items = fixture.debugElement.queryAll(By.css('.iz-dropdown__item'));
    expect(items[3].nativeElement.getAttribute('aria-disabled')).toBe('true');
  });

  it('should close the menu on Escape key', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    component['onEscape']();
    fixture.detectChanges();

    expect(component.open()).toBeFalse();
  });

  it('should close on document click outside host', fakeAsync(() => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const outsideClick = new MouseEvent('click', { bubbles: true });
    document.body.dispatchEvent(outsideClick);
    tick();
    fixture.detectChanges();

    expect(component.open()).toBeFalse();
  }));

  it('should display shortcut text when provided', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const shortcuts = fixture.debugElement.queryAll(By.css('.iz-dropdown__item-shortcut'));
    expect(shortcuts.length).toBe(1);
    expect(shortcuts[0].nativeElement.textContent.trim()).toBe('⌘E');
  });

  it('should render icons only for items that have an icon property', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const icons = fixture.debugElement.queryAll(By.css('.iz-dropdown__item-icon'));
    // Edit, Duplicate, Delete have icons; Archive does not → 3 icons
    expect(icons.length).toBe(3);
  });

  it('should have role="menu" on the panel', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const panel = fixture.debugElement.query(By.css('.iz-dropdown__panel'));
    expect(panel.nativeElement.getAttribute('role')).toBe('menu');
  });

  it('should have role="menuitem" on each button', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const items = fixture.debugElement.queryAll(By.css('.iz-dropdown__item'));
    items.forEach((item) => {
      expect(item.nativeElement.getAttribute('role')).toBe('menuitem');
    });
  });
});

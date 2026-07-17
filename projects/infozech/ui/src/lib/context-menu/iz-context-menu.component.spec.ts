import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzContextMenuComponent, IzContextMenuItem } from './iz-context-menu.component';

const MOCK_ITEMS: IzContextMenuItem[] = [
  { label: 'Copy', icon: 'copy', shortcut: 'Ctrl+C', fn: jasmine.createSpy('copyFn') },
  { label: 'Paste', icon: 'edit', shortcut: 'Ctrl+V', fn: jasmine.createSpy('pasteFn') },
  { label: 'Delete', divider: true, fn: jasmine.createSpy('deleteFn') },
  { label: 'Rename (Disabled)', disabled: true, fn: jasmine.createSpy('renameFn') },
];

describe('IzContextMenuComponent', () => {
  let component: IzContextMenuComponent;
  let fixture: ComponentFixture<IzContextMenuComponent>;
  let nativeEl: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzContextMenuComponent],
    })
      .overrideComponent(IzContextMenuComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

    fixture = TestBed.createComponent(IzContextMenuComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', MOCK_ITEMS);
    fixture.detectChanges();
    nativeEl = fixture.nativeElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not show menu by default', () => {
    const menu = nativeEl.querySelector('.iz-context-menu');
    expect(menu).toBeNull();
  });

  it('should show menu on contextmenu event', () => {
    const host: HTMLElement = nativeEl.querySelector('.iz-context-host')!;
    host.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: 50, clientY: 80 }));
    fixture.detectChanges();
    const menu = nativeEl.querySelector('.iz-context-menu');
    expect(menu).toBeTruthy();
  });

  it('should render all non-disabled items as buttons', () => {
    // Manually open the menu
    (component as unknown as { isOpen: boolean }).isOpen = true;
    fixture.detectChanges();
    const items = nativeEl.querySelectorAll('.iz-context-menu__item');
    expect(items.length).toBe(4);
  });

  it('should call item fn and close menu on item click', () => {
    (component as unknown as { isOpen: boolean }).isOpen = true;
    fixture.detectChanges();

    const openChangeSpy = jasmine.createSpy('itemSelected');
    component.itemSelected.subscribe(openChangeSpy);

    const firstItem: HTMLButtonElement = nativeEl.querySelector('.iz-context-menu__item')!;
    firstItem.click();

    expect(MOCK_ITEMS[0].fn).toHaveBeenCalled();
    expect(openChangeSpy).toHaveBeenCalledWith(MOCK_ITEMS[0]);
    fixture.detectChanges();
    expect((component as unknown as { isOpen: boolean }).isOpen).toBeFalse();
  });

  it('should not call fn for disabled items', () => {
    (component as unknown as { isOpen: boolean }).isOpen = true;
    fixture.detectChanges();

    const allItems = nativeEl.querySelectorAll<HTMLButtonElement>('.iz-context-menu__item');
    const disabledItem = allItems[3]; // Rename (Disabled)
    disabledItem.click();

    expect(MOCK_ITEMS[3].fn).not.toHaveBeenCalled();
  });

  it('should show divider before Delete item', () => {
    (component as unknown as { isOpen: boolean }).isOpen = true;
    fixture.detectChanges();
    const divider = nativeEl.querySelector('.iz-context-menu__divider');
    expect(divider).toBeTruthy();
  });

  it('should close menu on Escape key', () => {
    (component as unknown as { isOpen: boolean }).isOpen = true;
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect((component as unknown as { isOpen: boolean }).isOpen).toBeFalse();
  });

  it('should show item shortcuts', () => {
    (component as unknown as { isOpen: boolean }).isOpen = true;
    fixture.detectChanges();
    const shortcuts = nativeEl.querySelectorAll('.iz-context-menu__item-shortcut');
    expect(shortcuts.length).toBe(2);
  });
});

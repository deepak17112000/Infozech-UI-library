import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { IzMegaMenuComponent, IzMegaMenuSection } from './iz-mega-menu.component';

const MOCK_SECTIONS: IzMegaMenuSection[] = [
  {
    title: 'Products',
    items: [
      { label: 'Analytics', route: '/analytics', icon: 'grid', description: 'View data insights' },
      { label: 'Reports', route: '/reports' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { label: 'Profile', route: '/profile' },
      { label: 'Security', route: '/security', icon: 'settings' },
    ],
  },
];

describe('IzMegaMenuComponent', () => {
  let fixture: ComponentFixture<IzMegaMenuComponent>;
  let component: IzMegaMenuComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzMegaMenuComponent],
    })
      .overrideComponent(IzMegaMenuComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

    fixture = TestBed.createComponent(IzMegaMenuComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('sections', MOCK_SECTIONS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the panel when closed', () => {
    const panel = fixture.debugElement.query(By.css('.iz-mega-menu__panel'));
    expect(panel).toBeNull();
  });

  it('should render the panel and all sections when open', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const panel = fixture.debugElement.query(By.css('.iz-mega-menu__panel'));
    expect(panel).toBeTruthy();

    const columns = fixture.debugElement.queryAll(By.css('.iz-mega-menu__column'));
    expect(columns.length).toBe(2);
  });

  it('should open the menu on trigger click', () => {
    const spy = jasmine.createSpy('openChange');
    component.openChange.subscribe(spy);

    const trigger = fixture.debugElement.query(By.css('.iz-mega-menu__trigger'));
    trigger.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component['isOpen']).toBeTrue();
    expect(spy).toHaveBeenCalledWith(true);
  });

  it('should close the menu on a second trigger click', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const trigger = fixture.debugElement.query(By.css('.iz-mega-menu__trigger'));
    trigger.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component['isOpen']).toBeFalse();
  });

  it('should emit itemSelected and close on item click', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const itemSpy = jasmine.createSpy('itemSelected');
    component.itemSelected.subscribe(itemSpy);

    const firstItem = fixture.debugElement.query(By.css('.iz-mega-menu__item'));
    const fakeEvent = new MouseEvent('click');
    firstItem.triggerEventHandler('click', fakeEvent);
    fixture.detectChanges();

    expect(itemSpy).toHaveBeenCalledWith(MOCK_SECTIONS[0].items[0]);
    expect(component['isOpen']).toBeFalse();
  });

  it('should render icons only for items that have an icon property', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const icons = fixture.debugElement.queryAll(By.css('.iz-mega-menu__item-icon'));
    // Analytics has icon, Reports does not, Profile does not, Security has icon → 2 icons
    expect(icons.length).toBe(2);
  });

  it('should render descriptions only for items that have a description property', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const descs = fixture.debugElement.queryAll(By.css('.iz-mega-menu__item-desc'));
    // Only Analytics has a description
    expect(descs.length).toBe(1);
    expect(descs[0].nativeElement.textContent.trim()).toBe('View data insights');
  });

  it('should close the menu on Escape key', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    component['onEscape']();
    fixture.detectChanges();

    expect(component['isOpen']).toBeFalse();
  });

  it('should close the menu on document click outside host', fakeAsync(() => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const outsideClick = new MouseEvent('click', { bubbles: true });
    document.body.dispatchEvent(outsideClick);
    tick();
    fixture.detectChanges();

    expect(component['isOpen']).toBeFalse();
  }));

  it('should render the correct number of items per section', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const lists = fixture.debugElement.queryAll(By.css('.iz-mega-menu__list'));
    expect(lists.length).toBe(2);
    expect(lists[0].queryAll(By.css('.iz-mega-menu__item')).length).toBe(2);
    expect(lists[1].queryAll(By.css('.iz-mega-menu__item')).length).toBe(2);
  });

  it('should set aria-expanded on the trigger element', () => {
    fixture.detectChanges();
    const trigger = fixture.debugElement.query(By.css('.iz-mega-menu__trigger'));
    expect(trigger.nativeElement.getAttribute('aria-expanded')).toBe('false');

    component['isOpen'] = true;
    fixture.detectChanges();
    expect(trigger.nativeElement.getAttribute('aria-expanded')).toBe('true');
  });

  it('should have role="menu" on the panel', () => {
    component['isOpen'] = true;
    fixture.detectChanges();

    const panel = fixture.debugElement.query(By.css('.iz-mega-menu__panel'));
    expect(panel.nativeElement.getAttribute('role')).toBe('menu');
  });
});

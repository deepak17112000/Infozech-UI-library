import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { IzBreadcrumbComponent, IzBreadcrumbItem } from './iz-breadcrumb.component';

describe('IzBreadcrumbComponent', () => {
  let fixture: ComponentFixture<IzBreadcrumbComponent>;
  let component: IzBreadcrumbComponent;

  const crumbs: IzBreadcrumbItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Products', route: '/products' },
    { label: 'Detail' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzBreadcrumbComponent, RouterTestingModule],
    }).compileComponents();

    fixture   = TestBed.createComponent(IzBreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', crumbs);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders nav with aria-label="Breadcrumb"', () => {
    const nav = fixture.nativeElement.querySelector('nav');
    expect(nav).toBeTruthy();
    expect(nav.getAttribute('aria-label')).toBe('Breadcrumb');
  });

  it('renders all items when maxVisible is 0', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-breadcrumb__item');
    expect(items.length).toBe(crumbs.length);
  });

  it('marks last item with aria-current="page"', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-breadcrumb__item');
    const last = items[items.length - 1];
    expect(last.getAttribute('aria-current')).toBe('page');
  });

  it('collapses middle items when maxVisible is set', () => {
    fixture.componentRef.setInput('items', [
      { label: 'A', route: '/a' },
      { label: 'B', route: '/b' },
      { label: 'C', route: '/c' },
      { label: 'D', route: '/d' },
      { label: 'E' },
    ]);
    fixture.componentRef.setInput('maxVisible', 3);
    fixture.detectChanges();
    const ellipsis = fixture.nativeElement.querySelector('.iz-breadcrumb__ellipsis');
    expect(ellipsis).toBeTruthy();
  });

  it('expands all items after clicking ellipsis', () => {
    fixture.componentRef.setInput('items', [
      { label: 'A', route: '/a' },
      { label: 'B', route: '/b' },
      { label: 'C', route: '/c' },
      { label: 'D', route: '/d' },
      { label: 'E' },
    ]);
    fixture.componentRef.setInput('maxVisible', 3);
    fixture.detectChanges();
    const ellipsis: HTMLElement = fixture.nativeElement.querySelector('.iz-breadcrumb__ellipsis')!;
    ellipsis.click();
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.iz-breadcrumb__item');
    expect(items.length).toBe(5);
  });

  it('renders links for items with route (except last)', () => {
    const links = fixture.nativeElement.querySelectorAll('.iz-breadcrumb__link');
    expect(links.length).toBe(2);
  });
});

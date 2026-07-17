import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzDataDisplayGroupComponent, IzDataItem } from './iz-data-display-group.component';

const MOCK_ITEMS: IzDataItem[] = [
  { label: 'Name', value: 'Deepak Sethi' },
  { label: 'Role', value: 'Admin', badge: 'Internal' },
  { label: 'Department', value: 'Engineering', icon: 'settings' },
  { label: 'Status', value: 'Active' },
];

describe('IzDataDisplayGroupComponent', () => {
  let component: IzDataDisplayGroupComponent;
  let fixture: ComponentFixture<IzDataDisplayGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzDataDisplayGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzDataDisplayGroupComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', MOCK_ITEMS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of items', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-ddg__item');
    expect(items.length).toBe(4);
  });

  it('should render item labels', () => {
    const labels = fixture.nativeElement.querySelectorAll('.iz-ddg__label');
    expect(labels[0].textContent.trim()).toBe('Name');
    expect(labels[1].textContent.trim()).toBe('Role');
  });

  it('should render item values', () => {
    const values = fixture.nativeElement.querySelectorAll('.iz-ddg__value');
    expect(values[0].textContent.trim()).toBe('Deepak Sethi');
  });

  it('should render badge when provided', () => {
    const badge = fixture.nativeElement.querySelector('.iz-ddg__badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('Internal');
  });

  it('should render icon when provided', () => {
    const icon = fixture.nativeElement.querySelector('.iz-ddg__icon');
    expect(icon).toBeTruthy();
    expect(icon.getAttribute('aria-hidden')).toBe('true');
  });

  it('should apply grid layout class by default', () => {
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-ddg');
    expect(el.classList.contains('iz-ddg--grid')).toBeTrue();
  });

  it('should apply list layout class when layout is list', () => {
    fixture.componentRef.setInput('layout', 'list');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-ddg');
    expect(el.classList.contains('iz-ddg--list')).toBeTrue();
  });

  it('should set --iz-ddg-cols CSS custom property from columns input', () => {
    fixture.componentRef.setInput('columns', 3);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-ddg');
    expect(el.style.getPropertyValue('--iz-ddg-cols')).toBe('3');
  });

  it('should use dl/dt/dd semantic markup', () => {
    const dl = fixture.nativeElement.querySelector('dl');
    const dt = fixture.nativeElement.querySelector('dt');
    const dd = fixture.nativeElement.querySelector('dd');
    expect(dl).toBeTruthy();
    expect(dt).toBeTruthy();
    expect(dd).toBeTruthy();
  });
});

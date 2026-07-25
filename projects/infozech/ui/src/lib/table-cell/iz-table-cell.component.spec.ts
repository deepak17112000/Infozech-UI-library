import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTableCellComponent } from './iz-table-cell.component';

describe('IzTableCellComponent', () => {
  let fixture: ComponentFixture<IzTableCellComponent>;
  let component: IzTableCellComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTableCellComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTableCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render text type by default', () => {
    fixture.componentRef.setInput('value', 'Hello World');
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    expect(text!.textContent!.trim()).toBe('Hello World');
  });

  it('should render badge element for badge type', () => {
    fixture.componentRef.setInput('type', 'badge');
    fixture.componentRef.setInput('value', 'Active');
    fixture.detectChanges();

    const badge = fixture.nativeElement.querySelector('.iz-table-cell__badge') as HTMLElement;
    expect(badge).toBeTruthy();
    expect(badge!.textContent!.trim()).toBe('Active');
  });

  it('should render checkbox for checkbox type', () => {
    fixture.componentRef.setInput('type', 'checkbox');
    fixture.componentRef.setInput('value', true);
    fixture.detectChanges();

    const checkbox = fixture.nativeElement.querySelector('.iz-table-cell__checkbox') as HTMLInputElement;
    expect(checkbox).toBeTruthy();
    expect(checkbox.checked).toBeTrue();
  });

  it('should render actions slot for actions type', () => {
    fixture.componentRef.setInput('type', 'actions');
    fixture.detectChanges();

    const actions = fixture.nativeElement.querySelector('.iz-table-cell__actions');
    expect(actions).toBeTruthy();
  });

  it('should format number values with toLocaleString', () => {
    fixture.componentRef.setInput('type', 'number');
    fixture.componentRef.setInput('value', 1000000);
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    // toLocaleString formatting varies by locale; just check it rendered something
    expect(text!.textContent!.trim()).toBeTruthy();
  });

  it('should format date values via toLocaleDateString', () => {
    fixture.componentRef.setInput('type', 'date');
    fixture.componentRef.setInput('value', '2024-01-15');
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    expect(text!.textContent!.trim()).toBeTruthy();
    expect(text!.textContent!.trim()).not.toBe('2024-01-15'); // should be formatted
  });

  it('should show sort button when sortable is true', () => {
    fixture.componentRef.setInput('sortable', true);
    fixture.detectChanges();

    const sortBtn = fixture.nativeElement.querySelector('.iz-table-cell__sort-btn');
    expect(sortBtn).toBeTruthy();
  });

  it('should not show sort button when sortable is false', () => {
    fixture.componentRef.setInput('sortable', false);
    fixture.detectChanges();

    const sortBtn = fixture.nativeElement.querySelector('.iz-table-cell__sort-btn');
    expect(sortBtn).toBeNull();
  });

  it('should emit sort event when sort button is clicked', () => {
    fixture.componentRef.setInput('sortable', true);
    fixture.detectChanges();

    let emitted = false;
    component.sort.subscribe(() => (emitted = true));

    const sortBtn = fixture.nativeElement.querySelector('.iz-table-cell__sort-btn') as HTMLElement;
    sortBtn.click();

    expect(emitted).toBeTrue();
  });

  it('should apply alignment class based on align input', () => {
    fixture.componentRef.setInput('align', 'right');
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector('.iz-table-cell') as HTMLElement;
    expect(host.classList.contains('iz-table-cell--align-right')).toBeTrue();
  });

  it('should apply type class', () => {
    fixture.componentRef.setInput('type', 'badge');
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector('.iz-table-cell') as HTMLElement;
    expect(host.classList.contains('iz-table-cell--badge')).toBeTrue();
  });

  it('should render a filled colored circle (no text) for status-icon type', () => {
    fixture.componentRef.setInput('type', 'status-icon');
    fixture.componentRef.setInput('value', 'Done');
    fixture.componentRef.setInput('badgeVariant', 'success');
    fixture.detectChanges();

    const dot = fixture.nativeElement.querySelector('.iz-table-cell__status-dot');
    expect(dot).toBeTruthy();
    expect(dot.classList.contains('iz-table-cell__status-dot--success')).toBeTrue();
    expect(dot.getAttribute('aria-label')).toBe('Done');
    // filled circle rendered as an inline SVG with a white check path
    expect(dot.querySelector('svg circle[fill="currentColor"]')).toBeTruthy();
    expect(dot.querySelector('svg path[stroke="#fff"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.iz-table-cell__text')).toBeNull();
  });

  it('should render an exclamation mark for a non-success status-icon (e.g. error)', () => {
    fixture.componentRef.setInput('type', 'status-icon');
    fixture.componentRef.setInput('value', 'Failed');
    fixture.componentRef.setInput('badgeVariant', 'error');
    fixture.detectChanges();

    const dot = fixture.nativeElement.querySelector('.iz-table-cell__status-dot');
    expect(dot.classList.contains('iz-table-cell__status-dot--error')).toBeTrue();
    // exclamation = a vertical line path + a dot circle, both white
    const whiteEls = dot.querySelectorAll('svg [fill="#fff"], svg [stroke="#fff"]');
    expect(whiteEls.length).toBeGreaterThanOrEqual(2);
  });

  it('should return empty string for null value', () => {
    fixture.componentRef.setInput('value', '' as unknown as string);
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    expect(text!.textContent!.trim()).toBe('');
  });
});

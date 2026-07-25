import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPaginatedTableComponent, IzTableColumn } from './iz-paginated-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'value', label: 'Value' },
];

function makeRows(count: number): Record<string, unknown>[] {
  return Array.from({ length: count }, (_, i) => ({ name: `Row ${i + 1}`, value: i + 1 }));
}

describe('IzPaginatedTableComponent', () => {
  let fixture: ComponentFixture<IzPaginatedTableComponent>;
  let component: IzPaginatedTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzPaginatedTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzPaginatedTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', makeRows(15));
    fixture.componentRef.setInput('pageSize', 5);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should compute pagedRows for page 1', () => {
    expect(component.pagedRows.length).toBe(5);
    expect(component.pagedRows[0]['name']).toBe('Row 1');
  });

  it('should compute correct totalPages', () => {
    expect(component.totalPages).toBe(3);
  });

  it('should render the underlying iz-table with only the current page of rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('iz-table .iz-table__row');
    expect(rows.length).toBe(5);
  });

  it('should render the iz-pagination footer with the correct "of N Results" summary', () => {
    const summary = fixture.nativeElement.querySelector('.iz-pagination__summary') as HTMLElement;
    expect(summary.textContent).toContain('of 15 Results');
  });

  it('should advance to page 2 when the pagination next button is clicked', () => {
    const nextBtn = fixture.nativeElement.querySelector('[aria-label="Next page"]') as HTMLElement;
    nextBtn.click();
    fixture.detectChanges();

    expect(component.page()).toBe(2);
    expect(component.pagedRows[0]['name']).toBe('Row 6');
  });

  it('should go back to page 1 when prev is clicked after advancing', () => {
    const nextBtn = fixture.nativeElement.querySelector('[aria-label="Next page"]') as HTMLElement;
    nextBtn.click();
    fixture.detectChanges();
    const prevBtn = fixture.nativeElement.querySelector('[aria-label="Previous page"]') as HTMLElement;
    prevBtn.click();
    fixture.detectChanges();

    expect(component.page()).toBe(1);
  });

  it('should disable the prev button on page 1', () => {
    const prevBtn = fixture.nativeElement.querySelector('[aria-label="Previous page"]') as HTMLButtonElement;
    expect(prevBtn.disabled).toBeTrue();
  });

  it('should handle totalPages of 1 when rows < pageSize', () => {
    fixture.componentRef.setInput('rows', makeRows(3));
    fixture.detectChanges();

    expect(component.totalPages).toBe(1);
  });

  it('should show a checkbox column when selectable is true', () => {
    fixture.componentRef.setInput('selectable', true);
    fixture.detectChanges();

    const checkboxes = fixture.nativeElement.querySelectorAll('.iz-table__td--checkbox input');
    expect(checkboxes.length).toBe(5);
  });

  it('should render a status badge when a column specifies cellType status', () => {
    fixture.componentRef.setInput('columns', [
      { key: 'name', label: 'Name' },
      { key: 'status', label: 'Status', cellType: 'status', badgeVariant: 'success' as const },
    ]);
    fixture.componentRef.setInput('rows', [{ name: 'Alice', status: 'Paid' }]);
    fixture.detectChanges();

    const badge = fixture.nativeElement.querySelector('iz-badge');
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('Paid');
  });
});

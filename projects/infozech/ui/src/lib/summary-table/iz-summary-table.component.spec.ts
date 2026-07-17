import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSummaryTableComponent, IzSummaryColumn } from './iz-summary-table.component';

const COLUMNS: IzSummaryColumn[] = [
  { key: 'product', label: 'Product', summaryLabel: 'Total' },
  { key: 'revenue', label: 'Revenue', summaryType: 'sum', align: 'right' },
  { key: 'units', label: 'Units', summaryType: 'sum', align: 'right' },
  { key: 'avg_price', label: 'Avg Price', summaryType: 'avg', align: 'right' },
  { key: 'qty', label: 'Count', summaryType: 'count', align: 'right' },
];

const ROWS: Record<string, unknown>[] = [
  { product: 'Widget A', revenue: 1000, units: 10, avg_price: 100, qty: 1 },
  { product: 'Widget B', revenue: 2000, units: 20, avg_price: 100, qty: 1 },
  { product: 'Widget C', revenue: 3000, units: 30, avg_price: 100, qty: 1 },
];

describe('IzSummaryTableComponent', () => {
  let fixture: ComponentFixture<IzSummaryTableComponent>;
  let component: IzSummaryTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzSummaryTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzSummaryTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.componentRef.setInput('showSummary', true);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render tfoot when showSummary is true', () => {
    const foot = fixture.nativeElement.querySelector('.iz-sum-table__foot');
    expect(foot).toBeTruthy();
  });

  it('should not render tfoot when showSummary is false', () => {
    fixture.componentRef.setInput('showSummary', false);
    fixture.detectChanges();

    const foot = fixture.nativeElement.querySelector('.iz-sum-table__foot');
    expect(foot).toBeNull();
  });

  it('should compute sum correctly for revenue', () => {
    expect(component.summaryRow['revenue']).toBe(6000);
  });

  it('should compute sum correctly for units', () => {
    expect(component.summaryRow['units']).toBe(60);
  });

  it('should compute average correctly for avg_price', () => {
    expect(component.summaryRow['avg_price']).toBe(100);
  });

  it('should compute count correctly', () => {
    expect(component.summaryRow['qty']).toBe(3);
  });

  it('should use summaryLabel for columns without summaryType', () => {
    expect(component.summaryRow['product']).toBe('Total');
  });

  it('should return 0 for sum when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();
    expect(component.summaryRow['revenue']).toBe(0);
  });

  it('should return 0 for avg when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();
    expect(component.summaryRow['avg_price']).toBe(0);
  });

  it('should render the correct number of data rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-sum-table__row');
    expect(rows.length).toBe(ROWS.length);
  });

  it('should render summary row in tfoot', () => {
    const summaryRow = fixture.nativeElement.querySelector('.iz-sum-table__summary-row');
    expect(summaryRow).toBeTruthy();
  });
});

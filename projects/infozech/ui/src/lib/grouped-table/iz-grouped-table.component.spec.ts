import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzGroupedTableComponent, IzGroupedTableColumn } from './iz-grouped-table.component';

const COLUMNS: IzGroupedTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'dept', label: 'Department' },
  { key: 'salary', label: 'Salary', type: 'number' },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice', dept: 'Engineering', salary: 90000 },
  { name: 'Bob', dept: 'Engineering', salary: 85000 },
  { name: 'Carol', dept: 'Marketing', salary: 75000 },
  { name: 'Dave', dept: 'Marketing', salary: 72000 },
  { name: 'Eve', dept: 'Design', salary: 80000 },
];

describe('IzGroupedTableComponent', () => {
  let fixture: ComponentFixture<IzGroupedTableComponent>;
  let component: IzGroupedTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzGroupedTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzGroupedTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.componentRef.setInput('groupBy', 'dept');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create 3 groups from dept column', () => {
    const groups = (component as any).groups();
    expect(groups.length).toBe(3);
  });

  it('should group rows correctly', () => {
    const groups = (component as any).groups();
    const engGroup = groups.find((g: { key: string }) => g.key === 'Engineering');
    expect(engGroup?.rows.length).toBe(2);
  });

  it('should render group header rows', () => {
    const groupRows = fixture.nativeElement.querySelectorAll('.iz-grouped-table__group-row');
    expect(groupRows.length).toBe(3);
  });

  it('should render group count badge', () => {
    const firstCount = fixture.nativeElement.querySelector('.iz-grouped-table__group-count') as HTMLElement;
    expect(firstCount!.textContent!.trim()).toContain('2');
  });

  it('should collapse a group when toggle button is clicked', () => {
    const toggleBtn = fixture.nativeElement.querySelector('.iz-grouped-table__toggle-btn') as HTMLElement;
    toggleBtn.click();
    fixture.detectChanges();

    const groups = (component as any).groups();
    expect(groups[0].collapsed).toBeTrue();
  });

  it('should hide data rows for collapsed group', () => {
    const toggleBtn = fixture.nativeElement.querySelector('.iz-grouped-table__toggle-btn') as HTMLElement;
    const initialRows = fixture.nativeElement.querySelectorAll('.iz-grouped-table__row').length;
    toggleBtn.click();
    fixture.detectChanges();

    const afterRows = fixture.nativeElement.querySelectorAll('.iz-grouped-table__row').length;
    expect(afterRows).toBeLessThan(initialRows);
  });

  it('should re-expand a collapsed group when toggled again', () => {
    const toggleBtn = fixture.nativeElement.querySelector('.iz-grouped-table__toggle-btn') as HTMLElement;
    toggleBtn.click();
    fixture.detectChanges();
    toggleBtn.click();
    fixture.detectChanges();

    const groups = (component as any).groups();
    expect(groups[0].collapsed).toBeFalse();
  });

  it('should show all rows grouped under "All" when no groupBy key', () => {
    fixture.componentRef.setInput('groupBy', '');
    fixture.detectChanges();

    const groups = (component as any).groups();
    expect(groups.length).toBe(1);
    expect(groups[0].key).toBe('All');
    expect(groups[0].rows.length).toBe(5);
  });

  it('should show empty state when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-grouped-table__empty');
    expect(empty).toBeTruthy();
  });

  it('should show loading spinner when loading is true', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const spinner = fixture.nativeElement.querySelector('.iz-grouped-table__spinner');
    expect(spinner).toBeTruthy();
  });

  it('should not show toggle buttons when groupCollapsible is false', () => {
    fixture.componentRef.setInput('groupCollapsible', false);
    fixture.detectChanges();

    const toggleBtns = fixture.nativeElement.querySelectorAll('.iz-grouped-table__toggle-btn');
    expect(toggleBtns.length).toBe(0);
  });
});

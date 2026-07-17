import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzFrozenTableComponent, IzTableColumn } from './iz-frozen-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'id', label: 'ID', width: '80px' },
  { key: 'name', label: 'Name', width: '150px' },
  { key: 'dept', label: 'Department', width: '200px' },
  { key: 'salary', label: 'Salary', width: '120px', align: 'right' },
  { key: 'status', label: 'Status', width: '100px' },
];

const ROWS: Record<string, unknown>[] = [
  { id: 1, name: 'Alice', dept: 'Engineering', salary: 90000, status: 'Active' },
  { id: 2, name: 'Bob', dept: 'Marketing', salary: 75000, status: 'Active' },
];

describe('IzFrozenTableComponent', () => {
  let fixture: ComponentFixture<IzFrozenTableComponent>;
  let component: IzFrozenTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzFrozenTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzFrozenTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.componentRef.setInput('frozenColumns', 1);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply iz-frozen-col class to the first N header cells', () => {
    const ths = fixture.nativeElement.querySelectorAll('.iz-frozen-table__th') as NodeListOf<HTMLElement>;
    expect(ths[0].classList.contains('iz-frozen-col')).toBeTrue();
    expect(ths[1].classList.contains('iz-frozen-col')).toBeFalse();
  });

  it('should apply iz-frozen-col class to the first N body cells', () => {
    const firstRowTds = fixture.nativeElement.querySelectorAll('.iz-frozen-table__row:first-child .iz-frozen-table__td') as NodeListOf<HTMLElement>;
    expect(firstRowTds[0].classList.contains('iz-frozen-col')).toBeTrue();
    expect(firstRowTds[1].classList.contains('iz-frozen-col')).toBeFalse();
  });

  it('should freeze two columns when frozenColumns=2', () => {
    fixture.componentRef.setInput('frozenColumns', 2);
    fixture.detectChanges();

    const ths = fixture.nativeElement.querySelectorAll('.iz-frozen-table__th') as NodeListOf<HTMLElement>;
    expect(ths[0].classList.contains('iz-frozen-col')).toBeTrue();
    expect(ths[1].classList.contains('iz-frozen-col')).toBeTrue();
    expect(ths[2].classList.contains('iz-frozen-col')).toBeFalse();
  });

  it('should set sticky left style on frozen header cells', () => {
    const ths = fixture.nativeElement.querySelectorAll('.iz-frozen-table__th') as NodeListOf<HTMLElement>;
    // First column left should be 0px
    expect(ths[0].style.left).toBe('0px');
  });

  it('should render the correct number of rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-frozen-table__row');
    expect(rows.length).toBe(ROWS.length);
  });

  it('should show empty state when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-frozen-table__empty');
    expect(empty).toBeTruthy();
  });

  it('should return correct stickyLeft offset for column index 0', () => {
    const offset = (component as any).stickyLeft(0);
    expect(offset).toBe('0px');
  });

  it('should return correct stickyLeft offset for column index 1 with frozenColumns=2', () => {
    fixture.componentRef.setInput('frozenColumns', 2);
    fixture.detectChanges();
    const offset = (component as any).stickyLeft(1);
    expect(offset).toBe('80px'); // width of column 0
  });
});

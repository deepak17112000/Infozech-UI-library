import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzEditableTableComponent, IzTableColumn, IzCellChangeEvent } from './iz-editable-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', readonly: true },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { name: 'Bob', email: 'bob@example.com', role: 'Editor' },
  { name: 'Carol', email: 'carol@example.com', role: 'Viewer' },
];

describe('IzEditableTableComponent', () => {
  let fixture: ComponentFixture<IzEditableTableComponent>;
  let component: IzEditableTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzEditableTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzEditableTableComponent);
    component = fixture.componentInstance;
    component.columns = [...COLUMNS];
    component.rows = ROWS.map((r) => ({ ...r }));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render rows and columns', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-edit-table__row');
    expect(rows.length).toBe(ROWS.length);
  });

  it('should set editingCell when a non-readonly td is clicked', () => {
    const firstTd = fixture.nativeElement.querySelector('.iz-edit-table__td') as HTMLElement;
    firstTd.click();
    fixture.detectChanges();

    expect(component['editingCell']).toEqual({ rowIndex: 0, key: 'name' });
  });

  it('should show input when cell is in edit mode', () => {
    const firstTd = fixture.nativeElement.querySelector('.iz-edit-table__td') as HTMLElement;
    firstTd.click();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('.iz-edit-input') as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.value).toBe('Alice');
  });

  it('should not start editing on readonly column click', () => {
    // The third column (role) is readonly — click the 3rd td in first row
    const tds = fixture.nativeElement.querySelectorAll('.iz-edit-table__row:first-child .iz-edit-table__td') as NodeListOf<HTMLElement>;
    tds[2].click();
    fixture.detectChanges();

    expect(component['editingCell']).toBeNull();
  });

  it('should emit cellChange on blur with new value', () => {
    const emitted: IzCellChangeEvent[] = [];
    component.cellChange.subscribe((e: IzCellChangeEvent) => emitted.push(e));

    const firstTd = fixture.nativeElement.querySelector('.iz-edit-table__td') as HTMLElement;
    firstTd.click();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('.iz-edit-input') as HTMLInputElement;
    input.value = 'Alicia';
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();

    expect(emitted.length).toBe(1);
    expect(emitted[0]).toEqual({ rowIndex: 0, key: 'name', value: 'Alicia' });
  });

  it('should clear editingCell after blur', () => {
    const firstTd = fixture.nativeElement.querySelector('.iz-edit-table__td') as HTMLElement;
    firstTd.click();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('.iz-edit-input') as HTMLInputElement;
    input.value = 'Alicia';
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();

    expect(component['editingCell']).toBeNull();
  });

  it('should show empty state when rows is empty', () => {
    component.rows = [];
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-edit-table__empty');
    expect(empty).toBeTruthy();
  });
});

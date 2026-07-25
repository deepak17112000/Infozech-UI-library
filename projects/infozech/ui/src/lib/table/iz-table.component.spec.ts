import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTableComponent, IzTableColumn, IzSortState } from './iz-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'age', label: 'Age', sortable: true, align: 'right' },
  { key: 'role', label: 'Role' },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice', age: 30, role: 'Admin' },
  { name: 'Bob', age: 25, role: 'Editor' },
  { name: 'Carol', age: 35, role: 'Viewer' },
  { name: 'Dave', age: 28, role: 'Admin' },
];

describe('IzTableComponent', () => {
  let fixture: ComponentFixture<IzTableComponent>;
  let component: IzTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-table__row');
    expect(rows.length).toBe(ROWS.length);
  });

  it('should render the correct number of header cells', () => {
    const ths = fixture.nativeElement.querySelectorAll('.iz-table__th');
    expect(ths.length).toBe(COLUMNS.length);
  });

  it('should emit sortChange with ascending on first click of a sortable column', () => {
    const emitted: IzSortState[] = [];
    component.sortChange.subscribe((s: IzSortState) => emitted.push(s));

    const sortableTh = fixture.nativeElement.querySelectorAll('.iz-table__th')[0] as HTMLElement;
    sortableTh.click();
    fixture.detectChanges();

    expect(emitted.length).toBe(1);
    expect(emitted[0]).toEqual({ key: 'name', direction: 'asc' });
  });

  it('should toggle sort direction to descending on second click', () => {
    const emitted: IzSortState[] = [];
    component.sortChange.subscribe((s: IzSortState) => emitted.push(s));

    const sortableTh = fixture.nativeElement.querySelectorAll('.iz-table__th')[0] as HTMLElement;
    sortableTh.click();
    fixture.detectChanges();
    sortableTh.click();
    fixture.detectChanges();

    expect(emitted.length).toBe(2);
    expect(emitted[1]).toEqual({ key: 'name', direction: 'desc' });
  });

  it('should reset to ascending when switching to a different sortable column', () => {
    const emitted: IzSortState[] = [];
    component.sortChange.subscribe((s: IzSortState) => emitted.push(s));

    const ths = fixture.nativeElement.querySelectorAll('.iz-table__th') as NodeListOf<HTMLElement>;
    ths[0].click(); // sort by name asc
    fixture.detectChanges();
    ths[1].click(); // sort by age — should reset to asc
    fixture.detectChanges();

    expect(emitted[1]).toEqual({ key: 'age', direction: 'asc' });
  });

  it('should emit rowClick when a data row is clicked', () => {
    const emitted: Record<string, unknown>[] = [];
    component.rowClick.subscribe((r: Record<string, unknown>) => emitted.push(r));

    const firstRow = fixture.nativeElement.querySelector('.iz-table__row') as HTMLElement;
    firstRow.click();
    fixture.detectChanges();

    expect(emitted.length).toBe(1);
    expect(emitted[0]['name']).toBe('Alice');
  });

  it('should show the empty state row when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-table__empty');
    expect(empty).toBeTruthy();
    expect(empty.textContent.trim()).toBe('No data');
  });

  it('should not show empty row when loading', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-table__empty');
    expect(empty).toBeNull();
  });

  it('should render an inactive sort icon for an unsorted sortable column', () => {
    const icon = fixture.nativeElement.querySelector('.iz-table__sort-icon');
    expect(icon).toBeTruthy();
    expect(icon.querySelector('svg')).toBeTruthy();
    expect(icon.classList.contains('iz-table__sort-icon--active')).toBeFalse();
  });

  it('should activate the sort icon after first click', () => {
    const sortableTh = fixture.nativeElement.querySelectorAll('.iz-table__th')[0] as HTMLElement;
    sortableTh.click();
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('.iz-table__sort-icon');
    expect(icon.classList.contains('iz-table__sort-icon--active')).toBeTrue();
  });

  it('should keep the sort icon active after second click (desc)', () => {
    const sortableTh = fixture.nativeElement.querySelectorAll('.iz-table__th')[0] as HTMLElement;
    sortableTh.click();
    fixture.detectChanges();
    sortableTh.click();
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector('.iz-table__sort-icon');
    expect(icon.classList.contains('iz-table__sort-icon--active')).toBeTrue();
  });

  it('should render the caption when provided', () => {
    fixture.componentRef.setInput('caption', 'User Directory');
    fixture.detectChanges();

    const caption = fixture.nativeElement.querySelector('.iz-table__caption');
    expect(caption).toBeTruthy();
    expect(caption.textContent.trim()).toBe('User Directory');
  });

  it('should apply striped class when striped is true', () => {
    fixture.componentRef.setInput('striped', true);
    fixture.detectChanges();

    const table = fixture.nativeElement.querySelector('.iz-table');
    expect(table.classList.contains('iz-table--striped')).toBeTrue();
  });

  it('should apply bordered class when bordered is true', () => {
    fixture.componentRef.setInput('bordered', true);
    fixture.detectChanges();

    const table = fixture.nativeElement.querySelector('.iz-table');
    expect(table.classList.contains('iz-table--bordered')).toBeTrue();
  });

  it('should render a checkbox column and select-all when selectable is true', () => {
    fixture.componentRef.setInput('selectable', true);
    fixture.detectChanges();

    const headerCheckbox = fixture.nativeElement.querySelector('.iz-table__th--checkbox input') as HTMLInputElement;
    expect(headerCheckbox).toBeTruthy();

    const emitted: Record<string, unknown>[][] = [];
    component.selectionChange.subscribe((s: Record<string, unknown>[]) => emitted.push(s));
    headerCheckbox.click();
    fixture.detectChanges();

    expect(emitted[emitted.length - 1].length).toBe(ROWS.length);
    const rowCheckboxes = fixture.nativeElement.querySelectorAll('.iz-table__td--checkbox input');
    expect(rowCheckboxes.length).toBe(ROWS.length);
    expect((rowCheckboxes[0] as HTMLInputElement).checked).toBeTrue();
  });

  it('should render eye/kebab action buttons and emit rowAction, without triggering rowClick', () => {
    fixture.componentRef.setInput('columns', [
      { key: 'name', label: 'Name' },
      { key: 'actions', label: 'Actions', cellType: 'actions' as const },
    ]);
    fixture.componentRef.setInput('rows', [{ name: 'Alice' }]);
    fixture.detectChanges();

    const rowActions: { row: Record<string, unknown>; action: string }[] = [];
    component.rowAction.subscribe((a) => rowActions.push(a));
    let rowClicked = false;
    component.rowClick.subscribe(() => (rowClicked = true));

    const buttons = fixture.nativeElement.querySelectorAll('.iz-table__action-btn') as NodeListOf<HTMLButtonElement>;
    expect(buttons.length).toBe(2);
    buttons[0].click();

    expect(rowActions.length).toBe(1);
    expect(rowActions[0].action).toBe('view');
    expect(rowActions[0].row['name']).toBe('Alice');
    expect(rowClicked).toBeFalse();
  });

  it('should mark a frozen:"right" column sticky in both header and body', () => {
    fixture.componentRef.setInput('columns', [
      { key: 'name', label: 'Name' },
      { key: 'actions', label: 'Actions', cellType: 'actions' as const, frozen: 'right' as const },
    ]);
    fixture.componentRef.setInput('rows', [{ name: 'Alice' }]);
    fixture.detectChanges();

    const frozenTh = fixture.nativeElement.querySelectorAll('.iz-table__th')[1] as HTMLElement;
    expect(frozenTh.classList.contains('iz-table__cell--frozen-right')).toBeTrue();
    const frozenTd = fixture.nativeElement.querySelectorAll('.iz-table__td')[1] as HTMLElement;
    expect(frozenTd.classList.contains('iz-table__cell--frozen-right')).toBeTrue();
  });

  it('should render a status cell as an iz-badge when cellType is status', () => {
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

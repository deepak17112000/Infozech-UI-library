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
    fixture.componentRef.setInput('columns', [...COLUMNS]);
    fixture.componentRef.setInput('rows', ROWS.map((r) => ({ ...r })));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render rows and columns', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-edit-table__row');
    expect(rows.length).toBe(ROWS.length);
  });

  // ── Inline mode (Figma default) ────────────────────────────────
  it('defaults to inline mode with always-visible editors for editable columns', () => {
    const firstRowControls = fixture.nativeElement.querySelectorAll(
      '.iz-edit-table__row:first-child .iz-edit-control',
    );
    // name + email editable, role readonly → 2 controls
    expect(firstRowControls.length).toBe(2);
    expect((firstRowControls[0] as HTMLInputElement).value).toBe('Alice');
  });

  it('renders readonly columns as plain text in inline mode', () => {
    const tds = fixture.nativeElement.querySelectorAll('.iz-edit-table__row:first-child .iz-edit-table__td');
    expect(tds[2].querySelector('.iz-edit-control')).toBeNull();
    expect(tds[2].textContent).toContain('Admin');
  });

  it('renders a select editor with options and emits cellChange on change', () => {
    fixture.componentRef.setInput('columns', [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role', editor: 'select', options: [
        { label: 'Admin', value: 'Admin' }, { label: 'Editor', value: 'Editor' },
      ] },
    ] as IzTableColumn[]);
    fixture.detectChanges();

    const emitted: IzCellChangeEvent[] = [];
    component.cellChange.subscribe((e: IzCellChangeEvent) => emitted.push(e));

    const select = fixture.nativeElement.querySelector('.iz-edit-control--select') as HTMLSelectElement;
    expect(select).toBeTruthy();
    select.value = 'Editor';
    select.dispatchEvent(new Event('change'));
    expect(emitted[0]).toEqual({ rowIndex: 0, key: 'role', value: 'Editor' });
  });

  it('emits cellChange from an inline text editor on change', () => {
    const emitted: IzCellChangeEvent[] = [];
    component.cellChange.subscribe((e: IzCellChangeEvent) => emitted.push(e));

    const input = fixture.nativeElement.querySelector('.iz-edit-control') as HTMLInputElement;
    input.value = 'Alicia';
    input.dispatchEvent(new Event('change'));
    expect(emitted[0]).toEqual({ rowIndex: 0, key: 'name', value: 'Alicia' });
  });

  // ── Click mode (legacy) ────────────────────────────────────────
  describe('mode="click"', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('mode', 'click');
      fixture.detectChanges();
    });

    it('sets editingCell when a non-readonly td is clicked and shows the input', () => {
      const firstTd = fixture.nativeElement.querySelector('.iz-edit-table__td') as HTMLElement;
      firstTd.click();
      fixture.detectChanges();

      expect((component as unknown as { editingCell: unknown }).editingCell)
        .toEqual({ rowIndex: 0, key: 'name' });
      const input = fixture.nativeElement.querySelector('.iz-edit-input') as HTMLInputElement;
      expect(input).toBeTruthy();
      expect(input.value).toBe('Alice');
    });

    it('does not start editing on readonly column click', () => {
      const tds = fixture.nativeElement.querySelectorAll('.iz-edit-table__row:first-child .iz-edit-table__td') as NodeListOf<HTMLElement>;
      tds[2].click();
      fixture.detectChanges();
      expect((component as unknown as { editingCell: unknown }).editingCell).toBeNull();
    });

    it('emits cellChange on blur and clears editingCell', () => {
      const emitted: IzCellChangeEvent[] = [];
      component.cellChange.subscribe((e: IzCellChangeEvent) => emitted.push(e));

      const firstTd = fixture.nativeElement.querySelector('.iz-edit-table__td') as HTMLElement;
      firstTd.click();
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('.iz-edit-input') as HTMLInputElement;
      input.value = 'Alicia';
      input.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(emitted[0]).toEqual({ rowIndex: 0, key: 'name', value: 'Alicia' });
      expect((component as unknown as { editingCell: unknown }).editingCell).toBeNull();
    });
  });

  it('should show empty state when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-edit-table__empty');
    expect(empty).toBeTruthy();
  });
});

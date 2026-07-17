import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzResizableTableComponent, IzResizableColumn } from './iz-resizable-table.component';

const COLUMNS: IzResizableColumn[] = [
  { key: 'name', label: 'Name', width: 200 },
  { key: 'email', label: 'Email', width: 250 },
  { key: 'role', label: 'Role', width: 150 },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { name: 'Bob', email: 'bob@example.com', role: 'Editor' },
];

describe('IzResizableTableComponent', () => {
  let fixture: ComponentFixture<IzResizableTableComponent>;
  let component: IzResizableTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzResizableTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzResizableTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialise colWidths from columns on ngOnChanges', () => {
    expect(component['colWidths']).toEqual([200, 250, 150]);
  });

  it('should render one resize handle per column', () => {
    const handles = fixture.nativeElement.querySelectorAll('.iz-resize-handle');
    expect(handles.length).toBe(COLUMNS.length);
  });

  it('should set resizing state on mousedown', () => {
    const handle = fixture.nativeElement.querySelector('.iz-resize-handle') as HTMLElement;
    const event = new MouseEvent('mousedown', { clientX: 100, bubbles: true });
    handle.dispatchEvent(event);
    fixture.detectChanges();

    expect(component['resizing']).toEqual({
      index: 0,
      startX: 100,
      startWidth: 200,
    });
  });

  it('should update colWidth on document mousemove', () => {
    // Start resize
    component['resizing'] = { index: 0, startX: 100, startWidth: 200 };

    const moveEvent = new MouseEvent('mousemove', { clientX: 150, bubbles: true });
    document.dispatchEvent(moveEvent);
    fixture.detectChanges();

    expect(component['colWidths'][0]).toBe(250); // 200 + (150 - 100)
  });

  it('should enforce minimum width of 60px on mousemove', () => {
    component['resizing'] = { index: 0, startX: 100, startWidth: 200 };

    const moveEvent = new MouseEvent('mousemove', { clientX: -500, bubbles: true });
    document.dispatchEvent(moveEvent);
    fixture.detectChanges();

    expect(component['colWidths'][0]).toBe(60);
  });

  it('should clear resizing state on mouseup', () => {
    component['resizing'] = { index: 0, startX: 100, startWidth: 200 };

    document.dispatchEvent(new MouseEvent('mouseup'));
    fixture.detectChanges();

    expect(component['resizing']).toBeNull();
  });

  it('should render the correct number of rows', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-resize-table__row');
    expect(rows.length).toBe(ROWS.length);
  });

  it('should show empty state when rows is empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.detectChanges();

    const empty = fixture.nativeElement.querySelector('.iz-resize-table__empty');
    expect(empty).toBeTruthy();
  });
});

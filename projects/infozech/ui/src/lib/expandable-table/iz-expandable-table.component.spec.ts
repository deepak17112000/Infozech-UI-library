import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzExpandableTableComponent, IzTableColumn } from './iz-expandable-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
];

const ROWS: Record<string, unknown>[] = [
  { id: 1, name: 'Alice', role: 'Admin', details: 'Lead admin since 2020' },
  { id: 2, name: 'Bob', role: 'Editor', details: 'Content specialist' },
];

describe('IzExpandableTableComponent', () => {
  let fixture: ComponentFixture<IzExpandableTableComponent>;
  let component: IzExpandableTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzExpandableTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzExpandableTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', ROWS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render one toggle button per row', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.iz-exp-table__toggle-btn');
    expect(buttons.length).toBe(ROWS.length);
  });

  it('should not show detail row before any toggle', () => {
    const detailRows = fixture.nativeElement.querySelectorAll('.iz-exp-row');
    expect(detailRows.length).toBe(0);
  });

  it('should show detail row after clicking toggle', () => {
    const btn = fixture.nativeElement.querySelector('.iz-exp-table__toggle-btn') as HTMLElement;
    btn.click();
    fixture.detectChanges();

    const detailRows = fixture.nativeElement.querySelectorAll('.iz-exp-row');
    expect(detailRows.length).toBe(1);
  });

  it('should display the details text in the expanded row', () => {
    const btn = fixture.nativeElement.querySelector('.iz-exp-table__toggle-btn') as HTMLElement;
    btn.click();
    fixture.detectChanges();

    const content = fixture.nativeElement.querySelector('.iz-exp-row__content') as HTMLElement;
    expect(content!.textContent!.trim()).toBe('Lead admin since 2020');
  });

  it('should collapse row when toggled a second time', () => {
    const btn = fixture.nativeElement.querySelector('.iz-exp-table__toggle-btn') as HTMLElement;
    btn.click();
    fixture.detectChanges();
    btn.click();
    fixture.detectChanges();

    const detailRows = fixture.nativeElement.querySelectorAll('.iz-exp-row');
    expect(detailRows.length).toBe(0);
  });

  it('should show aria-expanded=true on toggle button when expanded', () => {
    const btn = fixture.nativeElement.querySelector('.iz-exp-table__toggle-btn') as HTMLElement;
    btn.click();
    fixture.detectChanges();

    expect(btn.getAttribute('aria-expanded')).toBe('true');
  });

  it('should expand multiple rows independently', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.iz-exp-table__toggle-btn') as NodeListOf<HTMLElement>;
    buttons[0].click();
    buttons[1].click();
    fixture.detectChanges();

    const detailRows = fixture.nativeElement.querySelectorAll('.iz-exp-row');
    expect(detailRows.length).toBe(2);
  });

  it('should show fallback "Row details" when details key is absent', () => {
    fixture.componentRef.setInput('rows', [{ id: 3, name: 'Carol', role: 'Viewer' }]);
    fixture.detectChanges();

    const btn = fixture.nativeElement.querySelector('.iz-exp-table__toggle-btn') as HTMLElement;
    btn.click();
    fixture.detectChanges();

    const content = fixture.nativeElement.querySelector('.iz-exp-row__content') as HTMLElement;
    expect(content!.textContent!.trim()).toBe('Row details');
  });
});

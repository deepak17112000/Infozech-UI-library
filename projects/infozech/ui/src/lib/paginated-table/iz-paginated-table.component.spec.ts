import { ChangeDetectionStrategy } from '@angular/core';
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
    })
      .overrideComponent(IzPaginatedTableComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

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

  it('should advance to page 2 when next is clicked', () => {
    const nextBtn = fixture.nativeElement.querySelectorAll('.iz-pag-table__btn')[1] as HTMLElement;
    nextBtn.click();
    fixture.detectChanges();

    expect(component['page']).toBe(2);
    expect(component.pagedRows[0]['name']).toBe('Row 6');
  });

  it('should go back to page 1 when prev is clicked after advancing', () => {
    const [prevBtn, nextBtn] = fixture.nativeElement.querySelectorAll('.iz-pag-table__btn') as NodeListOf<HTMLElement>;
    nextBtn.click();
    fixture.detectChanges();
    prevBtn.click();
    fixture.detectChanges();

    expect(component['page']).toBe(1);
  });

  it('should disable prev button on page 1', () => {
    const prevBtn = fixture.nativeElement.querySelector('.iz-pag-table__btn') as HTMLButtonElement;
    expect(prevBtn.disabled).toBeTrue();
  });

  it('should disable next button on last page', () => {
    component['page'] = 3;
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('.iz-pag-table__btn') as NodeListOf<HTMLButtonElement>;
    expect(buttons[1].disabled).toBeTrue();
  });

  it('should show Page 1 of 3 info text', () => {
    const info = fixture.nativeElement.querySelector('.iz-pag-table__info') as HTMLElement;
    expect(info!.textContent!.trim()).toBe('Page 1 of 3');
  });

  it('should show pagedRows for page 3 (last page may have fewer rows)', () => {
    component['page'] = 3;
    fixture.detectChanges();

    expect(component.pagedRows.length).toBe(5);
    expect(component.pagedRows[0]['name']).toBe('Row 11');
  });

  it('should handle totalPages of 1 when rows < pageSize', () => {
    fixture.componentRef.setInput('rows', makeRows(3));
    fixture.detectChanges();

    expect(component.totalPages).toBe(1);
  });
});

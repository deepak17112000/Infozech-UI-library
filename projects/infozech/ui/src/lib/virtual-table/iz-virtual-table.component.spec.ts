import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzVirtualTableComponent, IzTableColumn } from './iz-virtual-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
];

function makeRows(count: number): Record<string, unknown>[] {
  return Array.from({ length: count }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }));
}

describe('IzVirtualTableComponent', () => {
  let fixture: ComponentFixture<IzVirtualTableComponent>;
  let component: IzVirtualTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzVirtualTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzVirtualTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', COLUMNS);
    fixture.componentRef.setInput('rows', makeRows(1000));
    fixture.componentRef.setInput('rowHeight', 40);
    fixture.componentRef.setInput('visibleRows', 10);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return startIndex 0 when scrollTop is 0', () => {
    component['scrollTop'] = 0;
    expect(component.startIndex).toBe(0);
  });

  it('should return correct startIndex after scroll', () => {
    component['scrollTop'] = 200; // 200 / 40 = 5
    expect(component.startIndex).toBe(5);
  });

  it('should return endIndex = startIndex + visibleRows + 1', () => {
    component['scrollTop'] = 0;
    expect(component.endIndex).toBe(11); // 0 + 10 + 1
  });

  it('should clamp endIndex to rows.length', () => {
    fixture.componentRef.setInput('rows', makeRows(8));
    component['scrollTop'] = 0;
    expect(component.endIndex).toBe(8);
  });

  it('should return visibleData slice matching startIndex..endIndex', () => {
    component['scrollTop'] = 0;
    const data = component.visibleData;
    expect(data.length).toBe(11);
    expect(data[0]['id']).toBe(1);
  });

  it('should return correct totalHeight', () => {
    expect(component.totalHeight).toBe('40000px'); // 1000 * 40
  });

  it('should return correct offsetTop', () => {
    component['scrollTop'] = 200;
    expect(component.offsetTop).toBe('200px'); // startIndex=5 * 40=200
  });

  it('should return correct viewportHeight', () => {
    expect(component.viewportHeight).toBe('400px'); // 10 * 40
  });

  it('should only render visibleRows+1 body rows in DOM initially', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-vtable__row');
    expect(rows.length).toBeLessThanOrEqual(12);
  });
});

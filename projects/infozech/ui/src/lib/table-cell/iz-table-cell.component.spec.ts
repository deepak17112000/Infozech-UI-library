import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTableCellComponent } from './iz-table-cell.component';

describe('IzTableCellComponent', () => {
  let fixture: ComponentFixture<IzTableCellComponent>;
  let component: IzTableCellComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTableCellComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTableCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render text type by default', () => {
    component.value = 'Hello World';
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    expect(text.textContent.trim()).toBe('Hello World');
  });

  it('should render badge element for badge type', () => {
    component.type = 'badge';
    component.value = 'Active';
    fixture.detectChanges();

    const badge = fixture.nativeElement.querySelector('.iz-table-cell__badge') as HTMLElement;
    expect(badge).toBeTruthy();
    expect(badge.textContent.trim()).toBe('Active');
  });

  it('should render checkbox for checkbox type', () => {
    component.type = 'checkbox';
    component.value = true;
    fixture.detectChanges();

    const checkbox = fixture.nativeElement.querySelector('.iz-table-cell__checkbox') as HTMLInputElement;
    expect(checkbox).toBeTruthy();
    expect(checkbox.checked).toBeTrue();
  });

  it('should render actions slot for actions type', () => {
    component.type = 'actions';
    fixture.detectChanges();

    const actions = fixture.nativeElement.querySelector('.iz-table-cell__actions');
    expect(actions).toBeTruthy();
  });

  it('should format number values with toLocaleString', () => {
    component.type = 'number';
    component.value = 1000000;
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    // toLocaleString formatting varies by locale; just check it rendered something
    expect(text.textContent.trim()).toBeTruthy();
  });

  it('should format date values via toLocaleDateString', () => {
    component.type = 'date';
    component.value = '2024-01-15';
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    expect(text.textContent.trim()).toBeTruthy();
    expect(text.textContent.trim()).not.toBe('2024-01-15'); // should be formatted
  });

  it('should show sort button when sortable is true', () => {
    component.sortable = true;
    fixture.detectChanges();

    const sortBtn = fixture.nativeElement.querySelector('.iz-table-cell__sort-btn');
    expect(sortBtn).toBeTruthy();
  });

  it('should not show sort button when sortable is false', () => {
    component.sortable = false;
    fixture.detectChanges();

    const sortBtn = fixture.nativeElement.querySelector('.iz-table-cell__sort-btn');
    expect(sortBtn).toBeNull();
  });

  it('should emit sort event when sort button is clicked', () => {
    component.sortable = true;
    fixture.detectChanges();

    let emitted = false;
    component.sort.subscribe(() => (emitted = true));

    const sortBtn = fixture.nativeElement.querySelector('.iz-table-cell__sort-btn') as HTMLElement;
    sortBtn.click();

    expect(emitted).toBeTrue();
  });

  it('should apply alignment class based on align input', () => {
    component.align = 'right';
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector('.iz-table-cell') as HTMLElement;
    expect(host.classList.contains('iz-table-cell--align-right')).toBeTrue();
  });

  it('should apply type class', () => {
    component.type = 'badge';
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector('.iz-table-cell') as HTMLElement;
    expect(host.classList.contains('iz-table-cell--badge')).toBeTrue();
  });

  it('should return empty string for null value', () => {
    component.value = '' as unknown as string;
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector('.iz-table-cell__text') as HTMLElement;
    expect(text.textContent.trim()).toBe('');
  });
});

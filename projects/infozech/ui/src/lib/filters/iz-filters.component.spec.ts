import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzFiltersComponent, IzFilter } from './iz-filters.component';

const MOCK_FILTERS: IzFilter[] = [
  { id: 'name', label: 'Name', type: 'text', value: '' },
  {
    id: 'status',
    label: 'Status',
    type: 'select',
    value: '',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
    ],
  },
];

describe('IzFiltersComponent', () => {
  let component: IzFiltersComponent;
  let fixture: ComponentFixture<IzFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzFiltersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzFiltersComponent);
    component = fixture.componentInstance;
    component.filters = MOCK_FILTERS;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of filter fields', () => {
    const fields = fixture.nativeElement.querySelectorAll('.iz-filters__field');
    expect(fields.length).toBe(2);
  });

  it('should render a text input for text type filter', () => {
    const input = fixture.nativeElement.querySelector('#flt-name');
    expect(input.tagName.toLowerCase()).toBe('input');
    expect(input.getAttribute('type')).toBe('text');
  });

  it('should render a select for select type filter', () => {
    const select = fixture.nativeElement.querySelector('#flt-status');
    expect(select.tagName.toLowerCase()).toBe('select');
  });

  it('should emit filterChange on text input', () => {
    const emitSpy = jasmine.createSpy('filterChange');
    component.filterChange.subscribe(emitSpy);

    const input: HTMLInputElement = fixture.nativeElement.querySelector('#flt-name');
    input.value = 'John';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(emitSpy).toHaveBeenCalledTimes(1);
    const emitted: IzFilter[] = emitSpy.calls.mostRecent().args[0];
    expect(emitted.find((f) => f.id === 'name')?.value).toBe('John');
  });

  it('should emit filterChange on select change', () => {
    const emitSpy = jasmine.createSpy('filterChange');
    component.filterChange.subscribe(emitSpy);

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('#flt-status');
    select.value = 'active';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(emitSpy).toHaveBeenCalledTimes(1);
    const emitted: IzFilter[] = emitSpy.calls.mostRecent().args[0];
    expect(emitted.find((f) => f.id === 'status')?.value).toBe('active');
  });

  it('should emit reset event on reset button click', () => {
    const resetSpy = jasmine.createSpy('reset');
    component.reset.subscribe(resetSpy);

    const resetBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.iz-filters__reset');
    resetBtn.click();

    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  it('should hide reset button when showReset is false', () => {
    component.showReset = false;
    fixture.detectChanges();
    const resetBtn = fixture.nativeElement.querySelector('.iz-filters__reset');
    expect(resetBtn).toBeNull();
  });

  it('should render a date input for date type filter', () => {
    component.filters = [{ id: 'date', label: 'Date', type: 'date', value: '' }];
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('#flt-date');
    expect(input.getAttribute('type')).toBe('date');
  });
});

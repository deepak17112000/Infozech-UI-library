import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzFiltersComponent, IzFilter, IzFilterChip, IzFilterView } from './iz-filters.component';

const MOCK_FILTERS: IzFilter[] = [
  { id: 'name', label: 'Name', type: 'text', value: '' },
  { id: 'status', label: 'Status', type: 'select', value: '', options: [{ label: 'Active', value: 'active' }] },
  { id: 'stage', label: 'Stage', type: 'select', value: '', section: 'additional', options: [{ label: 'A', value: 'a' }] },
];

describe('IzFiltersComponent', () => {
  let component: IzFiltersComponent;
  let fixture: ComponentFixture<IzFiltersComponent>;
  let el: HTMLElement;

  const btn = (text: string) =>
    Array.from(el.querySelectorAll('button')).find(b => b.textContent?.includes(text)) as HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzFiltersComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzFiltersComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement as HTMLElement;
    fixture.componentRef.setInput('filters', MOCK_FILTERS);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  // ── Drawer (default type) ──────────────────────────────────────
  it('defaults to the drawer type and renders the title', () => {
    expect(el.querySelector('.iz-filters--drawer')).not.toBeNull();
    expect(el.querySelector('.iz-filters__title')?.textContent?.trim()).toBe('Filters');
  });

  it('reuses form components for fields (iz-text-input / iz-select)', () => {
    expect(el.querySelectorAll('iz-text-input').length).toBe(1);
    expect(el.querySelectorAll('iz-select').length).toBe(2); // status (primary) + stage (additional)
    expect(el.querySelectorAll('.iz-filters__field').length).toBe(3);
  });

  it('splits fields into Primary and Additional sections', () => {
    expect(el.querySelectorAll('.iz-filters__section-toggle').length).toBe(2);
  });

  it('collapses the primary section when its toggle is clicked', () => {
    el.querySelector<HTMLButtonElement>('.iz-filters__section-toggle')!.click();
    fixture.detectChanges();
    // primary had 2 fields; only the additional field (1) remains
    expect(el.querySelectorAll('.iz-filters__field').length).toBe(1);
  });

  it('emits apply / save / savedFiltersClick / closed', () => {
    const apply = jasmine.createSpy(), save = jasmine.createSpy(),
          saved = jasmine.createSpy(), closed = jasmine.createSpy();
    component.apply.subscribe(apply);
    component.save.subscribe(save);
    component.savedFiltersClick.subscribe(saved);
    component.closed.subscribe(closed);
    btn('Apply Filter').click();
    btn('Save Filter').click();
    btn('Saved Filters').click();
    el.querySelector<HTMLButtonElement>('.iz-filters__header-actions iz-button:last-of-type button')!.click();
    expect(apply).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledTimes(1);
    expect(saved).toHaveBeenCalledTimes(1);
    expect(closed).toHaveBeenCalledTimes(1);
  });

  it('Clear All blanks every value and emits clearAll + filterChange', () => {
    const clear = jasmine.createSpy(), change = jasmine.createSpy();
    component.clearAll.subscribe(clear);
    component.filterChange.subscribe(change);
    btn('Clear All').click();
    expect(clear).toHaveBeenCalledTimes(1);
    expect(clear.calls.mostRecent().args[0].every((f: IzFilter) => f.value === '')).toBeTrue();
    expect(change).toHaveBeenCalledTimes(1);
  });

  it('onVal emits filterChange with the single updated field', () => {
    const change = jasmine.createSpy();
    component.filterChange.subscribe(change);
    (component as unknown as { onVal(f: IzFilter, v: string): void }).onVal(MOCK_FILTERS[0], 'abc');
    expect(change.calls.mostRecent().args[0].find((f: IzFilter) => f.id === 'name')?.value).toBe('abc');
  });

  // ── Bar type ───────────────────────────────────────────────────
  it('renders the bar type with chips, filter trigger, views and sync', () => {
    const chips: IzFilterChip[] = [{ id: 'a', label: 'Open' }, { id: 'b', label: 'In Progress' }];
    const views: IzFilterView[] = [{ label: 'List', value: 'list' }, { label: 'Grid', value: 'grid' }];
    fixture.componentRef.setInput('type', 'bar');
    fixture.componentRef.setInput('chips', chips);
    fixture.componentRef.setInput('views', views);
    fixture.componentRef.setInput('showSync', true);
    fixture.detectChanges();

    expect(el.querySelector('.iz-filters--bar')).not.toBeNull();
    expect(el.querySelector('.iz-filters--drawer')).toBeNull();
    expect(el.querySelectorAll('iz-tag').length).toBe(2);
    expect(el.querySelector('iz-button-group')).not.toBeNull();
    expect(el.querySelector('iz-toggle')).not.toBeNull();
  });

  it('emits filterClick when the bar Filter trigger is clicked', () => {
    fixture.componentRef.setInput('type', 'bar');
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.filterClick.subscribe(spy);
    btn('Filter').click();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

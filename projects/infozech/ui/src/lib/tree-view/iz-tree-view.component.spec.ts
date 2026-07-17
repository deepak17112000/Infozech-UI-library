import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTreeViewComponent, TreeNode } from './iz-tree-view.component';

const MOCK_TREE: TreeNode[] = [
  {
    id: 'root1',
    label: 'Documents',
    children: [
      { id: 'child1', label: 'Resume.pdf' },
      { id: 'child2', label: 'Cover Letter.docx', disabled: true },
    ],
  },
  {
    id: 'root2',
    label: 'Images',
    children: [
      { id: 'child3', label: 'photo.jpg' },
    ],
  },
  { id: 'leaf1', label: 'Notes.txt' },
];

describe('IzTreeViewComponent', () => {
  let component: IzTreeViewComponent;
  let fixture: ComponentFixture<IzTreeViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTreeViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTreeViewComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('nodes', MOCK_TREE);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render top-level nodes', () => {
    const rows = fixture.nativeElement.querySelectorAll('.iz-tree__row');
    // Top-level nodes visible initially (children collapsed)
    expect(rows.length).toBe(3);
  });

  it('should emit selectedChange when a leaf node is clicked', () => {
    const spy = jasmine.createSpy('selectedChange');
    component.selectedChange.subscribe(spy);
    fixture.detectChanges();

    // Click the leaf node "Notes.txt" (id: leaf1)
    const rows: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.iz-tree__row');
    rows[2].click();
    expect(spy).toHaveBeenCalledWith('leaf1');
  });

  it('should emit expandedChange when a parent node is toggled', () => {
    const spy = jasmine.createSpy('expandedChange');
    component.expandedChange.subscribe(spy);

    const toggleBtns: NodeListOf<HTMLButtonElement> = fixture.nativeElement.querySelectorAll('.iz-tree__toggle');
    toggleBtns[0].click();
    expect(spy).toHaveBeenCalled();
  });

  it('should show children when parent is expanded', () => {
    fixture.componentRef.setInput('expandedIds', ['root1']);
    fixture.detectChanges();
    const children = fixture.nativeElement.querySelectorAll('.iz-tree__children');
    expect(children.length).toBeGreaterThan(0);
  });

  it('should apply selected class to the selected node', () => {
    fixture.componentRef.setInput('selectedId', 'leaf1');
    fixture.detectChanges();
    const selectedRows = fixture.nativeElement.querySelectorAll('.iz-tree__row--selected');
    expect(selectedRows.length).toBe(1);
  });

  it('should mark disabled nodes with disabled class', () => {
    fixture.componentRef.setInput('expandedIds', ['root1']);
    fixture.detectChanges();
    const disabledItems = fixture.nativeElement.querySelectorAll('.iz-tree__item--disabled');
    expect(disabledItems.length).toBe(1);
  });

  it('should not emit selectedChange for disabled node', () => {
    const spy = jasmine.createSpy('selectedChange');
    component.selectedChange.subscribe(spy);
    fixture.componentRef.setInput('expandedIds', ['root1']);
    fixture.detectChanges();

    const disabledRows: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.iz-tree__row--disabled');
    if (disabledRows.length > 0) {
      disabledRows[0].click();
      expect(spy).not.toHaveBeenCalled();
    }
  });

  it('should rotate chevron for expanded nodes', () => {
    fixture.componentRef.setInput('expandedIds', ['root1']);
    fixture.detectChanges();
    const openChevron = fixture.nativeElement.querySelector('.iz-tree__chevron--open');
    expect(openChevron).toBeTruthy();
  });
});

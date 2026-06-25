import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPaginationComponent } from './iz-pagination.component';

describe('IzPaginationComponent', () => {
  let component: IzPaginationComponent;
  let fixture: ComponentFixture<IzPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzPaginationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzPaginationComponent);
    component = fixture.componentInstance;
    component.total = 100;
    component.pageSize = 10;
    component.page = 1;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should compute totalPages correctly', () => {
    component.total = 100;
    component.pageSize = 10;
    expect(component.totalPages).toBe(10);
  });

  it('should compute from correctly on first page', () => {
    component.page = 1;
    component.pageSize = 10;
    component.total = 100;
    expect(component.from).toBe(1);
  });

  it('should compute to correctly on first page', () => {
    component.page = 1;
    component.pageSize = 10;
    component.total = 100;
    expect(component.to).toBe(10);
  });

  it('should compute to correctly on last page with partial data', () => {
    component.page = 5;
    component.pageSize = 10;
    component.total = 45;
    expect(component.to).toBe(45);
  });

  it('should emit pageChange when a page button is clicked', () => {
    const spy = jasmine.createSpy('pageChange');
    component.pageChange.subscribe(spy);
    component.total = 100;
    component.page = 1;
    fixture.detectChanges();

    const pageButtons = fixture.nativeElement.querySelectorAll(
      '.iz-pagination__btn--page'
    );
    // Click the second page button (page 2)
    pageButtons[1].click();
    expect(spy).toHaveBeenCalledWith(2);
  });

  it('should emit pageChange when next button is clicked', () => {
    const spy = jasmine.createSpy('pageChange');
    component.pageChange.subscribe(spy);
    component.page = 3;
    fixture.detectChanges();

    const navBtns = fixture.nativeElement.querySelectorAll(
      '.iz-pagination__btn--nav'
    );
    navBtns[1].click(); // next button
    expect(spy).toHaveBeenCalledWith(4);
  });

  it('should emit pageChange when prev button is clicked', () => {
    const spy = jasmine.createSpy('pageChange');
    component.pageChange.subscribe(spy);
    component.page = 3;
    fixture.detectChanges();

    const navBtns = fixture.nativeElement.querySelectorAll(
      '.iz-pagination__btn--nav'
    );
    navBtns[0].click(); // prev button
    expect(spy).toHaveBeenCalledWith(2);
  });

  it('should disable prev button on first page', () => {
    component.page = 1;
    fixture.detectChanges();
    const navBtns = fixture.nativeElement.querySelectorAll(
      '.iz-pagination__btn--nav'
    );
    expect(navBtns[0].disabled).toBeTrue();
  });

  it('should disable next button on last page', () => {
    component.page = 10;
    component.total = 100;
    component.pageSize = 10;
    fixture.detectChanges();
    const navBtns = fixture.nativeElement.querySelectorAll(
      '.iz-pagination__btn--nav'
    );
    expect(navBtns[1].disabled).toBeTrue();
  });

  it('should not emit pageChange when clicking the current active page', () => {
    const spy = jasmine.createSpy('pageChange');
    component.pageChange.subscribe(spy);
    component.page = 1;
    fixture.detectChanges();

    component.changePage(1);
    expect(spy).not.toHaveBeenCalled();
  });

  it('should show ellipsis for large page counts', () => {
    component.total = 1000;
    component.pageSize = 10;
    component.page = 5;
    const pages = component.pages;
    expect(pages).toContain(-1);
  });

  it('should always include first and last page in pages array', () => {
    component.total = 1000;
    component.pageSize = 10;
    component.page = 50;
    const pages = component.pages;
    expect(pages[0]).toBe(1);
    expect(pages[pages.length - 1]).toBe(100);
  });

  it('should show summary text', () => {
    component.page = 1;
    component.pageSize = 10;
    component.total = 100;
    fixture.detectChanges();
    const summary = fixture.nativeElement.querySelector('.iz-pagination__summary');
    expect(summary.textContent).toContain('100');
  });
});

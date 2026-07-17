import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSkeletonTableComponent } from './iz-skeleton-table.component';

describe('IzSkeletonTableComponent', () => {
  let fixture: ComponentFixture<IzSkeletonTableComponent>;
  let component: IzSkeletonTableComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSkeletonTableComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSkeletonTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('rows', 3);
    fixture.componentRef.setInput('columns', 4);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders correct row count', () => {
    expect(fixture.nativeElement.querySelectorAll('.iz-sk-table__row').length).toBe(3);
  });
  it('renders correct column count in header', () => {
    expect(fixture.nativeElement.querySelectorAll('.iz-sk-table__th').length).toBe(4);
  });
});

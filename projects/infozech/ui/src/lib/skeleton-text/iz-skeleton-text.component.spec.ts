import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSkeletonTextComponent } from './iz-skeleton-text.component';

describe('IzSkeletonTextComponent', () => {
  let fixture: ComponentFixture<IzSkeletonTextComponent>;
  let component: IzSkeletonTextComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSkeletonTextComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders correct number of lines', () => {
    fixture.componentRef.setInput('lineCount', 4);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.iz-skeleton-text__line').length).toBe(4);
  });

  it('last line has custom width', () => {
    fixture.componentRef.setInput('lineCount', 2);
    fixture.componentRef.setInput('lastLineWidth', '50%');
    fixture.detectChanges();
    const lines: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.iz-skeleton-text__line');
    expect(lines[1].style.width).toBe('50%');
  });
});

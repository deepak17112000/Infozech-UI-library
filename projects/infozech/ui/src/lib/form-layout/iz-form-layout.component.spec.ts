import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzFormLayoutComponent } from './iz-form-layout.component';

describe('IzFormLayoutComponent', () => {
  let fixture: ComponentFixture<IzFormLayoutComponent>;
  let component: IzFormLayoutComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzFormLayoutComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzFormLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders title when provided', () => {
    component.title = 'User Details';
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout__title')?.textContent).toContain('User Details');
  });

  it('applies grid class for grid variant', () => {
    component.variant = 'grid';
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout--grid')).toBeTruthy();
  });

  it('applies compact class when compact=true', () => {
    component.compact = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout--compact')).toBeTruthy();
  });
});

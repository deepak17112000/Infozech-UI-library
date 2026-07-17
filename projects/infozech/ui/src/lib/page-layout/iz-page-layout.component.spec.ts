import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPageLayoutComponent } from './iz-page-layout.component';

describe('IzPageLayoutComponent', () => {
  let fixture: ComponentFixture<IzPageLayoutComponent>;
  let component: IzPageLayoutComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzPageLayoutComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzPageLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('defaults to default variant', () => expect(fixture.nativeElement.querySelector('.iz-page-layout--default')).toBeTruthy());
  it('applies sidebar-left class', () => {
    fixture.componentRef.setInput('variant', 'sidebar-left');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-page-layout--sidebar-left')).toBeTruthy();
  });
  it('renders sidebar slot for sidebar variants', () => {
    fixture.componentRef.setInput('variant', 'sidebar-left');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-page-layout__sidebar')).toBeTruthy();
  });
});

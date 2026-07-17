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
    fixture.componentRef.setInput('title', 'User Details');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout__title')?.textContent).toContain('User Details');
  });

  it('applies grid class for grid variant', () => {
    fixture.componentRef.setInput('variant', 'grid');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout--grid')).toBeTruthy();
  });

  it('applies compact class when compact=true', () => {
    fixture.componentRef.setInput('compact', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout--compact')).toBeTruthy();
  });

  it('renders the assignee/meta text in the header', () => {
    fixture.componentRef.setInput('title', 'Civil Feasibility');
    fixture.componentRef.setInput('meta', 'Assignee: design.user@infozech.com');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-form-layout__meta')?.textContent)
      .toContain('design.user@infozech.com');
  });

  it('renders an accordion toggle when collapsible and hides fields when collapsed', () => {
    fixture.componentRef.setInput('title', 'Section');
    fixture.componentRef.setInput('collapsible', true);
    fixture.detectChanges();
    const toggle = fixture.nativeElement.querySelector('.iz-form-layout__toggle') as HTMLButtonElement;
    expect(toggle).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.iz-form-layout__fields')).not.toBeNull();

    toggle.click();
    fixture.detectChanges();
    expect(component.collapsed()).toBeTrue();
    expect(fixture.nativeElement.querySelector('.iz-form-layout__fields')).toBeNull();
  });
});

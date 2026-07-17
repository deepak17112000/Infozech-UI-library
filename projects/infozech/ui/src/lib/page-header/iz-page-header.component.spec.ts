import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPageHeaderComponent } from './iz-page-header.component';

describe('IzPageHeaderComponent', () => {
  let fixture: ComponentFixture<IzPageHeaderComponent>;
  let component: IzPageHeaderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzPageHeaderComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzPageHeaderComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Dashboard');
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders title', () => expect(fixture.nativeElement.querySelector('.iz-page-header__title')?.textContent?.trim()).toBe('Dashboard'));
  it('shows back button when backLabel provided', () => {
    fixture.componentRef.setInput('backLabel', 'Projects');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-page-header__back')).toBeTruthy();
  });
  it('emits back on back button click', () => {
    fixture.componentRef.setInput('backLabel', 'Projects');
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.back.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-page-header__back').click();
    expect(spy).toHaveBeenCalled();
  });
  it('applies bordered class by default', () => expect(fixture.nativeElement.querySelector('.iz-page-header--bordered')).toBeTruthy());
});

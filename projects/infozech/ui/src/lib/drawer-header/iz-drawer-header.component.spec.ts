import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzDrawerHeaderComponent } from './iz-drawer-header.component';

describe('IzDrawerHeaderComponent', () => {
  let fixture: ComponentFixture<IzDrawerHeaderComponent>;
  let component: IzDrawerHeaderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzDrawerHeaderComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzDrawerHeaderComponent);
    component = fixture.componentInstance;
    component.title = 'Edit User';
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders title', () => expect(fixture.nativeElement.querySelector('.iz-drawer-header__title')?.textContent).toContain('Edit User'));
  it('emits closed on close button', () => {
    const spy = jasmine.createSpy();
    component.closed.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-drawer-header__close').click();
    expect(spy).toHaveBeenCalled();
  });
  it('shows back button when backLabel provided', () => {
    component.backLabel = 'Users';
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-drawer-header__back')).toBeTruthy();
  });
  it('emits back on back button click', () => {
    component.backLabel = 'Users';
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.back.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-drawer-header__back').click();
    expect(spy).toHaveBeenCalled();
  });
});

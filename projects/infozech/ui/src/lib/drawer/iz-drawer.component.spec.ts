import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzDrawerComponent } from './iz-drawer.component';

describe('IzDrawerComponent', () => {
  let fixture: ComponentFixture<IzDrawerComponent>;
  let component: IzDrawerComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzDrawerComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzDrawerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('hides drawer when open=false', () => {
    expect(fixture.nativeElement.querySelector('.iz-drawer-backdrop')).toBeNull();
  });

  it('shows drawer when open=true', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-drawer-backdrop')).toBeTruthy();
  });

  it('emits closed on close button click', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.closed.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-drawer__close').click();
    expect(spy).toHaveBeenCalled();
  });

  it('applies placement class', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('placement', 'left');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-drawer--left')).toBeTruthy();
  });
});

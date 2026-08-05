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

  it('applies size class (Figma width type)', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-drawer--lg')).toBeTruthy();
  });

  it('renders back button and emits back when backLabel set', () => {
    fixture.componentRef.setInput('open', true);
    fixture.componentRef.setInput('backLabel', 'Properties');
    fixture.detectChanges();
    const backBtn = fixture.nativeElement.querySelector('.iz-drawer__back');
    expect(backBtn).toBeTruthy();
    const spy = jasmine.createSpy();
    component.back.subscribe(spy);
    backBtn.click();
    expect(spy).toHaveBeenCalled();
  });

  it('renders the sub-nav row only when hasSubnav is true', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-drawer__subnav')).toBeNull();
    fixture.componentRef.setInput('hasSubnav', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-drawer__subnav')).toBeTruthy();
  });
});

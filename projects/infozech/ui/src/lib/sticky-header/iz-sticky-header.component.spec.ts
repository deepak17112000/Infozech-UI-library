import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzStickyHeaderComponent } from './iz-sticky-header.component';

describe('IzStickyHeaderComponent', () => {
  let fixture: ComponentFixture<IzStickyHeaderComponent>;
  let component: IzStickyHeaderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzStickyHeaderComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzStickyHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('has shadow by default', () => expect(fixture.nativeElement.querySelector('.iz-sticky-header--shadow')).toBeTruthy());
  it('applies bordered class', () => {
    fixture.componentRef.setInput('bordered', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-sticky-header--bordered')).toBeTruthy();
  });
  it('applies offsetTop style', () => {
    fixture.componentRef.setInput('offsetTop', '60px');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-sticky-header').style.top).toBe('60px');
  });
});

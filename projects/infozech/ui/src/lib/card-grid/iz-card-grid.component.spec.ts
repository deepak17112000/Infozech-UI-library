import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCardGridComponent } from './iz-card-grid.component';

describe('IzCardGridComponent', () => {
  let fixture: ComponentFixture<IzCardGridComponent>;
  let component: IzCardGridComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzCardGridComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzCardGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('has iz-card-grid class', () => expect(fixture.nativeElement.querySelector('.iz-card-grid')).toBeTruthy());
  it('sets custom gap', () => {
    fixture.componentRef.setInput('gap', '16px');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-card-grid')!.style.getPropertyValue('--iz-grid-gap')).toBe('16px');
  });
});

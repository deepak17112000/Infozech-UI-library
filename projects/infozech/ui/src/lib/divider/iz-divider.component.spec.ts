import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzDividerComponent } from './iz-divider.component';

describe('IzDividerComponent', () => {
  let fixture: ComponentFixture<IzDividerComponent>;
  let component: IzDividerComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzDividerComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzDividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('defaults to horizontal', () => expect(fixture.nativeElement.querySelector('.iz-divider--horizontal')).toBeTruthy());
  it('applies vertical class', () => {
    fixture.componentRef.setInput('orientation', 'vertical');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-divider--vertical')).toBeTruthy();
  });
  it('applies dashed class', () => {
    fixture.componentRef.setInput('dashed', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-divider--dashed')).toBeTruthy();
  });
  it('renders label text', () => {
    fixture.componentRef.setInput('label', 'OR');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-divider__label')?.textContent?.trim()).toBe('OR');
  });
});

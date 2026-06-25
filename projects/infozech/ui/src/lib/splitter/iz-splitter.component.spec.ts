import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSplitterComponent } from './iz-splitter.component';

describe('IzSplitterComponent', () => {
  let fixture: ComponentFixture<IzSplitterComponent>;
  let component: IzSplitterComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSplitterComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSplitterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders divider', () => expect(fixture.nativeElement.querySelector('.iz-splitter__divider')).toBeTruthy());
  it('keyboard right arrow increases size', () => {
    const divider: HTMLElement = fixture.nativeElement.querySelector('.iz-splitter__divider');
    component['primarySize'] = '50%';
    divider.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(parseFloat(component['primarySize'])).toBe(60);
  });
  it('keyboard left arrow decreases size', () => {
    component['primarySize'] = '50%';
    const divider: HTMLElement = fixture.nativeElement.querySelector('.iz-splitter__divider');
    divider.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    expect(parseFloat(component['primarySize'])).toBe(40);
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzLoadingOverlayComponent } from './iz-loading-overlay.component';

describe('IzLoadingOverlayComponent', () => {
  let fixture: ComponentFixture<IzLoadingOverlayComponent>;
  let component: IzLoadingOverlayComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzLoadingOverlayComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzLoadingOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('hides when loading=false', () => expect(fixture.nativeElement.querySelector('.iz-loading-overlay')).toBeNull());
  it('shows when loading=true', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-loading-overlay')).toBeTruthy();
  });
  it('applies fullscreen class when fullscreen=true', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('fullscreen', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-loading-overlay--fullscreen')).toBeTruthy();
  });
  it('shows label text', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('label', 'Processing...');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-loading-overlay__label')?.textContent).toContain('Processing...');
  });
});

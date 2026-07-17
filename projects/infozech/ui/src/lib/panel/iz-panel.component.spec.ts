import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzPanelComponent } from './iz-panel.component';

describe('IzPanelComponent', () => {
  let fixture: ComponentFixture<IzPanelComponent>;
  let component: IzPanelComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzPanelComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders title', () => {
    fixture.componentRef.setInput('title', 'Settings');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-panel__title')?.textContent?.trim()).toBe('Settings');
  });
  it('renders subtitle', () => {
    fixture.componentRef.setInput('title', 'T'); fixture.componentRef.setInput('subtitle', 'Manage preferences');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-panel__subtitle')?.textContent).toContain('Manage preferences');
  });
  it('applies flat class', () => {
    fixture.componentRef.setInput('flat', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-panel--flat')).toBeTruthy();
  });
});

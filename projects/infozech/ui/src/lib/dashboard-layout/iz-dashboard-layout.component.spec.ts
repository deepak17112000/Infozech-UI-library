import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzDashboardLayoutComponent } from './iz-dashboard-layout.component';

describe('IzDashboardLayoutComponent', () => {
  let fixture: ComponentFixture<IzDashboardLayoutComponent>;
  let component: IzDashboardLayoutComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzDashboardLayoutComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzDashboardLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders sidebar, topbar and main areas', () => {
    expect(fixture.nativeElement.querySelector('.iz-dashboard__sidebar')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.iz-dashboard__topbar')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.iz-dashboard__main')).toBeTruthy();
  });
  it('applies collapsed class when sidebarCollapsed=true', () => {
    fixture.componentRef.setInput('sidebarCollapsed', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-dashboard--sidebar-collapsed')).toBeTruthy();
  });
});

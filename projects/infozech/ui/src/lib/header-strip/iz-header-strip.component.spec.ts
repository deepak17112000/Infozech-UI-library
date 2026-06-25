import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzHeaderStripComponent } from './iz-header-strip.component';

describe('IzHeaderStripComponent', () => {
  let component: IzHeaderStripComponent;
  let fixture: ComponentFixture<IzHeaderStripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzHeaderStripComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzHeaderStripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the title', () => {
    component.title = 'Test Title';
    fixture.detectChanges();
    const titleEl = fixture.nativeElement.querySelector('.iz-header-strip__title');
    expect(titleEl.textContent.trim()).toBe('Test Title');
  });

  it('should not render subtitle when subtitle is empty', () => {
    component.subtitle = '';
    fixture.detectChanges();
    const subtitleEl = fixture.nativeElement.querySelector('.iz-header-strip__subtitle');
    expect(subtitleEl).toBeNull();
  });

  it('should render subtitle when provided', () => {
    component.subtitle = 'Test Subtitle';
    fixture.detectChanges();
    const subtitleEl = fixture.nativeElement.querySelector('.iz-header-strip__subtitle');
    expect(subtitleEl).not.toBeNull();
    expect(subtitleEl.textContent.trim()).toBe('Test Subtitle');
  });

  it('should not apply sticky class by default', () => {
    const hostEl = fixture.nativeElement.querySelector('.iz-header-strip');
    expect(hostEl.classList.contains('iz-header-strip--sticky')).toBeFalse();
  });

  it('should apply sticky class when sticky is true', () => {
    component.sticky = true;
    fixture.detectChanges();
    const hostEl = fixture.nativeElement.querySelector('.iz-header-strip');
    expect(hostEl.classList.contains('iz-header-strip--sticky')).toBeTrue();
  });

  it('should have role="banner" on the strip element', () => {
    const hostEl = fixture.nativeElement.querySelector('.iz-header-strip');
    expect(hostEl.getAttribute('role')).toBe('banner');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzLinkButtonComponent } from './iz-link-button.component';

describe('IzLinkButtonComponent', () => {
  let fixture: ComponentFixture<IzLinkButtonComponent>;
  let component: IzLinkButtonComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzLinkButtonComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzLinkButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('renders a button when no href', () => {
    expect(fixture.nativeElement.querySelector('button')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('a')).toBeNull();
  });

  it('renders an anchor when href provided', () => {
    fixture.componentRef.setInput('href', 'https://example.com');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('a').href).toContain('example.com');
  });

  it('adds noopener on target=_blank', () => {
    fixture.componentRef.setInput('href', 'https://example.com');
    fixture.componentRef.setInput('target', '_blank');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a').rel).toContain('noopener');
  });

  it('is disabled when disabled=true', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button').disabled).toBeTrue();
  });
});

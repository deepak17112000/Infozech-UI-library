import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzIconComponent } from './iz-icon.component';

describe('IzIconComponent', () => {
  let fixture: ComponentFixture<IzIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzIconComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzIconComponent);
    fixture.componentRef.setInput('name', 'plus');
    fixture.detectChanges();
  });

  it('should create', () => expect(fixture.componentInstance).toBeTruthy());

  it('renders an svg with the requested size', () => {
    fixture.componentRef.setInput('size', 24);
    fixture.detectChanges();
    const svg = fixture.nativeElement.querySelector('svg');
    expect(svg).toBeTruthy();
    expect(svg.getAttribute('width')).toBe('24');
    expect(svg.getAttribute('height')).toBe('24');
  });

  it('renders path content for a known icon', () => {
    const svg = fixture.nativeElement.querySelector('svg');
    expect(svg.innerHTML).toContain('path');
  });

  it('is aria-hidden without an ariaLabel, and labelled with one', () => {
    let svg = fixture.nativeElement.querySelector('svg');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    fixture.componentRef.setInput('ariaLabel', 'Add');
    fixture.detectChanges();
    svg = fixture.nativeElement.querySelector('svg');
    expect(svg.getAttribute('aria-label')).toBe('Add');
    expect(svg.getAttribute('role')).toBe('img');
  });
});

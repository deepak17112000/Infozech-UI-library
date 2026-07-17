import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzScrollbarComponent } from './iz-scrollbar.component';

describe('IzScrollbarComponent', () => {
  let component: IzScrollbarComponent;
  let fixture: ComponentFixture<IzScrollbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzScrollbarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzScrollbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply maxHeight style when axis is y', () => {
    fixture.componentRef.setInput('maxHeight', '300px');
    fixture.componentRef.setInput('axis', 'y');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.style.maxHeight).toBe('300px');
  });

  it('should apply maxHeight style when axis is both', () => {
    fixture.componentRef.setInput('maxHeight', '500px');
    fixture.componentRef.setInput('axis', 'both');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.style.maxHeight).toBe('500px');
  });

  it('should not apply maxHeight when axis is x', () => {
    fixture.componentRef.setInput('maxHeight', '300px');
    fixture.componentRef.setInput('axis', 'x');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.style.maxHeight).toBe('');
  });

  it('should apply iz-scrollbar--y class by default', () => {
    fixture.componentRef.setInput('axis', 'y');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.classList.contains('iz-scrollbar--y')).toBeTrue();
  });

  it('should apply iz-scrollbar--x class when axis is x', () => {
    fixture.componentRef.setInput('axis', 'x');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.classList.contains('iz-scrollbar--x')).toBeTrue();
  });

  it('should apply iz-scrollbar--both class when axis is both', () => {
    fixture.componentRef.setInput('axis', 'both');
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.classList.contains('iz-scrollbar--both')).toBeTrue();
  });

  it('should have default maxHeight of 400px', () => {
    expect(component.maxHeight()).toBe('400px');
  });

  it('should have default axis of y', () => {
    expect(component.axis()).toBe('y');
  });

  it('should be focusable via tabindex', () => {
    const el = fixture.nativeElement.querySelector('.iz-scrollbar');
    expect(el.getAttribute('tabindex')).toBe('0');
  });
});

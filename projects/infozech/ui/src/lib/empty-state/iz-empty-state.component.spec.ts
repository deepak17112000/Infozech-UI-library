import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzEmptyStateComponent } from './iz-empty-state.component';

describe('IzEmptyStateComponent', () => {
  let fixture: ComponentFixture<IzEmptyStateComponent>;
  let component: IzEmptyStateComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzEmptyStateComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzEmptyStateComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'No results');
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders title', () => expect(fixture.nativeElement.querySelector('.iz-empty__title')?.textContent?.trim()).toBe('No results'));
  it('shows action button when actionLabel provided', () => {
    fixture.componentRef.setInput('actionLabel', 'Add item');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-empty__action')?.textContent?.trim()).toBe('Add item');
  });
  it('emits actionClick on button click', () => {
    fixture.componentRef.setInput('actionLabel', 'Create');
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.actionClick.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-empty__action').click();
    expect(spy).toHaveBeenCalled();
  });
  it('applies compact class', () => {
    fixture.componentRef.setInput('compact', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-empty--compact')).toBeTruthy();
  });
});

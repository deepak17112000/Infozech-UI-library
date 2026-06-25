import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSearchInputComponent } from './iz-search-input.component';

describe('IzSearchInputComponent', () => {
  let fixture: ComponentFixture<IzSearchInputComponent>;
  let component: IzSearchInputComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSearchInputComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSearchInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('shows clear button when value is present', () => {
    component.writeValue('test');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-search__clear')).toBeTruthy();
  });

  it('clears value on clear button click', () => {
    const spy = jasmine.createSpy();
    component.writeValue('test');
    component.registerOnChange(spy);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.iz-search__clear').click();
    expect(spy).toHaveBeenCalledWith('');
  });

  it('emits search on enter', () => {
    const spy = jasmine.createSpy();
    component.search.subscribe(spy);
    component.writeValue('hello');
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(spy).toHaveBeenCalledWith('hello');
  });
});

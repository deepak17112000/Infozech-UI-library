import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzAccordionComponent, IzAccordionItem } from './iz-accordion.component';

const MOCK_ITEMS: IzAccordionItem[] = [
  { id: '1', title: 'Item One', content: 'Content for item one.' },
  { id: '2', title: 'Item Two', subtitle: 'A subtitle', content: 'Content for item two.' },
  { id: '3', title: 'Item Three', content: 'Content for item three.', disabled: true },
];

describe('IzAccordionComponent', () => {
  let component: IzAccordionComponent;
  let fixture: ComponentFixture<IzAccordionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzAccordionComponent],
    })
      .overrideComponent(IzAccordionComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

    fixture = TestBed.createComponent(IzAccordionComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', MOCK_ITEMS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of items', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-accordion__item');
    expect(items.length).toBe(3);
  });

  it('should open an item on toggle', () => {
    expect(component.isOpen('1')).toBeFalse();
    component.toggle('1');
    expect(component.isOpen('1')).toBeTrue();
  });

  it('should close an open item on second toggle', () => {
    component.toggle('1');
    expect(component.isOpen('1')).toBeTrue();
    component.toggle('1');
    expect(component.isOpen('1')).toBeFalse();
  });

  it('should close previously open item when allowMultiple is false', () => {
    fixture.componentRef.setInput('allowMultiple', false);
    fixture.detectChanges();
    component.toggle('1');
    expect(component.isOpen('1')).toBeTrue();
    component.toggle('2');
    expect(component.isOpen('1')).toBeFalse();
    expect(component.isOpen('2')).toBeTrue();
  });

  it('should allow multiple open items when allowMultiple is true', () => {
    fixture.componentRef.setInput('allowMultiple', true);
    fixture.detectChanges();
    component.toggle('1');
    component.toggle('2');
    expect(component.isOpen('1')).toBeTrue();
    expect(component.isOpen('2')).toBeTrue();
  });

  it('should mark disabled items with the disabled class', () => {
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.iz-accordion__item');
    expect(items[2].classList.contains('iz-accordion__item--disabled')).toBeTrue();
  });

  it('should set aria-expanded correctly on trigger button', () => {
    fixture.detectChanges();
    const triggers = fixture.nativeElement.querySelectorAll('.iz-accordion__trigger');
    expect(triggers[0].getAttribute('aria-expanded')).toBe('false');
    component.toggle('1');
    fixture.detectChanges();
    expect(triggers[0].getAttribute('aria-expanded')).toBe('true');
  });

  it('should display subtitle when provided', () => {
    fixture.detectChanges();
    const subtitle = fixture.nativeElement.querySelector('.iz-accordion__subtitle');
    expect(subtitle).toBeTruthy();
    expect(subtitle.textContent.trim()).toBe('A subtitle');
  });
});

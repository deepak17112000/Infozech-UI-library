import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTimelineComponent, TimelineItem } from './iz-timeline.component';

const MOCK_ITEMS: TimelineItem[] = [
  { label: 'Order Placed', date: '2026-01-01', status: 'completed' },
  { label: 'Processing', description: 'Being packed', status: 'active' },
  { label: 'Shipped', status: 'pending' },
  { label: 'Delivered', status: 'pending' },
];

describe('IzTimelineComponent', () => {
  let component: IzTimelineComponent;
  let fixture: ComponentFixture<IzTimelineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTimelineComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzTimelineComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', MOCK_ITEMS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render one item element per timeline item', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-timeline__item');
    expect(items.length).toBe(4);
  });

  it('should default to vertical orientation', () => {
    expect(component.orientation()).toBe('vertical');
    const host = fixture.nativeElement.querySelector('.iz-timeline--vertical');
    expect(host).toBeTruthy();
  });

  it('should apply horizontal class when orientation is horizontal', () => {
    fixture.componentRef.setInput('orientation', 'horizontal');
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('.iz-timeline--horizontal');
    expect(host).toBeTruthy();
  });

  it('should apply status class to each item', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-timeline__item');
    expect(items[0].classList).toContain('iz-timeline__item--completed');
    expect(items[1].classList).toContain('iz-timeline__item--active');
    expect(items[2].classList).toContain('iz-timeline__item--pending');
  });

  it('should display item labels', () => {
    const labels = fixture.nativeElement.querySelectorAll('.iz-timeline__label');
    expect(labels[0].textContent?.trim()).toBe('Order Placed');
    expect(labels[1].textContent?.trim()).toBe('Processing');
  });

  it('should display description when provided', () => {
    const desc = fixture.nativeElement.querySelector('.iz-timeline__description');
    expect(desc).toBeTruthy();
    expect(desc.textContent?.trim()).toBe('Being packed');
  });

  it('should display date when provided', () => {
    const date = fixture.nativeElement.querySelector('.iz-timeline__date');
    expect(date).toBeTruthy();
    expect(date.textContent?.trim()).toBe('2026-01-01');
  });

  it('should not render connector on last item', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-timeline__item');
    const lastItem = items[items.length - 1];
    expect(lastItem.classList).toContain('iz-timeline__item--last');
    const connector = lastItem.querySelector('.iz-timeline__connector');
    expect(connector).toBeNull();
  });

  it('should render SVG check icon for completed status', () => {
    const firstDot = fixture.nativeElement.querySelector('.iz-timeline__item--completed .iz-timeline__dot');
    const svg = firstDot?.querySelector('svg');
    expect(svg).toBeTruthy();
  });
});

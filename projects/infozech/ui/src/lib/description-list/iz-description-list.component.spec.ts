import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzDescriptionListComponent, DescriptionListItem } from './iz-description-list.component';

const MOCK_ITEMS: DescriptionListItem[] = [
  { label: 'Name', value: 'Deepak Sethi' },
  { label: 'Email', value: 'deepak@infozech.com', copyable: true },
  { label: 'Role', value: 'Admin' },
];

describe('IzDescriptionListComponent', () => {
  let component: IzDescriptionListComponent;
  let fixture: ComponentFixture<IzDescriptionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzDescriptionListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzDescriptionListComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', MOCK_ITEMS);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all items', () => {
    const items = fixture.nativeElement.querySelectorAll('.iz-description-list__item');
    expect(items.length).toBe(3);
  });

  it('should display labels and values', () => {
    const labels = fixture.nativeElement.querySelectorAll('.iz-description-list__label');
    const values = fixture.nativeElement.querySelectorAll('.iz-description-list__value-text');
    expect(labels[0].textContent?.trim()).toBe('Name');
    expect(values[0].textContent?.trim()).toBe('Deepak Sethi');
  });

  it('should show copy button only for copyable items', () => {
    const copyBtns = fixture.nativeElement.querySelectorAll('.iz-description-list__copy-btn');
    expect(copyBtns.length).toBe(1);
  });

  it('should apply horizontal layout class by default', () => {
    const dl = fixture.nativeElement.querySelector('.iz-description-list');
    expect(dl.classList).toContain('iz-description-list--horizontal');
  });

  it('should apply vertical layout class when layout is vertical', () => {
    fixture.componentRef.setInput('layout', 'vertical');
    fixture.detectChanges();
    const dl = fixture.nativeElement.querySelector('.iz-description-list');
    expect(dl.classList).toContain('iz-description-list--vertical');
  });

  it('should call clipboard writeText when copy button is clicked', () => {
    spyOn(navigator.clipboard, 'writeText').and.returnValue(Promise.resolve());
    const copyBtn: HTMLButtonElement = fixture.nativeElement.querySelector('.iz-description-list__copy-btn');
    copyBtn.click();
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('deepak@infozech.com');
  });

  it('should set column count via CSS variable', () => {
    fixture.componentRef.setInput('columns', 3);
    fixture.detectChanges();
    const dl = fixture.nativeElement.querySelector('.iz-description-list') as HTMLElement;
    expect(dl.style.getPropertyValue('--iz-dl-columns')).toBe('3');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzButtonGroupComponent } from './iz-button-group.component';

describe('IzButtonGroupComponent', () => {
  let fixture: ComponentFixture<IzButtonGroupComponent>;
  let component: IzButtonGroupComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzButtonGroupComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzButtonGroupComponent);
    component = fixture.componentInstance;
    component.options = [
      { label: 'List', value: 'list' },
      { label: 'Grid', value: 'grid' },
    ];
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('emits valueChange when option selected', () => {
    const spy = jasmine.createSpy();
    component.valueChange.subscribe(spy);
    component.options[1] && (fixture.debugElement.nativeElement.querySelectorAll('button')[1] as HTMLButtonElement).click();
    expect(spy).toHaveBeenCalledWith('grid');
  });

  it('does not re-emit if same option clicked', () => {
    component.value = 'list';
    const spy = jasmine.createSpy();
    component.valueChange.subscribe(spy);
    (fixture.debugElement.nativeElement.querySelectorAll('button')[0] as HTMLButtonElement).click();
    expect(spy).not.toHaveBeenCalled();
  });
});

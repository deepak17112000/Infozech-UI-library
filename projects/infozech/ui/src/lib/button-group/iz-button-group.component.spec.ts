import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzButtonGroupComponent } from './iz-button-group.component';

@Component({
  standalone: true,
  imports: [IzButtonGroupComponent],
  template: `<iz-split-button [options]="opts" />`,
})
class SplitButtonAliasHost {
  opts = [
    { label: 'List', value: 'list' },
    { label: 'Grid', value: 'grid' },
  ];
}

describe('IzButtonGroupComponent', () => {
  let fixture: ComponentFixture<IzButtonGroupComponent>;
  let component: IzButtonGroupComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzButtonGroupComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzButtonGroupComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', [
      { label: 'List', value: 'list' },
      { label: 'Grid', value: 'grid' },
    ]);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('emits valueChange when option selected', () => {
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    component.options()[1] && (fixture.debugElement.nativeElement.querySelectorAll('button')[1] as HTMLButtonElement).click();
    expect(spy).toHaveBeenCalledWith('grid');
  });

  it('does not re-emit if same option clicked', () => {
    fixture.componentRef.setInput('value', 'list');
    fixture.detectChanges();
    const spy = jasmine.createSpy();
    component.value.subscribe(spy);
    (fixture.debugElement.nativeElement.querySelectorAll('button')[0] as HTMLButtonElement).click();
    expect(spy).not.toHaveBeenCalled();
  });

  it('renders via the iz-split-button alias selector (Figma node 9038:22335)', () => {
    const host = TestBed.createComponent(SplitButtonAliasHost);
    host.detectChanges();
    const btns = host.nativeElement.querySelectorAll('.iz-btn-group__btn');
    expect(btns.length).toBe(2);
  });
});

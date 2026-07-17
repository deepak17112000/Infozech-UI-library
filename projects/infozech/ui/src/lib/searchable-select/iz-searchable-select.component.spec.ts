import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSearchableSelectComponent } from './iz-searchable-select.component';

const OPTIONS = [
  { label: 'Angular', value: 'ng' },
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
];

describe('IzSearchableSelectComponent', () => {
  let fixture: ComponentFixture<IzSearchableSelectComponent>;
  let component: IzSearchableSelectComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSearchableSelectComponent] })
      .overrideComponent(IzSearchableSelectComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();
    fixture = TestBed.createComponent(IzSearchableSelectComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', OPTIONS);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('filters options by query', () => {
    component['open'] = true;
    component['query'] = 'ang';
    fixture.detectChanges();
    const opts = fixture.nativeElement.querySelectorAll('.iz-select__option');
    expect(opts.length).toBe(1);
    expect(opts[0].textContent).toContain('Angular');
  });

  it('selects option and emits value', () => {
    const spy = jasmine.createSpy();
    component.registerOnChange(spy);
    component['open'] = true;
    component['query'] = '';
    fixture.detectChanges();
    fixture.nativeElement.querySelectorAll('.iz-select__option')[1].click();
    expect(spy).toHaveBeenCalledWith('react');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { IzFormFieldComponent } from './iz-form-field.component';

@Component({
  standalone: true,
  imports: [IzFormFieldComponent],
  template: `
    <iz-form-field [label]="label" [required]="required" [hint]="hint" [error]="error" [fullWidth]="full">
      <input class="probe" />
    </iz-form-field>
  `,
})
class HostComponent {
  label = 'Site Type';
  required = false;
  hint = '';
  error = '';
  full = false;
}

describe('IzFormFieldComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    el = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('renders the label and projects the control', () => {
    expect(el.querySelector('.iz-form-field__label')?.textContent).toContain('Site Type');
    expect(el.querySelector('.iz-form-field__control .probe')).not.toBeNull();
  });

  it('shows the required marker only when required', () => {
    expect(el.querySelector('.iz-form-field__required')).toBeNull();
    fixture.componentInstance.required = true;
    fixture.detectChanges();
    expect(el.querySelector('.iz-form-field__required')?.textContent?.trim()).toBe('*');
  });

  it('shows hint, and error takes precedence over hint', () => {
    fixture.componentInstance.hint = 'Pick one';
    fixture.detectChanges();
    expect(el.querySelector('.iz-form-field__hint')?.textContent?.trim()).toBe('Pick one');

    fixture.componentInstance.error = 'Required';
    fixture.detectChanges();
    expect(el.querySelector('.iz-form-field__hint')).toBeNull();
    expect(el.querySelector('.iz-form-field__error')?.textContent?.trim()).toBe('Required');
  });

  it('applies the full-width modifier', () => {
    fixture.componentInstance.full = true;
    fixture.detectChanges();
    expect(el.querySelector('.iz-form-field--full')).not.toBeNull();
  });
});

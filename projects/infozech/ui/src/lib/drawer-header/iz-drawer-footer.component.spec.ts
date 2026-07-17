import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { IzDrawerFooterComponent } from './iz-drawer-footer.component';

@Component({
  standalone: true,
  imports: [IzDrawerFooterComponent],
  template: `<iz-drawer-footer [align]="align"><button class="probe">Save</button></iz-drawer-footer>`,
})
class HostComponent {
  align: 'end' | 'start' | 'between' = 'end';
}

describe('IzDrawerFooterComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    el = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('projects its content', () => {
    expect(el.querySelector('.iz-drawer-footer .probe')).not.toBeNull();
  });

  it('defaults to end alignment and applies alignment modifiers', () => {
    const footer = el.querySelector('.iz-drawer-footer')!;
    expect(footer.classList.contains('iz-drawer-footer--start')).toBeFalse();
    fixture.componentInstance.align = 'between';
    fixture.detectChanges();
    expect(footer.classList.contains('iz-drawer-footer--between')).toBeTrue();
  });
});

import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzTooltipComponent } from './iz-tooltip.component';

describe('IzTooltipComponent', () => {
  let component: IzTooltipComponent;
  let fixture: ComponentFixture<IzTooltipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzTooltipComponent],
    })
      .overrideComponent(IzTooltipComponent, { set: { changeDetection: ChangeDetectionStrategy.Default } })
      .compileComponents();

    fixture = TestBed.createComponent(IzTooltipComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('content', 'Tooltip text');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not show bubble by default', () => {
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble).toBeNull();
  });

  it('should show bubble on mouseenter', () => {
    const wrap: HTMLElement = fixture.nativeElement.querySelector('.iz-tooltip-wrap');
    wrap.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble).toBeTruthy();
    expect(bubble.textContent.trim()).toBe('Tooltip text');
  });

  it('should hide bubble on mouseleave', () => {
    const wrap: HTMLElement = fixture.nativeElement.querySelector('.iz-tooltip-wrap');
    wrap.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    wrap.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble).toBeNull();
  });

  it('should show bubble on focusin', () => {
    const wrap: HTMLElement = fixture.nativeElement.querySelector('.iz-tooltip-wrap');
    wrap.dispatchEvent(new FocusEvent('focusin'));
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble).toBeTruthy();
  });

  it('should hide bubble on focusout', () => {
    const wrap: HTMLElement = fixture.nativeElement.querySelector('.iz-tooltip-wrap');
    wrap.dispatchEvent(new FocusEvent('focusin'));
    fixture.detectChanges();
    wrap.dispatchEvent(new FocusEvent('focusout'));
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble).toBeNull();
  });

  it('should not show bubble when disabled is true', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const wrap: HTMLElement = fixture.nativeElement.querySelector('.iz-tooltip-wrap');
    wrap.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble).toBeNull();
  });

  it('should apply placement class', () => {
    fixture.componentRef.setInput('placement', 'bottom');
    fixture.detectChanges();
    component.show();
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble.classList.contains('iz-tooltip__bubble--bottom')).toBeTrue();
  });

  it('should have role=tooltip on bubble', () => {
    component.show();
    fixture.detectChanges();
    const bubble = fixture.nativeElement.querySelector('.iz-tooltip__bubble');
    expect(bubble.getAttribute('role')).toBe('tooltip');
  });
});

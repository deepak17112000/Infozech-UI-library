import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCardComponent } from './iz-card.component';

describe('IzCardComponent', () => {
  let component: IzCardComponent;
  let fixture: ComponentFixture<IzCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply default variant class', () => {
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--default')).toBeTrue();
  });

  it('should apply outlined variant class', () => {
    fixture.componentRef.setInput('variant', 'outlined');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--outlined')).toBeTrue();
  });

  it('should apply elevated variant class', () => {
    fixture.componentRef.setInput('variant', 'elevated');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--elevated')).toBeTrue();
  });

  it('should apply padding class', () => {
    fixture.componentRef.setInput('padding', 'lg');
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--pad-lg')).toBeTrue();
  });

  it('should render title when provided', () => {
    fixture.componentRef.setInput('title', 'Test Card');
    fixture.detectChanges();
    const titleEl = fixture.nativeElement.querySelector('.iz-card__title');
    expect(titleEl).toBeTruthy();
    expect(titleEl.textContent.trim()).toBe('Test Card');
  });

  it('should render subtitle when provided with title', () => {
    fixture.componentRef.setInput('title', 'Test Card');
    fixture.componentRef.setInput('subtitle', 'A subtitle');
    fixture.detectChanges();
    const subtitleEl = fixture.nativeElement.querySelector('.iz-card__subtitle');
    expect(subtitleEl).toBeTruthy();
    expect(subtitleEl.textContent.trim()).toBe('A subtitle');
  });

  it('should have role=button when clickable', () => {
    fixture.componentRef.setInput('clickable', true);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.getAttribute('role')).toBe('button');
    expect(el.getAttribute('tabindex')).toBe('0');
  });

  it('should not have role=button when not clickable', () => {
    fixture.componentRef.setInput('clickable', false);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.getAttribute('role')).toBeNull();
    expect(el.getAttribute('tabindex')).toBeNull();
  });

  it('should apply clickable class when clickable is true', () => {
    fixture.componentRef.setInput('clickable', true);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--clickable')).toBeTrue();
  });

  it('defaults to the default tone and applies a colored tone when set', () => {
    let el: HTMLElement = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--tone-default')).toBeTrue();
    fixture.componentRef.setInput('tone', 'brand');
    fixture.detectChanges();
    el = fixture.nativeElement.querySelector('.iz-card');
    expect(el.classList.contains('iz-card--tone-brand')).toBeTrue();
  });

  it('projects izCardHeader content even when NO title is set (regression: duplicate ng-content bug)', () => {
    @Component({
      standalone: true,
      imports: [IzCardComponent],
      template: `<iz-card><span izCardHeader class="my-head">Header slot</span>Body</iz-card>`,
    })
    class HostComponent {}

    const host = TestBed.createComponent(HostComponent);
    host.detectChanges();
    const head = host.nativeElement.querySelector('.my-head');
    expect(head).toBeTruthy();
    expect(head.textContent.trim()).toBe('Header slot');
  });
});

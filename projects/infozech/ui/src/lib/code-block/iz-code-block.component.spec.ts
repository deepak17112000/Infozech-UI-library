import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzCodeBlockComponent } from './iz-code-block.component';

describe('IzCodeBlockComponent', () => {
  let component: IzCodeBlockComponent;
  let fixture: ComponentFixture<IzCodeBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzCodeBlockComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzCodeBlockComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('code', 'const x = 1;\nconst y = 2;');
    fixture.componentRef.setInput('language', 'typescript');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the code in a <code> element', () => {
    const codeEl: HTMLElement = fixture.nativeElement.querySelector('.iz-code-block__code');
    expect(codeEl.textContent).toContain('const x = 1;');
  });

  it('should show the language label', () => {
    const lang: HTMLElement = fixture.nativeElement.querySelector('.iz-code-block__language');
    expect(lang.textContent?.trim()).toBe('typescript');
  });

  it('should show line numbers by default', () => {
    const gutter = fixture.nativeElement.querySelector('.iz-code-block__gutter');
    expect(gutter).toBeTruthy();
    const lineNums = fixture.nativeElement.querySelectorAll('.iz-code-block__line-num');
    expect(lineNums.length).toBe(2);
  });

  it('should hide line numbers when showLineNumbers is false', () => {
    fixture.componentRef.setInput('showLineNumbers', false);
    fixture.detectChanges();
    const gutter = fixture.nativeElement.querySelector('.iz-code-block__gutter');
    expect(gutter).toBeNull();
  });

  it('should show the copy button by default', () => {
    const btn = fixture.nativeElement.querySelector('.iz-code-block__copy-btn');
    expect(btn).toBeTruthy();
  });

  it('should hide the copy button when showCopy is false', () => {
    fixture.componentRef.setInput('showCopy', false);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('.iz-code-block__copy-btn');
    expect(btn).toBeNull();
  });

  it('should emit codeCopied with code on copy button click', () => {
    const spy = jasmine.createSpy('codeCopied');
    component.codeCopied.subscribe(spy);

    // Mock clipboard API
    spyOn(navigator.clipboard, 'writeText').and.returnValue(Promise.resolve());

    const btn: HTMLButtonElement = fixture.nativeElement.querySelector('.iz-code-block__copy-btn');
    btn.click();
    expect(spy).toHaveBeenCalledWith('const x = 1;\nconst y = 2;');
  });

  it('should apply dark theme class', () => {
    fixture.componentRef.setInput('theme', 'dark');
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('.iz-code-block--dark');
    expect(host).toBeTruthy();
  });

  it('should apply light theme class by default', () => {
    const host = fixture.nativeElement.querySelector('.iz-code-block--light');
    expect(host).toBeTruthy();
  });
});

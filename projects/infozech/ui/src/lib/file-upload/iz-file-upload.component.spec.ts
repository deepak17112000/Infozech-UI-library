import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzFileUploadComponent } from './iz-file-upload.component';

function makeFile(name: string, sizeBytes: number): File {
  return new File([new ArrayBuffer(sizeBytes)], name, { type: 'text/plain' });
}

describe('IzFileUploadComponent', () => {
  let fixture: ComponentFixture<IzFileUploadComponent>;
  let component: IzFileUploadComponent;
  let nativeEl: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzFileUploadComponent],
    }).compileComponents();

    fixture   = TestBed.createComponent(IzFileUploadComponent);
    component = fixture.componentInstance;
    nativeEl  = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('defaults: accept=*, multiple=false, maxSizeMb=10, disabled=false', () => {
    expect(component.accept()).toBe('*');
    expect(component.multiple()).toBeFalse();
    expect(component.maxSizeMb()).toBe(10);
    expect(component.disabled()).toBeFalse();
  });

  it('renders label when label is set', () => {
    fixture.componentRef.setInput('label', 'Upload Document');
    fixture.detectChanges();
    const label = nativeEl.querySelector('.iz-file-upload__label');
    expect(label).not.toBeNull();
    expect(label!.textContent!.trim()).toBe('Upload Document');
  });

  it('does not render label element when label is empty', () => {
    fixture.componentRef.setInput('label', '');
    fixture.detectChanges();
    expect(nativeEl.querySelector('.iz-file-upload__label')).toBeNull();
  });

  it('adds disabled class to the zone when disabled is true', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const zone = nativeEl.querySelector('.iz-file-upload__zone');
    expect(zone!.classList).toContain('iz-file-upload__zone--disabled');
  });

  it('does not emit filesSelected for files exceeding maxSizeMb', () => {
    const spy = jasmine.createSpy('filesSelected');
    component.filesSelected.subscribe(spy);
    fixture.componentRef.setInput('maxSizeMb', 1); // 1 MB limit
    const bigFile = makeFile('big.txt', 2 * 1024 * 1024); // 2 MB
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([bigFile]);
    expect(spy).not.toHaveBeenCalled();
  });

  it('emits filesSelected with valid files', () => {
    const spy = jasmine.createSpy('filesSelected');
    component.filesSelected.subscribe(spy);
    fixture.componentRef.setInput('maxSizeMb', 10);
    const file = makeFile('doc.pdf', 512 * 1024); // 512 KB
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([file]);
    expect(spy).toHaveBeenCalledWith([file]);
  });

  it('shows size error message for oversized file', () => {
    fixture.componentRef.setInput('maxSizeMb', 1);
    const bigFile = makeFile('huge.zip', 3 * 1024 * 1024);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([bigFile]);
    fixture.detectChanges();
    const errors = nativeEl.querySelectorAll('.iz-file-upload__error-item');
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].textContent).toContain('huge.zip');
  });

  it('lists selected file names in the file list', () => {
    fixture.componentRef.setInput('multiple', true);
    const f1 = makeFile('report.pdf', 100 * 1024);
    const f2 = makeFile('photo.png',  200 * 1024);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([f1, f2]);
    fixture.detectChanges();
    const items = nativeEl.querySelectorAll('.iz-file-upload__file-item');
    expect(items.length).toBe(2);
  });

  it('removes a file when its remove button is clicked', () => {
    const file = makeFile('test.txt', 50 * 1024);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([file]);
    fixture.detectChanges();
    const removeBtn = nativeEl.querySelector<HTMLButtonElement>('.iz-file-upload__file-remove');
    removeBtn!.click();
    fixture.detectChanges();
    expect(nativeEl.querySelectorAll('.iz-file-upload__file-item').length).toBe(0);
  });

  it('formats file size as MB for large files', () => {
    const size = (component as any).formatSize(2 * 1024 * 1024);
    expect(size).toBe('2.0 MB');
  });

  it('formats file size as KB for medium files', () => {
    const size = (component as any).formatSize(512 * 1024);
    expect(size).toBe('512 KB');
  });

  it('formats file size as B for tiny files', () => {
    const size = (component as any).formatSize(500);
    expect(size).toBe('500 B');
  });

  it('sets drag-over class on dragover event', () => {
    const zone = nativeEl.querySelector<HTMLElement>('.iz-file-upload__zone')!;
    const dragOverEvent = new DragEvent('dragover', { bubbles: true });
    Object.defineProperty(dragOverEvent, 'dataTransfer', { value: { files: [] } });
    zone.dispatchEvent(dragOverEvent);
    fixture.detectChanges();
    expect(zone.classList).toContain('iz-file-upload__zone--drag-over');
  });

  it('removes drag-over class on dragleave event', () => {
    (component as any).isDragOver = true;
    fixture.detectChanges();
    const zone = nativeEl.querySelector<HTMLElement>('.iz-file-upload__zone')!;
    zone.dispatchEvent(new DragEvent('dragleave', { bubbles: true }));
    fixture.detectChanges();
    expect(zone.classList).not.toContain('iz-file-upload__zone--drag-over');
  });

  it('replaces selected files in single-file mode', () => {
    fixture.componentRef.setInput('multiple', false);
    const f1 = makeFile('first.txt',  50 * 1024);
    const f2 = makeFile('second.txt', 60 * 1024);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([f1]);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([f2]);
    fixture.detectChanges();
    expect(component['selectedFiles'].length).toBe(1);
    expect(component['selectedFiles'][0].name).toBe('second.txt');
  });

  it('appends files in multiple mode', () => {
    fixture.componentRef.setInput('multiple', true);
    const f1 = makeFile('a.txt', 10 * 1024);
    const f2 = makeFile('b.txt', 10 * 1024);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([f1]);
    (component as unknown as { processFiles: (f: File[]) => void })['processFiles']([f2]);
    fixture.detectChanges();
    expect(component['selectedFiles'].length).toBe(2);
  });
});

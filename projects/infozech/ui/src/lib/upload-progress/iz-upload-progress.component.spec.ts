import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzUploadProgressComponent, IzUploadFile } from './iz-upload-progress.component';

const FILES: IzUploadFile[] = [
  { id: '1', name: 'report.pdf', size: 204800, progress: 45, status: 'uploading' },
  { id: '2', name: 'logo.png', size: 51200, progress: 100, status: 'complete' },
  { id: '3', name: 'data.xlsx', size: 102400, progress: 0, status: 'error', errorMessage: 'File too large' },
];

describe('IzUploadProgressComponent', () => {
  let fixture: ComponentFixture<IzUploadProgressComponent>;
  let component: IzUploadProgressComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzUploadProgressComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzUploadProgressComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('files', FILES);
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('renders all files', () => expect(fixture.nativeElement.querySelectorAll('.iz-upload-file').length).toBe(3));
  it('shows progress bar for uploading file', () => expect(fixture.nativeElement.querySelector('.iz-upload-file__track')).toBeTruthy());
  it('shows error message for failed file', () => expect(fixture.nativeElement.querySelector('.iz-upload-file__error')?.textContent).toContain('File too large'));
  it('emits fileRemoved on remove click', () => {
    const spy = jasmine.createSpy();
    component.fileRemoved.subscribe(spy);
    fixture.nativeElement.querySelector('.iz-upload-file__remove').click();
    expect(spy).toHaveBeenCalledWith('2');
  });
  it('formats file size in KB', () => {
    expect(component['formatSize'](51200)).toBe('50.0 KB');
  });
});

import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  Output,
  ViewChild,
  booleanAttribute,
} from '@angular/core';

/**
 * File Upload component — drag-and-drop zone with click-to-select fallback.
 *
 * Figma: node 9009:16878 | Selector: iz-file-upload
 * Supports single and multiple file selection, size validation, and file name display.
 *
 * @example
 * <iz-file-upload label="Attachments" accept=".pdf,.docx" [multiple]="true"
 *                 (filesSelected)="onFiles($event)" />
 */
@Component({
  selector: 'iz-file-upload',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (label) {
      <span class="iz-file-upload__label">{{ label }}</span>
    }

    <div
      class="iz-file-upload__zone"
      [class.iz-file-upload__zone--drag-over]="isDragOver"
      [class.iz-file-upload__zone--disabled]="disabled"
      [class.iz-file-upload__zone--has-files]="selectedFiles.length > 0"
      [attr.aria-disabled]="disabled"
      role="button"
      tabindex="{{ disabled ? -1 : 0 }}"
      aria-label="Drop files here or click to browse"
      (click)="openFilePicker()"
      (keydown.enter)="openFilePicker()"
      (keydown.space)="openFilePicker()"
      (dragover)="onDragOver($event)"
      (dragleave)="onDragLeave($event)"
      (drop)="onDrop($event)"
    >
      <input
        #fileInput
        type="file"
        class="iz-file-upload__native"
        [accept]="accept"
        [multiple]="multiple || null"
        [disabled]="disabled || null"
        aria-hidden="true"
        tabindex="-1"
        (change)="onFileInputChange($event)"
      />

      <span class="iz-file-upload__icon" aria-hidden="true">
        <i class="iz-icon">cloud_upload</i>
      </span>

      <span class="iz-file-upload__cta">
        <span class="iz-file-upload__cta-link">Click to upload</span>
        &nbsp;or drag and drop
      </span>

      <span class="iz-file-upload__meta">
        @if (accept !== '*') {
          {{ accept }}&nbsp;&bull;&nbsp;
        }
        Max {{ maxSizeMb }} MB{{ multiple ? ' per file' : '' }}
      </span>
    </div>

    @if (sizeErrors.length > 0) {
      <div class="iz-file-upload__errors" role="alert">
        @for (err of sizeErrors; track err) {
          <span class="iz-file-upload__error-item">
            <i class="iz-icon" aria-hidden="true">error</i>
            {{ err }}
          </span>
        }
      </div>
    }

    @if (selectedFiles.length > 0) {
      <ul class="iz-file-upload__file-list" aria-label="Selected files">
        @for (file of selectedFiles; track file.name) {
          <li class="iz-file-upload__file-item">
            <span class="iz-file-upload__file-icon" aria-hidden="true">
              <i class="iz-icon">insert_drive_file</i>
            </span>
            <span class="iz-file-upload__file-name">{{ file.name }}</span>
            <span class="iz-file-upload__file-size">{{ formatSize(file.size) }}</span>
            <button
              type="button"
              class="iz-file-upload__file-remove"
              [attr.aria-label]="'Remove ' + file.name"
              (click)="removeFile(file); $event.stopPropagation()"
            >
              <i class="iz-icon" aria-hidden="true">close</i>
            </button>
          </li>
        }
      </ul>
    }

    @if (hint && sizeErrors.length === 0) {
      <span class="iz-file-upload__hint">{{ hint }}</span>
    }
  `,
  styleUrl: './iz-file-upload.component.css',
})
export class IzFileUploadComponent {
  /** Accepted file types (MIME types or extensions, comma-separated). */
  @Input() accept = '*';

  /** Allow selecting multiple files. */
  @Input({ transform: booleanAttribute }) multiple = false;

  /** Maximum file size in megabytes. Files exceeding this are rejected. */
  @Input() maxSizeMb = 10;

  /** Label shown above the drop zone. */
  @Input() label = '';

  /** Hint text shown below the drop zone. */
  @Input() hint = '';

  /** Disables the upload zone. */
  @Input({ transform: booleanAttribute }) disabled = false;

  /** Emits the list of valid selected files. */
  @Output() readonly filesSelected = new EventEmitter<File[]>();

  @ViewChild('fileInput') private readonly fileInput!: ElementRef<HTMLInputElement>;

  protected isDragOver = false;
  protected selectedFiles: File[] = [];
  protected sizeErrors: string[] = [];

  private readonly cdr = inject(ChangeDetectorRef);

  protected openFilePicker(): void {
    if (this.disabled) return;
    this.fileInput.nativeElement.click();
  }

  protected onDragOver(event: DragEvent): void {
    if (this.disabled) return;
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  protected onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  protected onDrop(event: DragEvent): void {
    if (this.disabled) return;
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    const files = Array.from(event.dataTransfer?.files ?? []);
    this.processFiles(files);
  }

  protected onFileInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const files = Array.from(target.files ?? []);
    this.processFiles(files);
    // Reset so the same file can be re-selected
    target.value = '';
  }

  private processFiles(files: File[]): void {
    const maxBytes = this.maxSizeMb * 1024 * 1024;
    const errors: string[] = [];
    const valid: File[] = [];

    for (const file of files) {
      if (file.size > maxBytes) {
        errors.push(`"${file.name}" exceeds the ${this.maxSizeMb} MB limit.`);
      } else {
        valid.push(file);
      }
    }

    this.sizeErrors = errors;

    if (valid.length > 0) {
      this.selectedFiles = this.multiple
        ? [...this.selectedFiles, ...valid]
        : valid;
      this.filesSelected.emit([...this.selectedFiles]);
    }

    this.cdr.markForCheck();
  }

  protected removeFile(file: File): void {
    this.selectedFiles = this.selectedFiles.filter((f) => f !== file);
    this.filesSelected.emit([...this.selectedFiles]);
    this.cdr.markForCheck();
  }

  protected formatSize(bytes: number): string {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    if (bytes >= 1024)        return `${(bytes / 1024).toFixed(0)} KB`;
    return `${bytes} B`;
  }
}

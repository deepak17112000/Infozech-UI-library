import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';
import { IzIconComponent } from '../icon/iz-icon.component';

export interface IzUploadFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'complete' | 'error';
  errorMessage?: string;
}

@Component({
  selector: 'iz-upload-progress',
  standalone: true,
  imports: [IzIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="iz-upload-progress">
      @for (file of files(); track file.id) {
        <div class="iz-upload-file iz-upload-file--{{ file.status }}">
          <div class="iz-upload-file__info">
            <span class="iz-upload-file__icon" aria-hidden="true">
              <iz-icon [name]="file.status === 'complete' ? 'check-circle' : file.status === 'error' ? 'x-circle' : 'upload'" [size]="18" />
            </span>
            <div class="iz-upload-file__meta">
              <span class="iz-upload-file__name">{{ file.name }}</span>
              <span class="iz-upload-file__size">{{ formatSize(file.size) }}</span>
            </div>
            <div class="iz-upload-file__right">
              @if (file.status === 'uploading') {
                <span class="iz-upload-file__pct">{{ file.progress }}%</span>
              }
              @if (file.status !== 'uploading') {
                <button
                  class="iz-upload-file__remove"
                  type="button"
                  [attr.aria-label]="'Remove ' + file.name"
                  (click)="fileRemoved.emit(file.id)"
                ><iz-icon name="close" [size]="14" /></button>
              }
            </div>
          </div>
          @if (file.status === 'uploading') {
            <div class="iz-upload-file__track" role="progressbar" [attr.aria-valuenow]="file.progress" aria-valuemin="0" aria-valuemax="100">
              <div class="iz-upload-file__fill" [style.width]="file.progress + '%'"></div>
            </div>
          }
          @if (file.status === 'error' && file.errorMessage) {
            <p class="iz-upload-file__error" role="alert">{{ file.errorMessage }}</p>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './iz-upload-progress.component.css',
})
export class IzUploadProgressComponent {
  readonly files = input<IzUploadFile[]>([]);
  readonly fileRemoved = output<string>();

  protected formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }
}

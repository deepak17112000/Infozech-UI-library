import type { Meta, StoryObj } from '@storybook/angular';
import { IzUploadProgressComponent } from './iz-upload-progress.component';

const SAMPLE_FILES = [
  { id: '1', name: 'annual-report-2024.pdf', size: 2097152, progress: 62, status: 'uploading' as const },
  { id: '2', name: 'profile-photo.jpg', size: 307200, progress: 100, status: 'complete' as const },
  { id: '3', name: 'dataset.csv', size: 1048576, progress: 0, status: 'error' as const, errorMessage: 'Upload failed: server error' },
];

const meta: Meta<IzUploadProgressComponent> = {
  title: 'Loaders & Progress/Upload Progress',
  component: IzUploadProgressComponent,
  tags: ['autodocs'],
  args: { files: SAMPLE_FILES },
};
export default meta;
type Story = StoryObj<IzUploadProgressComponent>;

export const Default: Story = {};
export const AllUploading: Story = { args: { files: [
  { id: '1', name: 'file1.pdf', size: 102400, progress: 30, status: 'uploading' },
  { id: '2', name: 'file2.jpg', size: 51200, progress: 75, status: 'uploading' },
] } };
export const AllComplete: Story = { args: { files: [
  { id: '1', name: 'done.pdf', size: 204800, progress: 100, status: 'complete' },
] } };

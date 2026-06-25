import type { Meta, StoryObj } from '@storybook/angular';
import { IzFileUploadComponent } from './iz-file-upload.component';

const meta: Meta<IzFileUploadComponent> = {
  title: 'Forms & Inputs/File Upload',
  component: IzFileUploadComponent,
  tags: ['autodocs'],
  args: {
    label: 'Upload files',
    hint: 'Drag & drop or click to browse',
    accept: '*',
    multiple: false,
    maxSizeMb: 10,
    disabled: false,
  },
};
export default meta;
type Story = StoryObj<IzFileUploadComponent>;

export const Default: Story = {};

export const Multiple: Story = {
  args: { multiple: true, label: 'Upload multiple files' },
};

export const RestrictedTypes: Story = {
  args: { accept: '.pdf,.doc,.docx', hint: 'PDF or Word documents only' },
};

export const Disabled: Story = { args: { disabled: true } };

export const LargeSizeLimit: Story = {
  args: { maxSizeMb: 100, hint: 'Max 100 MB per file' },
};

import type { Meta, StoryObj } from '@storybook/angular';
import { IzFileUploadComponent } from './iz-file-upload.component';

const meta: Meta<IzFileUploadComponent> = {
  title:     'Forms & Inputs/File Upload',
  component: IzFileUploadComponent,
  tags:      ['autodocs'],
  argTypes: {
    accept:      { control: 'text' },
    multiple:    { control: 'boolean' },
    maxSizeMb:   { control: 'number' },
    label:       { control: 'text' },
    hint:        { control: 'text' },
    disabled:    { control: 'boolean' },
    filesSelected: { action: 'filesSelected' },
  },
};
export default meta;
type Story = StoryObj<IzFileUploadComponent>;

export const Default: Story = {
  args: {
    label:     'Upload File',
    hint:      'PDF, DOCX, or PNG supported',
    accept:    '.pdf,.docx,.png',
    multiple:  false,
    maxSizeMb: 10,
    disabled:  false,
  },
};

export const MultipleFiles: Story = {
  name: 'Multiple File Selection',
  args: {
    label:     'Attachments',
    hint:      'You may select multiple files at once',
    accept:    '*',
    multiple:  true,
    maxSizeMb: 5,
    disabled:  false,
  },
};

export const ImageOnly: Story = {
  name: 'Image Files Only',
  args: {
    label:     'Profile Photo',
    hint:      'PNG or JPG, max 2 MB',
    accept:    '.png,.jpg,.jpeg',
    multiple:  false,
    maxSizeMb: 2,
    disabled:  false,
  },
};

export const Disabled: Story = {
  args: {
    label:     'Upload (disabled)',
    accept:    '*',
    multiple:  false,
    maxSizeMb: 10,
    disabled:  true,
  },
};

export const NoLabel: Story = {
  name: 'Without Label',
  args: {
    label:     '',
    hint:      'Drop any file here',
    accept:    '*',
    multiple:  true,
    maxSizeMb: 20,
    disabled:  false,
  },
};

export const SmallSizeLimit: Story = {
  name: 'Strict Size Limit (1 MB)',
  args: {
    label:     'Compact Upload',
    hint:      'Files must be under 1 MB',
    accept:    '.csv',
    multiple:  false,
    maxSizeMb: 1,
    disabled:  false,
  },
};

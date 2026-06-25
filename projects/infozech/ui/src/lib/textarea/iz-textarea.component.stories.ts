import type { Meta, StoryObj } from '@storybook/angular';
import { IzTextareaComponent } from './iz-textarea.component';

const meta: Meta<IzTextareaComponent> = {
  title: 'Forms & Inputs/Textarea',
  component: IzTextareaComponent,
  tags: ['autodocs'],
  args: { label: 'Description', placeholder: 'Enter description...', rows: 4 },
};
export default meta;
type Story = StoryObj<IzTextareaComponent>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'Max 500 characters', maxLength: 500 } };
export const Error: Story = { args: { state: 'error', errorMessage: 'Description is required' } };
export const Disabled: Story = { args: { disabled: true } };
export const NoResize: Story = { args: { resize: 'none', label: 'Fixed height' } };

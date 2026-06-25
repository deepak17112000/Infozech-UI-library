import type { Meta, StoryObj } from '@storybook/angular';
import { IzTextInputComponent } from './iz-text-input.component';

const meta: Meta<IzTextInputComponent> = {
  title: 'Forms & Inputs/Text Input',
  component: IzTextInputComponent,
  tags: ['autodocs'],
  args: { label: 'Email address', placeholder: 'you@example.com', size: 'md', state: 'default' },
};
export default meta;
type Story = StoryObj<IzTextInputComponent>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'We will never share your email' } };
export const Error: Story = { args: { state: 'error', errorMessage: 'Email is required' } };
export const Success: Story = { args: { state: 'success' } };
export const Disabled: Story = { args: { disabled: true } };
export const Small: Story = { args: { size: 'sm', label: 'Username' } };
export const Large: Story = { args: { size: 'lg', label: 'Full name' } };

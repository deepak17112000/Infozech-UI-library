import type { Meta, StoryObj } from '@storybook/angular';
import { IzProgressBarComponent } from './iz-progress-bar.component';

const meta: Meta<IzProgressBarComponent> = {
  title: 'Loaders & Progress/Progress Bar',
  component: IzProgressBarComponent,
  tags: ['autodocs'],
  args: { value: 65, label: 'Upload progress', variant: 'brand', size: 'md', showValue: true },
};
export default meta;
type Story = StoryObj<IzProgressBarComponent>;

export const Default: Story = {};
export const Success: Story = { args: { value: 100, variant: 'success', label: 'Complete' } };
export const Warning: Story = { args: { value: 40, variant: 'warning', label: 'Warning' } };
export const Error: Story = { args: { value: 20, variant: 'error', label: 'Failed' } };
export const Indeterminate: Story = { args: { indeterminate: true, label: 'Loading...' } };
export const Thin: Story = { args: { size: 'xs', label: '' } };
export const Thick: Story = { args: { size: 'lg' } };

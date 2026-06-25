import type { Meta, StoryObj } from '@storybook/angular';
import { IzPasswordInputComponent } from './iz-password-input.component';

const meta: Meta<IzPasswordInputComponent> = {
  title: 'Forms & Inputs/Password Input',
  component: IzPasswordInputComponent,
  tags: ['autodocs'],
  args: { label: 'Password', placeholder: 'Enter password' },
};
export default meta;
type Story = StoryObj<IzPasswordInputComponent>;

export const Default: Story = {};
export const WithStrengthMeter: Story = { args: { showStrength: true } };
export const Error: Story = { args: { state: 'error', errorMessage: 'Password too weak' } };
export const Disabled: Story = { args: { disabled: true } };

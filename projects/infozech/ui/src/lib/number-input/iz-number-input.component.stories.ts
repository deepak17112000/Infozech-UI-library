import type { Meta, StoryObj } from '@storybook/angular';
import { IzNumberInputComponent } from './iz-number-input.component';

const meta: Meta<IzNumberInputComponent> = {
  title: 'Forms & Inputs/Number Input',
  component: IzNumberInputComponent,
  tags: ['autodocs'],
  args: { label: 'Quantity', min: 0, max: 100, stepSize: 1 },
};
export default meta;
type Story = StoryObj<IzNumberInputComponent>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'Enter a number between 0 and 100' } };
export const Error: Story = { args: { state: 'error', errorMessage: 'Value out of range' } };
export const Disabled: Story = { args: { disabled: true } };
export const StepBy5: Story = { args: { stepSize: 5, label: 'Step by 5' } };

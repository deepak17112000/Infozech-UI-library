import type { Meta, StoryObj } from '@storybook/angular';
import { IzSelectComponent } from './iz-select.component';

const OPTIONS = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry', disabled: true },
];

const meta: Meta<IzSelectComponent> = {
  title: 'Forms & Inputs/Select',
  component: IzSelectComponent,
  tags: ['autodocs'],
  args: { label: 'Fruit', options: OPTIONS, placeholder: 'Select a fruit' },
};
export default meta;
type Story = StoryObj<IzSelectComponent>;

export const Default: Story = {};
export const WithValue: Story = { args: { label: 'Preselected' } };
export const Error: Story = { args: { state: 'error', errorMessage: 'Please select an option' } };
export const Disabled: Story = { args: { disabled: true } };

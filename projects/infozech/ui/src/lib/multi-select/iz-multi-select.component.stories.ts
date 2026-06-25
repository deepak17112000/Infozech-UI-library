import type { Meta, StoryObj } from '@storybook/angular';
import { IzMultiSelectComponent } from './iz-multi-select.component';

const OPTIONS = [
  { label: 'Red', value: 'red' }, { label: 'Green', value: 'green' },
  { label: 'Blue', value: 'blue' }, { label: 'Yellow', value: 'yellow' },
];

const meta: Meta<IzMultiSelectComponent> = {
  title: 'Forms & Inputs/Multi Select',
  component: IzMultiSelectComponent,
  tags: ['autodocs'],
  args: { label: 'Colors', options: OPTIONS },
};
export default meta;
type Story = StoryObj<IzMultiSelectComponent>;

export const Default: Story = {};
export const WithValues: Story = { args: { label: 'Preselected' } };
export const Error: Story = { args: { state: 'error', errorMessage: 'Please select at least one' } };
export const Disabled: Story = { args: { disabled: true } };

import type { Meta, StoryObj } from '@storybook/angular';
import { IzRadioGroupComponent } from './iz-radio-group.component';

const OPTIONS = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C (disabled)', value: 'c', disabled: true },
];

const meta: Meta<IzRadioGroupComponent> = {
  title: 'Forms & Inputs/Radio Group',
  component: IzRadioGroupComponent,
  tags: ['autodocs'],
  args: {
    options: OPTIONS,
    value: 'a',
    name: 'demo-radio',
    disabled: false,
  },
};
export default meta;
type Story = StoryObj<IzRadioGroupComponent>;

export const Default: Story = {};

export const NoSelection: Story = { args: { value: '' } };

export const Disabled: Story = { args: { disabled: true } };

export const TwoOptions: Story = {
  args: {
    options: [
      { label: 'Yes', value: 'yes' },
      { label: 'No', value: 'no' },
    ],
    value: 'yes',
  },
};

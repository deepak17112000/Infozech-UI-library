import type { Meta, StoryObj } from '@storybook/angular';
import { IzCheckboxComponent } from './iz-checkbox.component';

const meta: Meta<IzCheckboxComponent> = {
  title: 'Forms & Inputs/Checkbox',
  component: IzCheckboxComponent,
  tags: ['autodocs'],
  args: {
    label: 'Accept terms and conditions',
    checked: false,
    indeterminate: false,
    disabled: false,
  },
};
export default meta;
type Story = StoryObj<IzCheckboxComponent>;

export const Default: Story = {};

export const Checked: Story = { args: { checked: true } };

export const Indeterminate: Story = { args: { indeterminate: true } };

export const Disabled: Story = { args: { disabled: true } };

export const DisabledChecked: Story = { args: { disabled: true, checked: true } };

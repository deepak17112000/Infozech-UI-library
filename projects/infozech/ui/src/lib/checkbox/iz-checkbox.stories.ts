import { Meta, StoryObj } from '@storybook/angular';
import { IzCheckboxComponent } from './iz-checkbox.component';

const meta: Meta<IzCheckboxComponent> = {
  title: 'Components/Checkbox',
  component: IzCheckboxComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    checkedChange: { action: 'checkedChange' },
  },
};

export default meta;
type Story = StoryObj<IzCheckboxComponent>;

export const Default: Story = {
  args: {
    label: 'Accept terms and conditions',
    checked: false,
    indeterminate: false,
    disabled: false,
  },
};

export const Checked: Story = {
  args: {
    label: 'Already checked',
    checked: true,
    indeterminate: false,
    disabled: false,
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Partial selection',
    checked: false,
    indeterminate: true,
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled checkbox',
    checked: false,
    indeterminate: false,
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled and checked',
    checked: true,
    indeterminate: false,
    disabled: true,
  },
};

export const NoLabel: Story = {
  args: {
    label: '',
    checked: false,
    indeterminate: false,
    disabled: false,
  },
};

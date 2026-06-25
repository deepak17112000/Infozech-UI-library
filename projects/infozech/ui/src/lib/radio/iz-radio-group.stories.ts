import { Meta, StoryObj } from '@storybook/angular';
import { IzRadioGroupComponent } from './iz-radio-group.component';

const defaultOptions = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c' },
];

const meta: Meta<IzRadioGroupComponent> = {
  title: 'Components/RadioGroup',
  component: IzRadioGroupComponent,
  tags: ['autodocs'],
  argTypes: {
    options: { control: 'object' },
    value: { control: 'text' },
    name: { control: 'text' },
    disabled: { control: 'boolean' },
    valueChange: { action: 'valueChange' },
  },
};

export default meta;
type Story = StoryObj<IzRadioGroupComponent>;

export const Default: Story = {
  args: {
    options: defaultOptions,
    value: '',
    name: 'default-group',
    disabled: false,
  },
};

export const WithSelection: Story = {
  args: {
    options: defaultOptions,
    value: 'b',
    name: 'selected-group',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    options: defaultOptions,
    value: 'a',
    name: 'disabled-group',
    disabled: true,
  },
};

export const SingleOption: Story = {
  args: {
    options: [{ label: 'Only option', value: 'only' }],
    value: 'only',
    name: 'single-group',
    disabled: false,
  },
};

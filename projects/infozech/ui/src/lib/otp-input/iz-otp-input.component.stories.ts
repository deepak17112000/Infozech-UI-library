import type { Meta, StoryObj } from '@storybook/angular';
import { IzOtpInputComponent } from './iz-otp-input.component';

const meta: Meta<IzOtpInputComponent> = {
  title: 'Forms & Inputs/OTP Input',
  component: IzOtpInputComponent,
  tags: ['autodocs'],
  argTypes: {
    length: { control: { type: 'number', min: 3, max: 8 } },
    type: { control: 'select', options: ['numeric', 'alphanumeric'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzOtpInputComponent>;

export const Default: Story = {
  args: {
    length: 6,
    type: 'numeric',
    disabled: false,
  },
};

export const FourDigit: Story = {
  name: '4-Digit PIN',
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
  },
};

export const Alphanumeric: Story = {
  name: 'Alphanumeric (6 chars)',
  args: {
    length: 6,
    type: 'alphanumeric',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    length: 6,
    type: 'numeric',
    disabled: true,
  },
};

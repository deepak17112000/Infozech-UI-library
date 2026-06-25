import type { Meta, StoryObj } from '@storybook/angular';
import { IzDatePickerComponent } from './iz-date-picker.component';

const meta: Meta<IzDatePickerComponent> = {
  title: 'Forms & Inputs/Date Picker',
  component: IzDatePickerComponent,
  tags: ['autodocs'],
  args: {
    label: 'Select date',
    placeholder: 'YYYY-MM-DD',
    mode: 'date',
    disabled: false,
    hint: '',
    errorMessage: '',
  },
};
export default meta;
type Story = StoryObj<IzDatePickerComponent>;

export const Default: Story = {};

export const DatetimeMode: Story = {
  args: { label: 'Select date & time', mode: 'datetime' },
};

export const TimeMode: Story = {
  args: { label: 'Select time', mode: 'time' },
};

export const WithHint: Story = {
  args: { hint: 'Select a date within the allowed range' },
};

export const WithError: Story = {
  args: { errorMessage: 'Date is required' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

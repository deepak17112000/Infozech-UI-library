import type { Meta, StoryObj } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { IzDatePickerComponent } from './iz-date-picker.component';

const meta: Meta<IzDatePickerComponent> = {
  title:     'Forms & Inputs/Date Picker',
  component: IzDatePickerComponent,
  tags:      ['autodocs'],
  argTypes: {
    mode:         { control: 'select', options: ['date', 'datetime', 'time'] },
    label:        { control: 'text' },
    placeholder:  { control: 'text' },
    hint:         { control: 'text' },
    errorMessage: { control: 'text' },
    disabled:     { control: 'boolean' },
  },
};
export default meta;
type Story = StoryObj<IzDatePickerComponent>;

export const Default: Story = {
  args: {
    label:       'Start Date',
    placeholder: 'Select a date',
    mode:        'date',
    disabled:    false,
  },
};

export const DateTimeMode: Story = {
  name: 'Date & Time Mode',
  args: {
    label:       'Appointment',
    placeholder: 'Select date and time',
    mode:        'datetime',
    disabled:    false,
  },
};

export const TimeMode: Story = {
  name: 'Time Mode',
  args: {
    label:       'Meeting Time',
    placeholder: 'Select time',
    mode:        'time',
    disabled:    false,
  },
};

export const WithHint: Story = {
  args: {
    label:       'Date of Birth',
    placeholder: 'YYYY-MM-DD',
    mode:        'date',
    hint:        'Must be at least 18 years ago',
    disabled:    false,
  },
};

export const ErrorState: Story = {
  args: {
    label:        'Expiry Date',
    placeholder:  'Select date',
    mode:         'date',
    errorMessage: 'Date cannot be in the past',
    disabled:     false,
  },
};

export const Disabled: Story = {
  args: {
    label:       'Contract End',
    placeholder: 'Not editable',
    mode:        'date',
    disabled:    true,
  },
};

export const WithMinMax: Story = {
  name: 'With Min / Max Bounds',
  args: {
    label:       'Booking Date',
    placeholder: 'Select date',
    mode:        'date',
    min:         new Date(),
    max:         new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    hint:        'Only the next 30 days are available',
    disabled:    false,
  },
};

export const AllModes: Story = {
  name: 'All Modes Side by Side',
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:24px;max-width:320px">
        <iz-date-picker label="Date" placeholder="Select date"     mode="date"     />
        <iz-date-picker label="Date & Time" placeholder="Select"   mode="datetime" />
        <iz-date-picker label="Time" placeholder="Select time"     mode="time"     />
      </div>
    `,
    moduleMetadata: { imports: [IzDatePickerComponent, FormsModule] },
  }),
};

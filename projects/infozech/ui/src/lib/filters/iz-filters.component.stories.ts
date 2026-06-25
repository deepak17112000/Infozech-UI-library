import type { Meta, StoryObj } from '@storybook/angular';
import { IzFiltersComponent, IzFilter } from './iz-filters.component';

const meta: Meta<IzFiltersComponent> = {
  title: 'Data Display/Filters',
  component: IzFiltersComponent,
  tags: ['autodocs'],
  argTypes: {
    showReset: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzFiltersComponent>;

const defaultFilters: IzFilter[] = [
  { id: 'search', label: 'Search', type: 'text', value: '' },
  {
    id: 'status',
    label: 'Status',
    type: 'select',
    value: '',
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
      { label: 'Pending', value: 'pending' },
    ],
  },
];

const withDateFilters: IzFilter[] = [
  { id: 'search', label: 'Search', type: 'text', value: '' },
  { id: 'from', label: 'From Date', type: 'date', value: '' },
  { id: 'to', label: 'To Date', type: 'date', value: '' },
  {
    id: 'type',
    label: 'Type',
    type: 'select',
    value: '',
    options: [
      { label: 'Invoice', value: 'invoice' },
      { label: 'Receipt', value: 'receipt' },
    ],
  },
];

export const Default: Story = {
  args: {
    filters: defaultFilters,
    showReset: true,
  },
};

export const WithDate: Story = {
  args: {
    filters: withDateFilters,
    showReset: true,
  },
};

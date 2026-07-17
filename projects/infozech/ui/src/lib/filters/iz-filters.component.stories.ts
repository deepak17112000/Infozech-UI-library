import type { Meta, StoryObj } from '@storybook/angular';
import { IzFiltersComponent, IzFilter, IzFilterChip, IzFilterView } from './iz-filters.component';

const meta: Meta<IzFiltersComponent> = {
  title: 'Data Display/Filters',
  component: IzFiltersComponent,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'radio', options: ['drawer', 'bar'] },
    showSavedFilters: { control: 'boolean' },
    showClose: { control: 'boolean' },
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

const withSectionsFilters: IzFilter[] = [
  { id: 'site', label: 'Site ID', type: 'text', value: '', placeholder: 'Enter Site ID to search' },
  { id: 'landlord', label: 'Landlord Name', type: 'text', value: '', placeholder: 'Enter Landlord Name to search' },
  { id: 'start', label: 'Actual Start Date', type: 'date', value: '' },
  {
    id: 'stage', label: 'Stage', type: 'select', value: '', section: 'additional',
    placeholder: 'Choose Stage',
    options: [{ label: 'Planning', value: 'planning' }, { label: 'Execution', value: 'execution' }],
  },
  { id: 'request', label: 'Request ID', type: 'text', value: '', section: 'additional', placeholder: 'Ex 10000234' },
];

const barChips: IzFilterChip[] = [
  { id: 'open', label: 'Open Tickets' },
  { id: 'progress', label: 'In Progress' },
  { id: 'region', label: 'North Region' },
];

const barViews: IzFilterView[] = [
  { label: 'List', value: 'list', icon: 'ellipsis-h' },
  { label: 'Grid', value: 'grid', icon: 'grid' },
];

/** Type 1 — Side Drawer (576px), the default. */
export const Drawer: Story = {
  args: {
    type: 'drawer',
    filters: defaultFilters,
  },
  render: (args) => ({
    props: args,
    template: `<div style="height:640px;display:flex;justify-content:flex-end"><iz-filters [type]="type" [filters]="filters" [showSavedFilters]="showSavedFilters" [showClose]="showClose"></iz-filters></div>`,
  }),
};

/** Type 1 with a collapsible Additional Filters section. */
export const DrawerWithSections: Story = {
  args: {
    type: 'drawer',
    filters: withSectionsFilters,
  },
  render: (args) => ({
    props: args,
    template: `<div style="height:720px;display:flex;justify-content:flex-end"><iz-filters [type]="type" [filters]="filters"></iz-filters></div>`,
  }),
};

/** Type 2 — Filter Bar (chips + view toggle + sync). */
export const Bar: Story = {
  args: {
    type: 'bar',
    chips: barChips,
    views: barViews,
    viewValue: 'list',
    showSync: true,
  },
};

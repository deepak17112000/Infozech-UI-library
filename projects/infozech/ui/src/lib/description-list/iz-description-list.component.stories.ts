import type { Meta, StoryObj } from '@storybook/angular';
import { IzDescriptionListComponent, DescriptionListItem } from './iz-description-list.component';

const profileItems: DescriptionListItem[] = [
  { label: 'Full Name', value: 'Deepak Sethi' },
  { label: 'Email', value: 'deepak@infozech.com', copyable: true },
  { label: 'Department', value: 'Engineering' },
  { label: 'Employee ID', value: 'IZ-00421', copyable: true },
];

const serverItems: DescriptionListItem[] = [
  { label: 'Instance ID', value: 'i-0a12b34c56d78e90f', copyable: true },
  { label: 'Region', value: 'ap-south-1' },
  { label: 'Instance Type', value: 't3.medium' },
  { label: 'Status', value: 'Running' },
  { label: 'Public IP', value: '13.234.56.78', copyable: true },
  { label: 'Private IP', value: '10.0.1.24' },
];

const meta: Meta<IzDescriptionListComponent> = {
  title: 'Data Display/Description List',
  component: IzDescriptionListComponent,
  tags: ['autodocs'],
  argTypes: {
    layout: { control: 'select', options: ['horizontal', 'vertical'] },
    columns: { control: { type: 'number', min: 1, max: 4 } },
  },
};

export default meta;
type Story = StoryObj<IzDescriptionListComponent>;

export const Default: Story = {
  args: {
    items: profileItems,
    layout: 'horizontal',
    columns: 2,
  },
};

export const SingleColumn: Story = {
  name: 'Single Column',
  args: {
    items: profileItems,
    layout: 'horizontal',
    columns: 1,
  },
};

export const ThreeColumns: Story = {
  name: 'Three Columns (Server Details)',
  args: {
    items: serverItems,
    layout: 'horizontal',
    columns: 3,
  },
};

export const VerticalLayout: Story = {
  name: 'Vertical Layout',
  args: {
    items: profileItems,
    layout: 'vertical',
    columns: 1,
  },
};

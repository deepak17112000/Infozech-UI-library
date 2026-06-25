import type { Meta, StoryObj } from '@storybook/angular';
import { IzGroupedTableComponent, IzGroupedTableColumn } from './iz-grouped-table.component';

const COLUMNS: IzGroupedTableColumn[] = [
  { key: 'name', label: 'Name', width: '200px' },
  { key: 'dept', label: 'Department', width: '180px' },
  { key: 'location', label: 'Location', width: '160px' },
  { key: 'salary', label: 'Salary', type: 'number', width: '140px' },
  { key: 'status', label: 'Status', width: '120px' },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice Nguyen', dept: 'Engineering', location: 'Singapore', salary: 90000, status: 'Active' },
  { name: 'Dave Patel', dept: 'Engineering', location: 'Singapore', salary: 85000, status: 'Active' },
  { name: 'Henry Kim', dept: 'Engineering', location: 'Seoul', salary: 88000, status: 'Active' },
  { name: 'Bob Martin', dept: 'Marketing', location: 'London', salary: 75000, status: 'Active' },
  { name: 'Grace Lee', dept: 'Marketing', location: 'London', salary: 78000, status: 'Inactive' },
  { name: 'Carol Singh', dept: 'Design', location: 'New York', salary: 80000, status: 'Active' },
  { name: 'Iris Wong', dept: 'Design', location: 'Hong Kong', salary: 77000, status: 'Active' },
  { name: 'Eve Zhao', dept: 'Sales', location: 'Sydney', salary: 70000, status: 'Active' },
  { name: 'Frank Wu', dept: 'Sales', location: 'Melbourne', salary: 72000, status: 'Inactive' },
];

const meta: Meta<IzGroupedTableComponent> = {
  title: 'Tables & Grids/Grouped Table',
  component: IzGroupedTableComponent,
  tags: ['autodocs'],
  argTypes: {
    groupBy: { control: 'text' },
    groupCollapsible: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzGroupedTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    groupBy: 'dept',
    groupCollapsible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Rows are grouped by the `dept` column. Click the ▾ toggle to collapse / expand any group.',
      },
    },
  },
};

export const GroupByLocation: Story = {
  name: 'Group by Location',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    groupBy: 'location',
    groupCollapsible: true,
  },
};

export const NonCollapsible: Story = {
  name: 'Non-Collapsible Groups',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    groupBy: 'dept',
    groupCollapsible: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'When `groupCollapsible` is false the toggle column and button are hidden — groups are always expanded.',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
    groupBy: 'dept',
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
    groupBy: 'dept',
  },
};

export const NoGroupBy: Story = {
  name: 'No groupBy (single "All" group)',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    groupBy: '',
    groupCollapsible: true,
  },
};

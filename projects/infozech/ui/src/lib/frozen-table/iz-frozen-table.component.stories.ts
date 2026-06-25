import type { Meta, StoryObj } from '@storybook/angular';
import { IzFrozenTableComponent, IzTableColumn } from './iz-frozen-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'id', label: 'ID', width: '80px' },
  { key: 'name', label: 'Full Name', width: '180px' },
  { key: 'dept', label: 'Department', width: '200px' },
  { key: 'location', label: 'Location', width: '200px' },
  { key: 'salary', label: 'Salary', width: '140px', align: 'right' },
  { key: 'start_date', label: 'Start Date', width: '140px' },
  { key: 'manager', label: 'Manager', width: '180px' },
  { key: 'status', label: 'Status', width: '120px', align: 'center' },
];

const ROWS: Record<string, unknown>[] = [
  { id: 1, name: 'Alice Nguyen', dept: 'Engineering', location: 'Singapore', salary: 90000, start_date: '2019-03-12', manager: 'Frank Wu', status: 'Active' },
  { id: 2, name: 'Bob Martin', dept: 'Marketing', location: 'London', salary: 75000, start_date: '2020-07-01', manager: 'Grace Lee', status: 'Active' },
  { id: 3, name: 'Carol Singh', dept: 'Design', location: 'New York', salary: 80000, start_date: '2021-01-15', manager: 'Frank Wu', status: 'Active' },
  { id: 4, name: 'Dave Patel', dept: 'Engineering', location: 'Singapore', salary: 85000, start_date: '2020-10-20', manager: 'Frank Wu', status: 'Inactive' },
  { id: 5, name: 'Eve Zhao', dept: 'Sales', location: 'Sydney', salary: 70000, start_date: '2022-04-11', manager: 'Grace Lee', status: 'Active' },
];

const meta: Meta<IzFrozenTableComponent> = {
  title: 'Tables & Grids/Frozen Table',
  component: IzFrozenTableComponent,
  tags: ['autodocs'],
  argTypes: {
    frozenColumns: { control: { type: 'number', min: 0, max: 4 } },
  },
};

export default meta;
type Story = StoryObj<IzFrozenTableComponent>;

export const Default: Story = {
  name: 'Freeze 1 Column',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    frozenColumns: 1,
  },
  parameters: {
    docs: {
      description: {
        story: 'The first column (ID) is frozen with `position: sticky; left: 0`. Scroll the table horizontally to see it stay in place.',
      },
    },
  },
};

export const FreezeTwoColumns: Story = {
  name: 'Freeze 2 Columns',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    frozenColumns: 2,
  },
  parameters: {
    docs: {
      description: {
        story: 'Both ID and Full Name columns are frozen. Cumulative left offsets are computed automatically from column widths.',
      },
    },
  },
};

export const NoFrozen: Story = {
  name: 'No Frozen Columns',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    frozenColumns: 0,
  },
};

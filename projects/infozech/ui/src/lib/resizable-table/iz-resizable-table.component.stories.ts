import type { Meta, StoryObj } from '@storybook/angular';
import { IzResizableTableComponent, IzResizableColumn } from './iz-resizable-table.component';

const COLUMNS: IzResizableColumn[] = [
  { key: 'name', label: 'Full Name', width: 200 },
  { key: 'email', label: 'Email Address', width: 260 },
  { key: 'dept', label: 'Department', width: 180 },
  { key: 'location', label: 'Location', width: 160 },
  { key: 'status', label: 'Status', width: 120, align: 'center' },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice Nguyen', email: 'alice@infozech.com', dept: 'Engineering', location: 'Singapore', status: 'Active' },
  { name: 'Bob Martin', email: 'bob@infozech.com', dept: 'Marketing', location: 'London', status: 'Active' },
  { name: 'Carol Singh', email: 'carol@infozech.com', dept: 'Design', location: 'New York', status: 'Active' },
  { name: 'Dave Patel', email: 'dave@infozech.com', dept: 'Engineering', location: 'Singapore', status: 'Inactive' },
  { name: 'Eve Zhao', email: 'eve@infozech.com', dept: 'Sales', location: 'Sydney', status: 'Active' },
];

const meta: Meta<IzResizableTableComponent> = {
  title: 'Tables & Grids/Resizable Table',
  component: IzResizableTableComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IzResizableTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
  },
  parameters: {
    docs: {
      description: {
        story: 'Drag the thin resize handle on the right edge of any column header to adjust its width. A minimum of 60px is enforced.',
      },
    },
  },
};

export const NarrowColumns: Story = {
  name: 'Narrow Initial Widths',
  args: {
    columns: COLUMNS.map((c) => ({ ...c, width: 100 })),
    rows: ROWS,
  },
};

export const Empty: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
  },
};

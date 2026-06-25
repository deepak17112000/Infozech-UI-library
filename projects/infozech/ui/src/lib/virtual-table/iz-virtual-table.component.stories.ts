import type { Meta, StoryObj } from '@storybook/angular';
import { IzVirtualTableComponent, IzTableColumn } from './iz-virtual-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'index', label: '#', width: '80px', align: 'right' },
  { key: 'name', label: 'Name', width: '200px' },
  { key: 'email', label: 'Email', width: '280px' },
  { key: 'dept', label: 'Department' },
];

const DEPTS = ['Engineering', 'Marketing', 'Design', 'Sales', 'HR', 'Finance', 'Legal'];

function makeRows(count: number): Record<string, unknown>[] {
  return Array.from({ length: count }, (_, i) => ({
    index: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@infozech.com`,
    dept: DEPTS[i % DEPTS.length],
  }));
}

const meta: Meta<IzVirtualTableComponent> = {
  title: 'Tables & Grids/Virtual Table',
  component: IzVirtualTableComponent,
  tags: ['autodocs'],
  argTypes: {
    rowHeight: { control: { type: 'number', min: 24, max: 80 } },
    visibleRows: { control: { type: 'number', min: 5, max: 30 } },
  },
};

export default meta;
type Story = StoryObj<IzVirtualTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: makeRows(1000),
    rowHeight: 40,
    visibleRows: 10,
  },
  parameters: {
    docs: {
      description: {
        story: 'Renders 1000 rows but only paints the ~11 visible at a time. Scroll the table to virtualize through the full dataset with no DOM bloat.',
      },
    },
  },
};

export const TallRows: Story = {
  name: 'Tall Rows (60px)',
  args: {
    columns: COLUMNS,
    rows: makeRows(500),
    rowHeight: 60,
    visibleRows: 8,
  },
};

export const SmallDataset: Story = {
  name: 'Small Dataset (20 rows)',
  args: {
    columns: COLUMNS,
    rows: makeRows(20),
    rowHeight: 40,
    visibleRows: 10,
  },
};

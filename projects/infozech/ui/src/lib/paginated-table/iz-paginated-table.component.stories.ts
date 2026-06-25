import type { Meta, StoryObj } from '@storybook/angular';
import { IzPaginatedTableComponent, IzTableColumn } from './iz-paginated-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'id', label: '#', width: '60px', align: 'right' },
  { key: 'name', label: 'Name', width: '200px' },
  { key: 'dept', label: 'Department' },
  { key: 'status', label: 'Status', align: 'center' },
];

function makeRows(count: number): Record<string, unknown>[] {
  const depts = ['Engineering', 'Marketing', 'Design', 'Sales', 'HR'];
  const statuses = ['Active', 'Active', 'Active', 'Inactive'];
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Employee ${i + 1}`,
    dept: depts[i % depts.length],
    status: statuses[i % statuses.length],
  }));
}

const meta: Meta<IzPaginatedTableComponent> = {
  title: 'Tables & Grids/Paginated Table',
  component: IzPaginatedTableComponent,
  tags: ['autodocs'],
  argTypes: {
    pageSize: { control: { type: 'number', min: 1, max: 50 } },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzPaginatedTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: makeRows(15),
    pageSize: 5,
  },
};

export const LargePage: Story = {
  name: 'Large Dataset (100 rows, page 10)',
  args: {
    columns: COLUMNS,
    rows: makeRows(100),
    pageSize: 10,
  },
};

export const LoadingState: Story = {
  name: 'Loading',
  args: {
    columns: COLUMNS,
    rows: [],
    pageSize: 10,
    loading: true,
  },
};

export const SinglePage: Story = {
  name: 'Single Page (rows < pageSize)',
  args: {
    columns: COLUMNS,
    rows: makeRows(3),
    pageSize: 10,
  },
};

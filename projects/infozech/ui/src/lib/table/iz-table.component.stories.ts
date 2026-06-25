import type { Meta, StoryObj } from '@storybook/angular';
import { IzTableComponent, IzTableColumn } from './iz-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name', sortable: true, width: '200px' },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'status', label: 'Status', align: 'center' },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice Nguyen', role: 'Admin', email: 'alice@infozech.com', status: 'Active' },
  { name: 'Bob Martin', role: 'Editor', email: 'bob@infozech.com', status: 'Active' },
  { name: 'Carol Singh', role: 'Viewer', email: 'carol@infozech.com', status: 'Inactive' },
  { name: 'Dave Patel', role: 'Editor', email: 'dave@infozech.com', status: 'Active' },
];

const meta: Meta<IzTableComponent> = {
  title: 'Tables & Grids/Table',
  component: IzTableComponent,
  tags: ['autodocs'],
  argTypes: {
    striped: { control: 'boolean' },
    hoverable: { control: 'boolean' },
    bordered: { control: 'boolean' },
    loading: { control: 'boolean' },
    caption: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<IzTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    hoverable: true,
  },
};

export const Striped: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    striped: true,
    hoverable: true,
  },
};

export const Bordered: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    bordered: true,
    hoverable: true,
  },
};

export const Loading: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
    loading: true,
  },
};

export const Sortable: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    hoverable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Click the Name or Role header to cycle through ascending / descending sort. Sort state is emitted — actual row reordering is the host app\'s responsibility.',
      },
    },
  },
};

export const Empty: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
    hoverable: true,
  },
};

export const WithCaption: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    caption: 'User Directory',
    hoverable: true,
  },
};

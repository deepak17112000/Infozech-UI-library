import type { Meta, StoryObj } from '@storybook/angular';
import { IzEditableTableComponent, IzTableColumn } from './iz-editable-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name', width: '200px' },
  { key: 'email', label: 'Email', width: '250px' },
  { key: 'dept', label: 'Department' },
];

const READONLY_COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name', width: '200px' },
  { key: 'email', label: 'Email', width: '250px' },
  { key: 'role', label: 'Role', readonly: true },
];

const ROWS: Record<string, unknown>[] = [
  { name: 'Alice Nguyen', email: 'alice@infozech.com', dept: 'Engineering', role: 'Admin' },
  { name: 'Bob Martin', email: 'bob@infozech.com', dept: 'Marketing', role: 'Editor' },
  { name: 'Carol Singh', email: 'carol@infozech.com', dept: 'Design', role: 'Viewer' },
];

const meta: Meta<IzEditableTableComponent> = {
  title: 'Tables & Grids/Editable Table',
  component: IzEditableTableComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IzEditableTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS.map((r) => ({ ...r })),
  },
  parameters: {
    docs: {
      description: {
        story: 'Click any cell to activate the inline text editor. Press Enter or click away to commit the change.',
      },
    },
  },
};

export const ReadonlyColumns: Story = {
  name: 'With Readonly Column',
  args: {
    columns: READONLY_COLUMNS,
    rows: ROWS.map((r) => ({ ...r })),
  },
  parameters: {
    docs: {
      description: {
        story: 'The Role column is marked `readonly: true` — clicking it does nothing and no edit icon appears.',
      },
    },
  },
};

export const Empty: Story = {
  args: {
    columns: COLUMNS,
    rows: [],
  },
};

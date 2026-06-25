import type { Meta, StoryObj } from '@storybook/angular';
import { IzExpandableTableComponent, IzTableColumn } from './iz-expandable-table.component';

const COLUMNS: IzTableColumn[] = [
  { key: 'name', label: 'Name', width: '200px' },
  { key: 'role', label: 'Role' },
  { key: 'dept', label: 'Department' },
];

const ROWS: Record<string, unknown>[] = [
  {
    id: 1,
    name: 'Alice Nguyen',
    role: 'Admin',
    dept: 'Engineering',
    details: 'Alice manages all admin permissions and oversees system configuration. She has been with Infozech since 2019.',
  },
  {
    id: 2,
    name: 'Bob Martin',
    role: 'Editor',
    dept: 'Marketing',
    details: 'Bob owns content workflows and is responsible for publishing cycles across all product pages.',
  },
  {
    id: 3,
    name: 'Carol Singh',
    role: 'Viewer',
    dept: 'Design',
    details: 'Carol has read-only access to analytics dashboards and design system documentation.',
  },
  {
    id: 4,
    name: 'Dave Patel',
    role: 'Editor',
    dept: 'Engineering',
    details: 'Dave focuses on developer tooling and internal APIs. He collaborates with Alice on permission reviews.',
  },
];

const meta: Meta<IzExpandableTableComponent> = {
  title: 'Tables & Grids/Expandable Table',
  component: IzExpandableTableComponent,
  tags: ['autodocs'],
  argTypes: {
    expandedKey: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<IzExpandableTableComponent>;

export const Default: Story = {
  args: {
    columns: COLUMNS,
    rows: ROWS,
    expandedKey: 'id',
  },
};

export const AllCollapsed: Story = {
  name: 'All Collapsed (initial state)',
  args: {
    columns: COLUMNS,
    rows: ROWS,
    expandedKey: 'id',
  },
  parameters: {
    docs: {
      description: {
        story: 'All rows start collapsed. Click the chevron button on any row to reveal its detail panel.',
      },
    },
  },
};

export const NoDetails: Story = {
  name: 'No Details Key',
  args: {
    columns: COLUMNS,
    rows: ROWS.map(({ details: _d, ...rest }) => rest),
    expandedKey: 'id',
  },
  parameters: {
    docs: {
      description: {
        story: 'When a row has no `details` property, the fallback text "Row details" is displayed.',
      },
    },
  },
};

import type { Meta, StoryObj } from '@storybook/angular';
import { IzTableCellComponent } from './iz-table-cell.component';

const meta: Meta<IzTableCellComponent> = {
  title: 'Tables & Grids/Table Cell',
  component: IzTableCellComponent,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'number', 'date', 'badge', 'actions', 'checkbox'],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right'],
    },
    sortable: { control: 'boolean' },
    value: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<IzTableCellComponent>;

export const TextCell: Story = {
  name: 'Type: Text',
  args: {
    type: 'text',
    value: 'Alice Nguyen',
    align: 'left',
  },
};

export const NumberCell: Story = {
  name: 'Type: Number',
  args: {
    type: 'number',
    value: 1234567,
    align: 'right',
  },
};

export const DateCell: Story = {
  name: 'Type: Date',
  args: {
    type: 'date',
    value: '2024-06-15',
    align: 'left',
  },
};

export const BadgeCell: Story = {
  name: 'Type: Badge',
  args: {
    type: 'badge',
    value: 'Active',
    align: 'left',
  },
};

export const CheckboxCell: Story = {
  name: 'Type: Checkbox',
  args: {
    type: 'checkbox',
    value: true,
  },
};

export const SortableHeader: Story = {
  name: 'Sortable Header Cell',
  args: {
    type: 'text',
    value: 'Full Name',
    sortable: true,
    align: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'A sortable header cell renders the ⇅ sort button. Click it to emit the `sort` event.',
      },
    },
  },
};

export const CenterAligned: Story = {
  name: 'Centered Badge',
  args: {
    type: 'badge',
    value: 'Pending',
    align: 'center',
  },
};

export const RightAlignedNumber: Story = {
  name: 'Right-Aligned Number',
  args: {
    type: 'number',
    value: 99999,
    align: 'right',
  },
};

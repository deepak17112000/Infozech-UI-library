import type { Meta, StoryObj } from '@storybook/angular';
import { IzStatCardComponent } from './iz-stat-card.component';

const meta: Meta<IzStatCardComponent> = {
  title: 'Data Display/Stat Card',
  component: IzStatCardComponent,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['detailed', 'overview'] },
    tint: { control: 'select', options: ['teal', 'primary', 'success', 'warning', 'error', 'info', 'purple'] },
    bordered: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<IzStatCardComponent>;

export const Detailed: Story = {
  args: {
    heading: 'Jobs',
    subheading: 'This week',
    icon: 'settings',
    tint: 'teal',
    type: 'detailed',
    bordered: true,
    rows: [
      { label: 'Open Request', value: 26 },
      { label: 'Completed', value: 125 },
      { label: 'Pending', value: 34 },
    ],
  },
};

export const Overview: Story = {
  args: {
    heading: 'Open Jobs',
    icon: 'grid',
    tint: 'primary',
    type: 'overview',
    bordered: true,
    rows: [
      { label: 'Open', value: 12 },
      { label: 'Completed', value: 125 },
    ],
  },
};

export const Tints: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:16px;max-width:760px">
        <iz-stat-card heading="Teal" icon="check-circle" tint="teal" [rows]="rows" />
        <iz-stat-card heading="Primary" icon="grid" tint="primary" [rows]="rows" />
        <iz-stat-card heading="Success" icon="check" tint="success" [rows]="rows" />
        <iz-stat-card heading="Warning" icon="alert-triangle" tint="warning" [rows]="rows" />
        <iz-stat-card heading="Error" icon="alert-circle" tint="error" [rows]="rows" />
      </div>
    `,
    props: { rows: [{ label: 'Open', value: 12 }, { label: 'Done', value: 88 }] },
    moduleMetadata: { imports: [IzStatCardComponent] },
  }),
};

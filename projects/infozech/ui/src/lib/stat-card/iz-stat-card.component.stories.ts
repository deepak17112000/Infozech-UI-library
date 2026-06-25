import type { Meta, StoryObj } from '@storybook/angular';
import { IzStatCardComponent } from './iz-stat-card.component';

const meta: Meta<IzStatCardComponent> = {
  title: 'Data Display/Stat Card',
  component: IzStatCardComponent,
  tags: ['autodocs'],
  argTypes: {
    trend: { control: 'select', options: ['up', 'down', 'neutral'] },
    change: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<IzStatCardComponent>;

export const Default: Story = {
  args: {
    label: 'Revenue',
    value: '$12,345',
    change: 12.5,
    changeLabel: 'vs last month',
    icon: '💰',
    trend: 'up',
  },
};

export const Down: Story = {
  args: {
    label: 'Churn Rate',
    value: '3.8%',
    change: -3.2,
    changeLabel: 'vs last month',
    icon: '📉',
    trend: 'down',
  },
};

export const Neutral: Story = {
  args: {
    label: 'Active Users',
    value: '1,024',
    change: 0.1,
    changeLabel: 'no significant change',
    icon: '👥',
    trend: 'neutral',
  },
};

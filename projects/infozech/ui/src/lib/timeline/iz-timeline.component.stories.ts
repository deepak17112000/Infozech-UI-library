import type { Meta, StoryObj } from '@storybook/angular';
import { IzTimelineComponent, TimelineItem } from './iz-timeline.component';

const orderTimeline: TimelineItem[] = [
  { label: 'Order Placed', date: 'Jan 10, 2026', status: 'completed', description: 'Payment confirmed.' },
  { label: 'Processing', date: 'Jan 11, 2026', status: 'completed', description: 'Items are being packed.' },
  { label: 'Shipped', date: 'Jan 12, 2026', status: 'active', description: 'In transit via BlueDart.' },
  { label: 'Out for Delivery', status: 'pending' },
  { label: 'Delivered', status: 'pending' },
];

const errorTimeline: TimelineItem[] = [
  { label: 'Build Started', date: '09:00 AM', status: 'completed' },
  { label: 'Tests Running', date: '09:05 AM', status: 'completed' },
  { label: 'Lint Check', date: '09:08 AM', status: 'error', description: 'ESLint errors found in 2 files.' },
  { label: 'Deploy', status: 'pending' },
];

const meta: Meta<IzTimelineComponent> = {
  title: 'Data Display/Timeline',
  component: IzTimelineComponent,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['vertical', 'horizontal'] },
  },
};

export default meta;
type Story = StoryObj<IzTimelineComponent>;

export const Default: Story = {
  args: {
    items: orderTimeline,
    orientation: 'vertical',
  },
};

export const WithError: Story = {
  name: 'With Error State',
  args: {
    items: errorTimeline,
    orientation: 'vertical',
  },
};

export const Horizontal: Story = {
  args: {
    items: orderTimeline.slice(0, 4),
    orientation: 'horizontal',
  },
};

export const WithIcons: Story = {
  name: 'With Custom Icons',
  args: {
    orientation: 'vertical',
    items: [
      { label: 'Created', date: 'Jan 1', status: 'completed', icon: 'check' },
      { label: 'In Review', date: 'Jan 3', status: 'active', icon: 'eye' },
      { label: 'Approved', status: 'pending', icon: 'check' },
    ],
  },
};

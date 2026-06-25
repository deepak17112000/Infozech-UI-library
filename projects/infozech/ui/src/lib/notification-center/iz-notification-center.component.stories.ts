import type { Meta, StoryObj } from '@storybook/angular';
import { IzNotificationCenterComponent, IzNotification } from './iz-notification-center.component';

const SAMPLE_NOTIFICATIONS: IzNotification[] = [
  { id: '1', title: 'New message received', message: 'Deepak sent you a message.', time: '2 min ago', read: false, variant: 'info' },
  { id: '2', title: 'Deployment complete', message: 'v1.4.2 was deployed to production.', time: '1 hr ago', read: false, variant: 'success' },
  { id: '3', title: 'Storage warning', message: 'You are using 90% of your storage quota.', time: '3 hr ago', read: true, variant: 'warning' },
];

const meta: Meta<IzNotificationCenterComponent> = {
  title: 'Feedback & Overlays/NotificationCenter',
  component: IzNotificationCenterComponent,
  tags: ['autodocs'],
  argTypes: {
    notificationRead: { action: 'notificationRead' },
    allRead: { action: 'allRead' },
    closed: { action: 'closed' },
  },
  args: {
    open: true,
    notifications: SAMPLE_NOTIFICATIONS,
  },
};

export default meta;
type Story = StoryObj<IzNotificationCenterComponent>;

export const Default: Story = {
  args: {
    open: true,
    notifications: SAMPLE_NOTIFICATIONS,
  },
};

export const Empty: Story = {
  args: {
    open: true,
    notifications: [],
  },
};

export const AllRead: Story = {
  args: {
    open: true,
    notifications: SAMPLE_NOTIFICATIONS.map((n) => ({ ...n, read: true })),
  },
};

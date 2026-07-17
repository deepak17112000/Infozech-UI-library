import type { Meta, StoryObj } from '@storybook/angular';
import { IzTopNavComponent, TopNavUser } from './iz-top-nav.component';

const USER: TopNavUser = { name: 'Ops Manager', email: 'ops@fieldops.com' };

const meta: Meta<IzTopNavComponent> = {
  title: 'Navigation/Top Nav',
  component: IzTopNavComponent,
  tags: ['autodocs'],
  argTypes: {
    showBack: { control: 'boolean' },
    showApps: { control: 'boolean' },
    showNotifications: { control: 'boolean' },
    notificationCount: { control: 'number' },
    elevated: { control: 'boolean' },
  },
  args: {
    title: 'Dashboard',
    showBack: true,
    showApps: true,
    showNotifications: true,
    notificationCount: 3,
    user: USER,
    elevated: true,
  },
};
export default meta;
type Story = StoryObj<IzTopNavComponent>;

export const Default: Story = {};

export const TitleOnly: Story = {
  args: { showBack: false, showApps: false, showNotifications: false, user: null },
};

export const WithInitialsAvatar: Story = {
  args: { user: { name: 'Priya Kapoor', email: 'priya@infozech.com' } },
};

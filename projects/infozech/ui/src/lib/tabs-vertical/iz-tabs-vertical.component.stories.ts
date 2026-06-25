import type { Meta, StoryObj } from '@storybook/angular';
import { IzTabsVerticalComponent } from './iz-tabs-vertical.component';

const TABS = [
  { label: 'Profile', value: 'profile', icon: '👤' },
  { label: 'Security', value: 'security', icon: '🔒' },
  { label: 'Notifications', value: 'notifications', icon: '🔔', badge: '2' },
  { label: 'Billing', value: 'billing', icon: '💳', disabled: true },
];

const meta: Meta<IzTabsVerticalComponent> = {
  title: 'Navigation/Tabs Vertical',
  component: IzTabsVerticalComponent,
  tags: ['autodocs'],
  args: { tabs: TABS, value: 'profile' },
};
export default meta;
type Story = StoryObj<IzTabsVerticalComponent>;

export const Default: Story = {};

export const ActiveOnSecurity: Story = { args: { value: 'security' } };

export const WithBadge: Story = { args: { value: 'notifications' } };

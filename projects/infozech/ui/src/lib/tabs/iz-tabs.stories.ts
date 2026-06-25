import type { Meta, StoryObj } from '@storybook/angular';
import { IzTabsComponent } from './iz-tabs.component';

const meta: Meta<IzTabsComponent> = {
  title:     'Navigation/Tabs',
  component: IzTabsComponent,
  tags:      ['autodocs'],
  argTypes: {
    value: { control: 'text' },
  },
};
export default meta;
type Story = StoryObj<IzTabsComponent>;

export const Default: Story = {
  args: {
    value: 'overview',
    tabs: [
      { label: 'Overview', value: 'overview' },
      { label: 'Analytics', value: 'analytics' },
      { label: 'Reports', value: 'reports' },
      { label: 'Settings', value: 'settings' },
    ],
  },
};

export const WithIconsAndBadges: Story = {
  args: {
    value: 'inbox',
    tabs: [
      { label: 'Inbox', value: 'inbox', icon: 'inbox', badge: '12' },
      { label: 'Sent', value: 'sent', icon: 'send' },
      { label: 'Drafts', value: 'drafts', icon: 'drafts', badge: '3' },
      { label: 'Trash', value: 'trash', icon: 'delete', disabled: true },
    ],
  },
};

export const WithDisabled: Story = {
  args: {
    value: 'active',
    tabs: [
      { label: 'Active', value: 'active' },
      { label: 'Pending', value: 'pending' },
      { label: 'Archived', value: 'archived', disabled: true },
    ],
  },
};

export const ManyTabs: Story = {
  args: {
    value: 'tab1',
    tabs: Array.from({ length: 8 }, (_, i) => ({
      label: `Tab ${i + 1}`,
      value: `tab${i + 1}`,
    })),
  },
};

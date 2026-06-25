import type { Meta, StoryObj } from '@storybook/angular';
import { IzTabsComponent } from './iz-tabs.component';

const TABS = [
  { label: 'Overview', value: 'overview' },
  { label: 'Details', value: 'details' },
  { label: 'History', value: 'history', badge: '3' },
  { label: 'Settings', value: 'settings', disabled: true },
];

const meta: Meta<IzTabsComponent> = {
  title: 'Navigation/Tabs',
  component: IzTabsComponent,
  tags: ['autodocs'],
  args: { tabs: TABS, value: 'overview' },
};
export default meta;
type Story = StoryObj<IzTabsComponent>;

export const Default: Story = {};

export const WithBadge: Story = {
  args: { value: 'history' },
};

export const ActiveOnDetails: Story = { args: { value: 'details' } };

import type { Meta, StoryObj } from '@storybook/angular';
import { IzTabsStripComponent, TabItem } from './iz-tabs-strip.component';

const defaultTabs: TabItem[] = [
  { label: 'Overview', value: 'overview' },
  { label: 'Analytics', value: 'analytics' },
  { label: 'Reports', value: 'reports' },
  { label: 'Settings', value: 'settings' },
];

const meta: Meta<IzTabsStripComponent> = {
  title: 'Navigation/TabsStrip',
  component: IzTabsStripComponent,
  tags: ['autodocs'],
  argTypes: {
    tabs: { control: 'object' },
    value: { control: 'text' },
    fullWidth: { control: 'boolean' },
    ariaLabel: { control: 'text' },
    valueChange: { action: 'valueChange' },
  },
};
export default meta;
type Story = StoryObj<IzTabsStripComponent>;

export const Default: Story = {
  args: {
    tabs: defaultTabs,
    value: 'overview',
    fullWidth: false,
    ariaLabel: 'Page sections',
  },
};

export const WithIconsAndBadges: Story = {
  name: 'With icons and badges',
  args: {
    tabs: [
      { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
      { label: 'Notifications', value: 'notifications', icon: 'notifications', badge: '7' },
      { label: 'Messages', value: 'messages', icon: 'chat', badge: '2' },
      { label: 'Profile', value: 'profile', icon: 'person' },
    ],
    value: 'dashboard',
    fullWidth: false,
  },
};

export const FullWidth: Story = {
  name: 'Full width',
  args: {
    tabs: defaultTabs,
    value: 'analytics',
    fullWidth: true,
  },
};

export const WithDisabledTab: Story = {
  name: 'With a disabled tab',
  args: {
    tabs: [
      { label: 'Active', value: 'active' },
      { label: 'Pending', value: 'pending' },
      { label: 'Archived', value: 'archived', disabled: true },
    ],
    value: 'active',
    fullWidth: false,
  },
};

export const ManyTabs: Story = {
  name: 'Many tabs (scrollable)',
  args: {
    tabs: [
      { label: 'Tab 1', value: 'tab1' },
      { label: 'Tab 2', value: 'tab2' },
      { label: 'Tab 3', value: 'tab3' },
      { label: 'Tab 4', value: 'tab4' },
      { label: 'Tab 5', value: 'tab5' },
      { label: 'Tab 6', value: 'tab6' },
      { label: 'Tab 7', value: 'tab7' },
    ],
    value: 'tab1',
    fullWidth: false,
  },
};

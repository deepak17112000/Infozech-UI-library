import type { Meta, StoryObj } from '@storybook/angular';
import { IzTabsStripComponent } from './iz-tabs-strip.component';

const TABS = [
  { label: 'All', value: 'all', badge: '42' },
  { label: 'Active', value: 'active', badge: '5' },
  { label: 'Archived', value: 'archived' },
  { label: 'Disabled', value: 'disabled', disabled: true },
];

const meta: Meta<IzTabsStripComponent> = {
  title: 'Navigation/Tabs Strip',
  component: IzTabsStripComponent,
  tags: ['autodocs'],
  args: { tabs: TABS, value: 'all', fullWidth: false },
};
export default meta;
type Story = StoryObj<IzTabsStripComponent>;

export const Default: Story = {};

export const FullWidth: Story = { args: { fullWidth: true } };

export const ActiveOnSecond: Story = { args: { value: 'active' } };

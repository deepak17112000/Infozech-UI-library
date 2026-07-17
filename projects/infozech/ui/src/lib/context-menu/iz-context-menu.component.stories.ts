import type { Meta, StoryObj } from '@storybook/angular';
import { IzContextMenuComponent } from './iz-context-menu.component';

const MENU_ITEMS = [
  { label: 'Copy', icon: 'copy', action: () => {} },
  { label: 'Cut', icon: 'edit', action: () => {} },
  { label: 'Paste', icon: 'file', action: () => {} },
  { label: 'Delete', icon: 'trash', action: () => {}, disabled: true },
];

const meta: Meta<IzContextMenuComponent> = {
  title: 'Navigation/Context Menu',
  component: IzContextMenuComponent,
  tags: ['autodocs'],
  args: {
    items: MENU_ITEMS,
    ariaLabel: 'Context menu',
  },
};
export default meta;
type Story = StoryObj<IzContextMenuComponent>;

export const Default: Story = {};

export const WithDisabledItem: Story = { args: { items: MENU_ITEMS } };
